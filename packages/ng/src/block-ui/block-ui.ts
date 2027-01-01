import { isPlatformBrowser } from "@angular/common";
import {
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  OnDestroy,
  TemplateRef,
  afterNextRender,
  booleanAttribute,
  contentChild,
  effect,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  untracked,
  viewChild,
  ViewEncapsulation,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { scrollLockRegistry } from "@ultimate/uix-utils/scroll-lock";
import { ZIndex } from "@ultimate/uix-utils/zindex";
import { blockUiStyleModule } from "./block-ui-style";

/** PrimeNG's default `zIndex.modal`, added to `baseZIndex` for the mask. */
const MODAL_Z_INDEX = 1100;
/** Longest wait for the leave animation before the mask is removed anyway (PrimeVue's 300 ms). */
const LEAVE_FALLBACK_MS = 300;

/** An object that exposes the element a `UBlockUI` should block (PrimeNG's `BlockableUI`). */
export interface UBlockableUI {
  getBlockableElement(): HTMLElement;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `BlockUI` component (see
 * `.vendor-extracted/ng/blockui/blockui.ts`). `blocked` is a plain
 * visibility-toggle boolean, not a form control: no `ControlValueAccessor`
 * participation in any of the 3 real sources.
 *
 * Without `target` the mask covers this component's own projected content.
 * With `target` (an object implementing `getBlockableElement()`, PrimeNG's
 * `BlockableUI`) the mask is moved into that element, which gets
 * `position: relative`, and a target without the method throws. A `content`
 * `<ng-template>` renders inside the mask. `block()`, `unblock()` and
 * `getElement()` are the imperative API.
 *
 * Divergence from PrimeNG: the host is not the mask. The mask is its own
 * element, so the host keeps its content and `aria-busy`. A full-screen mask is
 * appended to `body`, so no ancestor can constrain it. PrimeNG moves the host
 * there; here only the mask moves, so it carries the instance's `dt` scope
 * attribute itself.
 *
 * When `fullScreen` is set, the component also registers a body-scroll lock
 * through the shared `scrollLockRegistry`.
 */
@Component({
  standalone: true,
  selector: "u-block-ui",
  template: `
    <ng-content></ng-content>
    @if (maskVisible()) {
      <div
        #mask
        [uBind]="ptm('mask')"
        [class]="cx('mask', { fullScreen: fullScreen() && !target(), leaving: leaving() })"
      >
        @if (contentTemplate(); as template) {
          <ng-container [ngTemplateOutlet]="template"></ng-container>
        }
      </div>
    }
  `,
  imports: [NgTemplateOutlet, UBind],
  hostDirectives: [UBind],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "cx('root')",
    "[attr.aria-busy]": "isBlocked()",
  },
})
export class UBlockUI extends UBaseComponent implements AfterViewChecked, AfterViewInit, OnDestroy {
  private readonly bindDirective = inject(UBind, { self: true });
  private readonly injector = inject(Injector);
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);

  protected override readonly componentName = "blockui";
  protected override readonly styleModule = blockUiStyleModule;

  /** Current blocked state as a boolean. */
  blocked = input(false, { transform: booleanAttribute });
  /** Whether to automatically manage layering. */
  autoZIndex = input(true, { transform: booleanAttribute });
  /** Base zIndex value to use in layering, added to the modal layer (1100). */
  baseZIndex = input(0, { transform: numberAttribute });
  /** Whether the mask covers the full viewport rather than just this component's own content. */
  fullScreen = input(false, { transform: booleanAttribute });
  /** Another component (or object) with `getBlockableElement()` to block instead of this one. */
  target = input<UBlockableUI | null | undefined>();

  /** Callback to invoke when UI gets blocked. */
  onBlocked = output<void>();
  /** Callback to invoke when UI gets unblocked. */
  onUnblocked = output<void>();

  /** Custom mask content: `<ng-template #content>`. */
  protected readonly contentTemplate = contentChild<TemplateRef<unknown>>("content", {
    descendants: false,
  });
  private readonly maskRef = viewChild<ElementRef<HTMLElement>>("mask");

  /** Logical state: true from `block()` until `unblock()`. */
  protected readonly isBlocked = signal(false);
  /** Whether the mask element is in the DOM; stays true while the leave animation runs. */
  protected readonly maskVisible = signal(false);
  protected readonly leaving = signal(false);

  private readonly lockId = `u-block-ui-${Math.random().toString(36).slice(2)}`;
  private lockedFullScreen = false;
  private leaveTimer: ReturnType<typeof setTimeout> | undefined;
  private stopAnimationListener: (() => void) | undefined;
  private zIndexElement: HTMLElement | undefined;

  constructor() {
    super();
    // `blocked` drives block()/unblock(). An `effect()` (not `ngAfterViewChecked`)
    // keeps the emitted outputs out of the change-detection pass, which would
    // otherwise trip NG0100.
    effect(() => {
      const blocked = this.blocked();
      untracked(() => (blocked ? this.block() : this.unblock()));
    });

    // The mask lives in an `@if`, so it appears after `isBlocked` flips. Layer it
    // and move it into `target` once the element exists.
    effect(() => {
      const mask = this.maskRef()?.nativeElement;
      const autoZIndex = this.autoZIndex();
      const baseZIndex = this.baseZIndex();
      const target = this.target();
      const fullScreen = this.fullScreen();
      const dt = this.dt();
      untracked(() => {
        if (!mask) {
          this.releaseZIndex();
          return;
        }
        if (target) {
          this.mountInTarget(mask, target);
        } else if (isPlatformBrowser(this.platformId)) {
          this.placeMask(mask, fullScreen);
          // A moved mask leaves the host, so it carries the `dt` scope itself.
          mask.toggleAttribute(this.$attrSelector, Object.keys(dt ?? {}).length > 0);
        }
        if (autoZIndex && this.isBlocked()) {
          this.releaseZIndex();
          ZIndex.set("modal", mask, MODAL_Z_INDEX + baseZIndex);
          this.zIndexElement = mask;
        }
      });
    });
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  ngAfterViewInit(): void {
    this.assertBlockable(this.target());
  }

  /** Shows the mask. */
  block(): void {
    if (this.isBlocked()) return;
    const target = this.target();
    this.assertBlockable(target);
    this.clearLeave();
    this.isBlocked.set(true);
    this.maskVisible.set(true);
    this.leaving.set(false);
    if (this.fullScreen() && !target) {
      scrollLockRegistry.register(this.lockId);
      this.lockedFullScreen = true;
    }
    this.onBlocked.emit();
  }

  /** Hides the mask once its leave animation has finished. */
  unblock(): void {
    if (!this.isBlocked()) return;
    this.isBlocked.set(false);
    this.releaseScrollLock();
    this.leaving.set(true);
    afterNextRender(() => this.finishLeave(), { injector: this.injector });
  }

  /** The root element of this component. */
  getElement(): HTMLElement {
    return this.hostRef.nativeElement;
  }

  ngOnDestroy(): void {
    this.clearLeave();
    this.releaseScrollLock();
    this.releaseZIndex();
    // A mask moved into `target` or `body` is outside this view; Angular does not remove it.
    this.maskRef()?.nativeElement.remove();
  }

  private finishLeave(): void {
    const mask = this.maskRef()?.nativeElement;
    if (this.isBlocked() || !mask) return;
    if (!hasAnimation(mask)) {
      this.removeMask();
      return;
    }
    this.clearLeave();
    // Ignore bubbled `animationend` from animated mask content (a spinner).
    const onEnd = (event?: Event) => {
      if (event && event.target !== mask) return;
      this.removeMask();
    };
    mask.addEventListener("animationend", onEnd);
    this.stopAnimationListener = () => mask.removeEventListener("animationend", onEnd);
    this.leaveTimer = setTimeout(() => onEnd(), LEAVE_FALLBACK_MS);
  }

  private removeMask(): void {
    this.clearLeave();
    this.releaseZIndex();
    this.leaving.set(false);
    this.maskVisible.set(false);
    // As in PrimeReact and PrimeVue, report unblocked once the mask is gone.
    afterNextRender(
      () => {
        if (!this.isBlocked()) this.onUnblocked.emit();
      },
      { injector: this.injector }
    );
  }

  private clearLeave(): void {
    clearTimeout(this.leaveTimer);
    this.leaveTimer = undefined;
    this.stopAnimationListener?.();
    this.stopAnimationListener = undefined;
  }

  private releaseScrollLock(): void {
    if (this.lockedFullScreen) {
      scrollLockRegistry.unregister(this.lockId);
      this.lockedFullScreen = false;
    }
  }

  private releaseZIndex(): void {
    if (this.zIndexElement) {
      ZIndex.clear(this.zIndexElement);
      this.zIndexElement = undefined;
    }
  }

  private mountInTarget(mask: HTMLElement, target: UBlockableUI): void {
    this.assertBlockable(target);
    const element = target.getBlockableElement();
    element.style.position = "relative";
    if (mask.parentElement !== element) element.appendChild(mask);
  }

  /** Puts a full-screen mask on `body`, and brings it back when `fullScreen` turns off. */
  private placeMask(mask: HTMLElement, fullScreen: boolean): void {
    const { body } = this.document;
    if (fullScreen) {
      if (mask.parentElement !== body) body.appendChild(mask);
    } else if (mask.parentElement === body) {
      this.hostRef.nativeElement.appendChild(mask);
    }
  }

  private assertBlockable(target: UBlockableUI | null | undefined): void {
    if (target && typeof target.getBlockableElement !== "function") {
      throw new Error("Target of UBlockUI must implement getBlockableElement()");
    }
  }
}

function hasAnimation(element: HTMLElement): boolean {
  return parseFloat(getComputedStyle(element).animationDuration || "0") > 0;
}
