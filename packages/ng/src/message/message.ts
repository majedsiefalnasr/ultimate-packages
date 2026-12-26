import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { messageStyleModule } from "./message-style";

/** Fallback timeout in ms when a CSS leave animation never fires `animationend`. */
const LEAVE_FALLBACK_MS = 200;
const ENTER_ANIMATION = "u-animate-message-enter";
const LEAVE_ANIMATION = "u-animate-message-leave";

function hasLeaveAnimation(el: HTMLElement): boolean {
  if (typeof getComputedStyle !== "function") return false;
  const style = getComputedStyle(el);
  const name = style.animationName ?? "";
  const duration = parseFloat(style.animationDuration ?? "0");
  return name === LEAVE_ANIMATION && duration > 0;
}

/** Context passed to the custom `#container` template override. */
export interface UMessageContainerTemplateContext {
  closeCallback: (event: Event) => void;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Message` component (see
 * `.vendor-extracted/ng/message/message.ts`). Extends `UBaseComponent` (status
 * banner with optional close button and auto-dismiss timer, not a form control).
 *
 * Supports content projection (recommended) as well as PrimeNG's `text`/`escape`
 * inputs, custom `#container`/`#icon`/`#closeicon` templates (direct children
 * only; `#container` replaces the text region while keeping icon and close
 * button outside it, matching PrimeNG), `pt`/`ptOptions` (ADR-077), `unstyled`
 * and per-instance `dt` (ADR-085), shared structural styles
 * (`@ultimate/uix-styles/message`, ADR-082), and enter/leave animation classes
 * (`u-message-enter-active` / `u-message-leave-active`).
 */
