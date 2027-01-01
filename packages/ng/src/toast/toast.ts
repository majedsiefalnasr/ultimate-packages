import { NgTemplateOutlet } from "@angular/common";
import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  TemplateRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  contentChild,
  effect,
  inject,
  input,
  numberAttribute,
  signal,
  untracked,
} from "@angular/core";
import { UBaseComponent, UBind, UToastService } from "@ultimate/ng-core";
import type { UToastMessageOptions } from "@ultimate/ng-core";
import { createMotion, type MotionInstance, type MotionOptions } from "@ultimate/uix-motion";
import { ZIndex, uuid } from "@ultimate/uix-utils";
import { toastStyleModule } from "./toast-style";

export interface UToastMessageTemplateContext {
  $implicit: UToastMessageOptions;
  closeFn: (event?: Event) => void;
}

interface ToastEntry extends UToastMessageOptions {
  /** Stable per-message identity for dismissal/tracking, independent of message-content equality. */
  id: number;
}

interface TimerState {
  timer?: ReturnType<typeof setTimeout>;
  duration: number;
}

/** Used when `baseZIndex` is 0, as PrimeNG falls back to `config.zIndex.modal`. */
const DEFAULT_BASE_Z_INDEX = 1100;

let nextId = 0;

function kebabCase(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function buildBreakpointCss(
  attrSelector: string,
  breakpoints: Record<string, Record<string, string>>
): string {
  return Object.entries(breakpoints)
    .map(([bp, styles]) => {
      const decls = Object.entries(styles)
        .map(([prop, val]) => `${kebabCase(prop)}: ${val} !important;`)
        .join(" ");
      return `@media screen and (max-width: ${bp}) { [${attrSelector}] { ${decls} } }`;
    })
    .join("\n");
}

function containsMessage(
  collection: UToastMessageOptions[],
  message: UToastMessageOptions
): boolean {
  if (!collection || !message) return false;
  return collection.some(
    (m) =>
      m.summary === message.summary &&
      m.detail === message.detail &&
      m.severity === message.severity
  );
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Toast` component.
 * Supports `key` routing, seven viewport positions, per-message `life`
 * (matching PrimeNG `||` zero-duration fallback), `sticky`, `closable`,
 * pause-on-hover, `preventOpenDuplicates`/`preventDuplicates`, responsive
 * `breakpoints`, managed `ZIndex` stacking (`baseZIndex`/`autoZIndex`),
 * custom `message` and `headless` templates, `@ultimate/uix-motion`
 * enter/leave transitions, `pt`/`ptOptions`, `unstyled`, and per-instance `dt`.
 */
@Component({
  standalone: true,
  selector: "u-toast",
  imports: [NgTemplateOutlet, UBind],
  hostDirectives: [UBind],
  template: `
    @for (message of messages(); track message.id) {
      <div
        [attr.data-u-toast-id]="message.id"
        [class]="cx('message', { severity: message.severity })"
        [uBind]="ptm('message', { context: { message } })"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        (mouseenter)="onMouseEnter(message.id)"
        (mouseleave)="onMouseLeave(message.id)"
      >
        @if (headlessTemplate()) {
          <ng-container
            *ngTemplateOutlet="
              headlessTemplate()!;
              context: { $implicit: message, closeFn: closeHandler(message.id) }
            "
          />
        } @else {
          <div
            [class]="cx('messageContent')"
            [uBind]="ptm('messageContent', { context: { message } })"
          >
            @if (messageTemplate()) {
              <ng-container
                *ngTemplateOutlet="
                  messageTemplate()!;
                  context: { $implicit: message, closeFn: closeHandler(message.id) }
                "
              />
            } @else {
              <div
                [class]="cx('messageText')"
                [uBind]="ptm('messageText', { context: { message } })"
              >
                @if (message.summary) {
                  <div [class]="cx('summary')" [uBind]="ptm('summary', { context: { message } })">{{
                    message.summary
                  }}</div>
                }
                @if (message.detail) {
                  <div [class]="cx('detail')" [uBind]="ptm('detail', { context: { message } })">{{
                    message.detail
                  }}</div>
                }
              </div>
            }
            @if (message.closable !== false) {
              <div>
                <button
                  type="button"
                  [class]="cx('closeButton')"
                  [uBind]="ptm('closeButton', { context: { message } })"
                  aria-label="Close"
                  (click)="remove(message.id)"
                >
                  &times;
                </button>
              </div>
            }
          </div>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "cx('root', { position: position() })",
  },
})
export class UToast extends UBaseComponent implements AfterViewChecked {
  protected override readonly componentName = "toast";
  protected override readonly styleModule = toastStyleModule;

  /** Key of the message in case the message is targeted to a specific `UToast` instance. */
  key = input<string>();
  /** Position of the toast in the viewport. */
  position = input<
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center"
    | "center"
  >("top-right");
  /** The default time to display messages for, in milliseconds. */
  life = input(3000, { transform: numberAttribute });
  /** Base zIndex value to use in layering. */
  baseZIndex = input(0, { transform: numberAttribute });
  /** Whether to automatically manage layering via `ZIndex`. */
  autoZIndex = input(true, { transform: booleanAttribute });
  /** Responsive breakpoint styles keyed by CSS max-width media query. */
  breakpoints = input<Record<string, Record<string, string>> | undefined>();
  /** Prevents adding the same message if it is already displayed. */
  preventOpenDuplicates = input(false, { transform: booleanAttribute });
  /** Prevents adding the same message if it has already been shown. */
  preventDuplicates = input(false, { transform: booleanAttribute });
  /** Options forwarded to `@ultimate/uix-motion` `createMotion`. */
  motionOptions = input<MotionOptions | undefined>();

  protected readonly messageTemplate =
    contentChild<TemplateRef<UToastMessageTemplateContext>>("message");
  protected readonly headlessTemplate =
    contentChild<TemplateRef<UToastMessageTemplateContext>>("headless");

  protected readonly messages = signal<ToastEntry[]>([]);

  private readonly toastService = inject(UToastService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly hostEl = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly bindDirective = inject(UBind, { self: true });

  private readonly timers = new Map<number, TimerState>();
  private readonly motions = new Map<number, MotionInstance>();
  private readonly leaving = new Set<number>();
  private messagesArchive: UToastMessageOptions[] = [];
  private readonly attrSelector = uuid("u-toast-bp");
  private styleEl: HTMLStyleElement | null = null;
  private zIndexApplied = false;

  constructor() {
    super();

    effect(() => {
      const bps = this.breakpoints();
      untracked(() => this.applyBreakpoints(bps));
    });

    effect(() => {
      const count = this.messages().length;
      const auto = this.autoZIndex();
      const base = this.baseZIndex();
      untracked(() => this.syncZIndex(count > 0 && auto, base));
    });

    const messageSub = this.toastService.messageObserver.subscribe((incoming) => {
      const list = Array.isArray(incoming) ? incoming : [incoming];
      const accepted = list.filter((m) => m.key === this.key());
      accepted.forEach((m) => this.push(m));
    });
    const clearSub = this.toastService.clearObserver.subscribe((key) => {
      if (key === null || key === this.key()) {
        this.clearAll();
      }
    });

    this.destroyRef.onDestroy(() => {
      messageSub.unsubscribe();
      clearSub.unsubscribe();
      this.timers.forEach((state) => {
        if (state.timer !== undefined) clearTimeout(state.timer);
      });
      this.timers.clear();
      this.motions.forEach((m) => m.cancel());
      this.motions.clear();
      this.leaving.clear();
      this.syncZIndex(false, 0);
      this.removeBreakpointStyle();
    });
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  protected closeHandler(id: number): (event?: Event) => void {
    return () => this.remove(id);
  }

  protected onMouseEnter(id: number): void {
    const state = this.timers.get(id);
    if (!state || state.timer === undefined) return;
    clearTimeout(state.timer);
    state.timer = undefined;
  }

  protected onMouseLeave(id: number): void {
    // Match PrimeNG: leaving the message restarts its full life.
    const state = this.timers.get(id);
    if (!state || state.timer !== undefined || this.leaving.has(id)) return;
    state.timer = setTimeout(() => this.remove(id), state.duration);
  }

  private push(message: UToastMessageOptions): void {
    if (this.preventOpenDuplicates() && containsMessage(this.messages(), message)) {
      return;
    }
    if (this.preventDuplicates() && containsMessage(this.messagesArchive, message)) {
      return;
    }

    const id = nextId++;
    const entry: ToastEntry = { ...message, id };
    this.messages.update((list) => [...list, entry]);
    if (this.preventDuplicates()) {
      this.messagesArchive.push(message);
    }

    if (!entry.sticky) {
      // Match PrimeNG (`toast/toast.ts`): `message.life || this.life || 3000`
      // so 0 falls back to the component's `life` default (or 3000).
      const duration = entry.life || this.life() || 3000;
      this.timers.set(id, { duration, timer: setTimeout(() => this.remove(id), duration) });
    }

    afterNextRender(
      () => {
        if (!this.leaving.has(id)) void this.motionFor(id)?.enter();
      },
      { injector: this.injector }
    );
  }

  protected remove(id: number): void {
    if (this.leaving.has(id)) return;
    const state = this.timers.get(id);
    if (state) {
      if (state.timer !== undefined) clearTimeout(state.timer);
      this.timers.delete(id);
    }

    const drop = () => {
      this.leaving.delete(id);
      this.motions.delete(id);
      this.messages.update((list) => list.filter((m) => m.id !== id));
    };
    // The leave classes only exist once `leave()` adds them, so the motion
    // utility, not a style read here, decides whether there is anything to wait for.
    const motion = this.motionFor(id);
    if (!motion) {
      drop();
      return;
    }
    this.leaving.add(id);
    void motion.leave().then(drop);
  }

  private motionFor(id: number): MotionInstance | undefined {
    const existing = this.motions.get(id);
    if (existing) return existing;
    const node = this.hostEl.nativeElement.querySelector<HTMLElement>(`[data-u-toast-id="${id}"]`);
    if (!node) return undefined;
    const motion = createMotion(node, {
      name: "u-toast-message",
      ...this.ptm("motion"),
      ...this.motionOptions(),
    });
    this.motions.set(id, motion);
    return motion;
  }

  private clearAll(): void {
    this.messages().forEach((m) => this.remove(m.id));
  }

  private syncZIndex(active: boolean, baseZIndex: number): void {
    const host = this.hostEl.nativeElement;
    if (active && !this.zIndexApplied) {
      ZIndex.set("modal", host, baseZIndex || DEFAULT_BASE_Z_INDEX);
      this.zIndexApplied = true;
    } else if (!active && this.zIndexApplied) {
      ZIndex.clear(host);
      this.zIndexApplied = false;
    }
  }

  private applyBreakpoints(breakpoints: Record<string, Record<string, string>> | undefined): void {
    const host = this.hostEl.nativeElement;
    if (!breakpoints || Object.keys(breakpoints).length === 0) {
      host.removeAttribute(this.attrSelector);
      this.removeBreakpointStyle();
      return;
    }

    if (typeof document === "undefined") return;
    host.setAttribute(this.attrSelector, "");
    if (!this.styleEl) {
      this.styleEl = document.createElement("style");
      this.styleEl.setAttribute("data-u-toast-breakpoints", this.attrSelector);
      document.head.appendChild(this.styleEl);
    }
    this.styleEl.textContent = buildBreakpointCss(this.attrSelector, breakpoints);
  }

  private removeBreakpointStyle(): void {
    this.styleEl?.remove();
    this.styleEl = null;
  }
}
