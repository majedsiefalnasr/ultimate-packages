import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  contentChild,
  inject,
  input,
  output,
  signal,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { messageStyleModule } from "./message-style";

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
 * only), `pt`/`ptOptions` (ADR-077), `unstyled` and per-instance `dt`
 * (ADR-085), shared structural styles (`@ultimate/uix-styles/message`, ADR-082),
 * and the `u-message-enter-active` enter transition class on mount.
 */
@Component({
  standalone: true,
  selector: "u-message",
  imports: [NgTemplateOutlet, UBind],
  template: `
    @if (visible()) {
      <div
        [uBind]="ptm('root')"
        [class]="cx('root', { severity: severity() })"
        [class.u-message-enter-active]="!isUnstyled()"
        role="alert"
        aria-live="polite"
        [attr.data-severity]="severity()"
        [attr.data-p]="dataP()"
      >
        <div [uBind]="ptm('contentWrapper')" [class]="cx('contentWrapper')">
          @if (containerTemplate(); as template) {
            <ng-container
              [ngTemplateOutlet]="template"
              [ngTemplateOutletContext]="{ closeCallback: closeCallback }"
            ></ng-container>
          } @else {
            <div [uBind]="ptm('content')" [class]="cx('content')" [attr.data-p]="dataP()">
              @if (iconTemplate(); as template) {
                <ng-container [ngTemplateOutlet]="template"></ng-container>
              }
              @if (icon()) {
                <i
                  [uBind]="ptm('icon')"
                  [class]="cx('icon') ? cx('icon') + ' ' + icon() : icon()"
                  [attr.data-p]="dataP()"
                  aria-hidden="true"
                ></i>
              }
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
                      [class]="cx('closeIcon') ? cx('closeIcon') + ' ' + closeIcon() : closeIcon()"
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
          }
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

  private readonly bindDirective = inject(UBind, { self: true });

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
  protected readonly isUnstyled = computed(() => this.$unstyled());
  protected readonly dataP = computed(() => this.severity() || null);

  protected readonly closeCallback = (event: Event): void => {
    this.close(event);
  };

  private autoCloseTimer?: ReturnType<typeof setTimeout>;

  override ngOnInit(): void {
    super.ngOnInit();
    const life = this.life();
    if (life) {
      this.autoCloseTimer = setTimeout(() => this.visible.set(false), life);
    }
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptm("host"));
  }

  ngOnDestroy(): void {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
  }

  protected close(event: Event): void {
    this.visible.set(false);
    this.onClose.emit({ originalEvent: event });
  }
}