@Component({
  standalone: true,
  selector: "u-message",
  imports: [NgTemplateOutlet, UBind],
  template: `
    @if (visible()) {
      <div
        #rootEl
        [uBind]="ptm('root')"
        [class]="cx('root', { severity: severity() })"
        [class.u-message-enter-active]="!isUnstyled() && entering() && !leaving()"
        [class.u-message-leave-active]="!isUnstyled() && leaving()"
        role="alert"
        aria-live="polite"
        [attr.data-severity]="severity()"
        [attr.data-p]="dataP()"
        (animationend)="onAnimationEnd($event)"
      >
        <div [uBind]="ptm('contentWrapper')" [class]="cx('contentWrapper')">
          <div [uBind]="ptm('content')" [class]="cx('content')" [attr.data-p]="dataP()">
            @if (iconTemplate(); as template) {
              <ng-container [ngTemplateOutlet]="template"></ng-container>
            }
            @if (icon()) {
              <i
                [uBind]="ptm('icon')"
                [class]="iconClass()"
                [attr.data-p]="dataP()"
                aria-hidden="true"
              ></i>
            }
            @if (containerTemplate(); as template) {
              <ng-container
                [ngTemplateOutlet]="template"
                [ngTemplateOutletContext]="{ closeCallback: closeCallback }"
              ></ng-container>
            } @else {
              @if (text() && !escape()) {
                <span
                  [uBind]="ptm('text')"
                  [class]="cx('text')"
                  [innerHTML]="text()"
                  [attr.data-p]="dataP()"
                ></span>
              } @else if (text() && escape()) {
                <span [uBind]="ptm('text')" [class]="cx('text')" [attr.data-p]="dataP()">{{
                  text()
                }}</span>
              }
              <span [uBind]="ptm('text')" [class]="cx('text')" [attr.data-p]="dataP()">
                <ng-content></ng-content>
              </span>
            }
            @if (closable()) {
              <button
                type="button"
                [uBind]="ptm('closeButton')"
                [class]="cx('closeButton')"
                [attr.aria-label]="closeAriaLabel()"
                [attr.data-p]="dataP()"
                (click)="close($event)"
              >
                @if (closeIconTemplate(); as template) {
                  <ng-container [ngTemplateOutlet]="template"></ng-container>
                } @else if (closeIcon()) {
                  <i
                    [uBind]="ptm('closeIcon')"
                    [class]="closeIconClass()"
                    [attr.data-p]="dataP()"
                    aria-hidden="true"
                  ></i>
                } @else {
                  <span
                    [uBind]="ptm('closeIcon')"
                    [class]="cx('closeIcon')"
                    [attr.data-p]="dataP()"
                    aria-hidden="true"
                    >&times;</span
                  >
                }
              </button>
            }
          </div>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [UBind],
})
export class UMessage extends UBaseComponent implements OnInit, OnDestroy, AfterViewChecked {
  protected override readonly componentName = "message";
  protected override readonly styleModule = messageStyleModule;

  private readonly injector = inject(Injector);
  private readonly bindDirective = inject(UBind, { self: true });
  private readonly rootEl = viewChild<ElementRef<HTMLElement>>("rootEl");

  /** Severity level of the message. */
  severity = input<"success" | "info" | "warn" | "error" | "secondary" | "contrast">("info");
  /** Text content (deprecated in PrimeNG v20+ in favor of content projection). */
  text = input<string | undefined>();
  /** Whether displaying `text` is HTML-escaped (default `true`). */
  escape = input(true, { transform: booleanAttribute });
  /** Whether the message can be closed manually using the close icon. */
  closable = input(false, { transform: booleanAttribute });
  /** Icon to display in the message. */
  icon = input<string>();
  /** Icon to display in the message close button. */
  closeIcon = input<string>();
  /** Delay in milliseconds to close the message automatically. */
  life = input<number>();
  /** Accessible label for the close button. */
  closeAriaLabel = input<string>("Close");

  /** Emits when the message is closed. */
  onClose = output<{ originalEvent: Event }>();

  protected readonly containerTemplate = contentChild<
    TemplateRef<UMessageContainerTemplateContext>
  >("container", { descendants: false });
  protected readonly iconTemplate = contentChild<TemplateRef<void>>("icon", {
    descendants: false,
  });
  protected readonly closeIconTemplate = contentChild<TemplateRef<void>>("closeicon", {
    descendants: false,
  });

  protected readonly visible = signal(true);
  protected readonly entering = signal(true);
  protected readonly leaving = signal(false);
  protected readonly isUnstyled = computed(() => this.$unstyled());
  protected readonly dataP = computed(() => this.severity() || null);
  protected readonly iconClass = computed(() =>
    [this.cx("icon"), this.icon()].filter(Boolean).join(" ")
  );
  protected readonly closeIconClass = computed(() =>
    [this.cx("closeIcon"), this.closeIcon()].filter(Boolean).join(" ")
  );

  protected readonly closeCallback = (event: Event): void => {
    this.close(event);
  };

  private autoCloseTimer?: ReturnType<typeof setTimeout>;
  private leaveTimer?: ReturnType<typeof setTimeout>;
  private stopAnimationListener?: () => void;

  override ngOnInit(): void {
    super.ngOnInit();
    const life = this.life();
    if (life) {
      this.autoCloseTimer = setTimeout(() => this.startLeave(), life);
    }
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptm("host"));
  }

  ngOnDestroy(): void {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
    this.clearLeave();
  }

  protected close(event: Event): void {
    if (!this.visible() || this.leaving()) return;
    this.startLeave();
    this.onClose.emit({ originalEvent: event });
  }

  protected onAnimationEnd(event: AnimationEvent): void {
    if (event.target === event.currentTarget && event.animationName === ENTER_ANIMATION) {
      this.entering.set(false);
    }
  }

  private startLeave(): void {
    if (!this.visible() || this.leaving()) return;
    clearTimeout(this.autoCloseTimer);
    this.autoCloseTimer = undefined;
    if (this.isUnstyled() || !this.rootEl()) {
      this.finishLeave();
      return;
    }
    this.leaving.set(true);
    afterNextRender(() => this.waitForLeave(), { injector: this.injector });
  }

  private waitForLeave(): void {
    const el = this.rootEl()?.nativeElement;
    if (!el || !hasLeaveAnimation(el)) {
      this.finishLeave();
      return;
    }
    const onEnd = (event: AnimationEvent) => {
      if (event.target === el && event.animationName === LEAVE_ANIMATION) this.finishLeave();
    };
    el.addEventListener("animationend", onEnd);
    this.stopAnimationListener = () => el.removeEventListener("animationend", onEnd);
    this.leaveTimer = setTimeout(() => this.finishLeave(), LEAVE_FALLBACK_MS);
  }

  private finishLeave(): void {
    this.clearLeave();
    this.leaving.set(false);
    this.visible.set(false);
  }

  private clearLeave(): void {
    if (this.leaveTimer) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = undefined;
    }
    this.stopAnimationListener?.();
    this.stopAnimationListener = undefined;
  }
}
