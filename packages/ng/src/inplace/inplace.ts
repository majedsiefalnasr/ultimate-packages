import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  inject,
  input,
  linkedSignal,
  output,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { inplaceStyleModule } from "./inplace-style";

/** Template context handed to the `#content` template — matches real source's own `closeCallback` context shape. */
export interface UInplaceContentContext {
  closeCallback: (event?: Event) => void;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Inplace` component (see
 * `.vendor-extracted/ng/inplace/inplace.ts`). Provides easy editing/display
 * at the same time: clicking the display content activates and swaps in
 * the edit content — matching real source's own `active`/`disabled`/
 * `preventClick` structural shape, public `activate()`/`deactivate()`
 * methods, and its `#content` template `closeCallback` context.
 *
 * Deliberately excludes real source's deprecated `closable`/`closeIcon`/
 * `closeAriaLabel` inputs, `closeicon` template, and built-in `p-button`
 * close control — recorded as intentional in ADR-112. Consumers render
 * their own close affordance inside `#content` using `closeCallback`.
 * Also excludes the separate `InplaceDisplay`/`InplaceContent` marker
 * components — this port uses plain `ng-content select` for the display
 * slot and a named `#content` template for the edit slot.
 */
@Component({
  standalone: true,
  selector: "u-inplace",
  imports: [CommonModule, UBind],
  hostDirectives: [UBind],
  template: `
    @if (!isActive()) {
      <div
        [uBind]="ptm('display')"
        [class]="cx('display')"
        tabindex="0"
        role="button"
        [attr.data-p-disabled]="disabled()"
        (click)="onActivateClick($event)"
        (keydown)="onKeydown($event)"
      >
        <ng-content select="[displayContent]"></ng-content>
      </div>
    } @else {
      <div [uBind]="ptm('content')" [class]="cx('content')">
        <ng-container
          *ngTemplateOutlet="
            contentTemplate ?? null;
            context: { closeCallback: onDeactivateClick.bind(this) }
          "
        ></ng-container>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "cx('root')",
    "[attr.aria-live]": "'polite'",
  },
})
export class UInplace extends UBaseComponent implements AfterViewChecked {
  private readonly bindDirective = inject(UBind, { self: true });

  protected override readonly componentName = "inplace";
  protected override readonly styleModule = inplaceStyleModule;

  /** Whether the content is displayed. */
  active = input(false, { transform: booleanAttribute });
  /** Whether the component is disabled. */
  disabled = input(false, { transform: booleanAttribute });
  /** Prevents activation/deactivation via click. */
  preventClick = input(false, { transform: booleanAttribute });

  /** Emitted when inplace is opened. */
  onActivate = output<Event | undefined>();
  /** Emitted when inplace is closed. */
  onDeactivate = output<Event | undefined>();

  @ContentChild("content", { descendants: false })
  protected contentTemplate?: TemplateRef<UInplaceContentContext>;

  /** Tracks active state locally while re-syncing whenever the `active` input changes. */
  protected readonly isActive = linkedSignal(() => this.active());

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  protected onActivateClick(event: Event): void {
    if (!this.preventClick()) this.activate(event);
  }

  protected onDeactivateClick(event?: Event): void {
    if (!this.preventClick()) this.deactivate(event);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.code === "Enter") {
      this.activate(event);
      event.preventDefault();
    }
  }

  /** Activates the edit content view. */
  activate(event?: Event): void {
    if (this.disabled()) return;
    this.isActive.set(true);
    this.onActivate.emit(event);
  }

  /** Deactivates the edit content view and returns to display mode. */
  deactivate(event?: Event): void {
    if (this.disabled()) return;
    this.isActive.set(false);
    this.onDeactivate.emit(event);
  }
}
