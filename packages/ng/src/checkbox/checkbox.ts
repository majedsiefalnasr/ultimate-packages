import { NgTemplateOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  Injector,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  contentChild,
  inject,
  input,
  linkedSignal,
  numberAttribute,
  output,
  viewChild,
} from "@angular/core";
import { NG_VALUE_ACCESSOR, NgControl } from "@angular/forms";
import {
  UBaseEditableHolder,
  UBind,
  UCheckIcon,
  UMinusIcon,
  U_PARENT_INSTANCE,
} from "@ultimate/ng-core";
import { UAutoFocus } from "@ultimate/ng/autofocus";
import { cn } from "@ultimate/uix-utils/classnames";
import { contains, equals } from "@ultimate/uix-utils/object";
import { checkboxStyleModule } from "./checkbox-style";

/** Payload of `onChange`: the native event and the value the checkbox now holds. */
export interface UCheckboxChangeEvent {
  originalEvent: Event;
  checked: unknown;
}

/** Context passed to the `#icon` template. */
export interface UCheckboxIconContext {
  checked: boolean;
  class: string | undefined;
  dataP: string | null;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Checkbox` component (see
 * `.vendor-extracted/ng/checkbox/checkbox.ts`). Renders a native
 * `<input type="checkbox">` plus a `.u-checkbox-box` that holds the icon —
 * extends `UBaseEditableHolder`, the same tier PrimeNG's `Checkbox` extends.
 *
 * As in PrimeNG, `binary` compares the value with `trueValue` and writes
 * `trueValue`/`falseValue`; without `binary` the value is an array and
 * `value` is the item the checkbox adds or removes. A non-binary toggle reads
 * the array from the host's own `NgControl` when there is one, so controls
 * that share one array do not overwrite each other.
 *
 * `indeterminate` shows the minus icon, reports the checkbox as unchecked and
 * is cleared by the first change. Unlike PrimeNG, which only changes the
 * icon, the native input also gets `indeterminate`, so assistive technology
 * announces the mixed state (as PrimeVue does).
 *
 * The native input carries `id` (`inputId`), `name`, `value`, `required`,
 * `tabindex`, the accessible name (`ariaLabel`, `ariaLabelledBy`),
 * `inputClass`, `inputStyle` and `autofocus`; `readonly` blocks user edits and
 * `invalid` adds `p-invalid` and `aria-invalid`. The control is marked touched
 * on blur. `checkboxIcon` is the class of a custom checked icon, and an
 * `#icon` template replaces the icons.
 *
 * `pt`, `unstyled` and `dt` come from `UBaseComponent`. The root section is
 * bound through the `UBind` host directive, the component provides itself as
 * `U_PARENT_INSTANCE`, and `input`, `box` and `icon` bind their own sections.
 * The CSS is the shared `@ultimate/uix-styles/checkbox` module.
 *
 * Deliberately excludes PrimeNG's `styleClass` (deprecated), the `formControl`
 * input, the `p-checkBox`/`p-check-box` selector aliases, `pTemplate` and the
 * `$pcCheckbox` instance token; each is recorded in the Checkbox ADR.
 */
@Component({
  standalone: true,
  selector: "u-checkbox",
  imports: [NgTemplateOutlet, UBind, UAutoFocus, UCheckIcon, UMinusIcon],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: UCheckbox, multi: true },
    { provide: U_PARENT_INSTANCE, useExisting: UCheckbox },
  ],
  template: `
    <input
      #input
      type="checkbox"
      [uBind]="ptm('input')"
      [class]="inputClasses()"
      [style]="inputStyle()"
      [attr.id]="inputId()"
      [attr.value]="value()"
      [attr.name]="name()"
      [checked]="checked()"
      [indeterminate]="isIndeterminate()"
      [disabled]="$disabled()"
      [attr.required]="required() ? '' : null"
      [attr.readonly]="readonly() ? '' : null"
      [attr.tabindex]="tabindex()"
      [attr.aria-labelledby]="ariaLabelledBy()"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-invalid]="invalid() ? 'true' : null"
      [uAutoFocus]="autofocus()"
      (focus)="handleFocus($event)"
      (blur)="handleBlur($event)"
      (change)="handleChange($event)"
    />
    <div [uBind]="ptm('box')" [class]="cx('box')" [attr.data-p]="dataP()">
      @if (iconTemplate(); as template) {
        <ng-container
          [ngTemplateOutlet]="template"
          [ngTemplateOutletContext]="{ checked: checked(), class: cx('icon'), dataP: dataP() }"
        ></ng-container>
      } @else {
        @if (checked()) {
          @if (checkboxIcon()) {
            <span [uBind]="ptm('icon')" [class]="iconClasses()" [attr.data-p]="dataP()"></span>
          } @else {
            <u-check-icon
              aria-hidden="true"
              [uBind]="ptm('icon')"
              [class]="cx('icon')"
              [attr.data-p]="dataP()"
            />
          }
        }
        @if (isIndeterminate()) {
          <u-minus-icon
            aria-hidden="true"
            [uBind]="ptm('icon')"
            [class]="cx('icon')"
            [attr.data-p]="dataP()"
          />
        }
      }
    </div>
  `,
  host: {
    "[class]": "cx('root', classesParams())",
    "[attr.data-p-highlight]": "checked()",
    "[attr.data-p-checked]": "checked()",
    "[attr.data-p-disabled]": "$disabled()",
    "[attr.data-p]": "dataP()",
  },
  hostDirectives: [UBind],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class UCheckbox extends UBaseEditableHolder {
  protected override readonly componentName = "checkbox";
  protected override readonly styleModule = checkboxStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly injector = inject(Injector);

  /** The item this checkbox adds to or removes from an array value. */
  value = input<unknown>();
  /** Holds a single value (`trueValue`/`falseValue`) instead of an array. */
  binary = input(false, { transform: booleanAttribute });
  /** Value in checked state, in `binary` mode. */
  trueValue = input<unknown>(true);
  /** Value in unchecked state, in `binary` mode. */
  falseValue = input<unknown>(false);
  /** Shows the mixed state until the user changes the checkbox. */
  indeterminate = input(false, { transform: booleanAttribute });
  /** Identifier of the native input, for an external `<label for>`. */
  inputId = input<string>();
  /** Name of the native input. */
  name = input<string>();
  /** Marks the native input as required. */
  required = input(false, { transform: booleanAttribute });
  /** Index of the native input in the tabbing order. */
  tabindex = input<number | undefined, unknown>(undefined, { transform: numberAttribute });
  /** Accessible name of the checkbox. */
  ariaLabel = input<string>();
  /** IDs of the elements that name the checkbox. */
  ariaLabelledBy = input<string>();
  /** Class of the native input. */
  inputClass = input<string>();
  /** Inline style of the native input. */
  inputStyle = input<Record<string, string> | null>();
  /** Blocks user edits while keeping the control focusable. */
  readonly = input(false, { transform: booleanAttribute });
  /** Shows the invalid state. */
  invalid = input(false, { transform: booleanAttribute });
  /** Focuses the checkbox on load. */
  autofocus = input(false, { transform: booleanAttribute });
  /** Input variant. */
  variant = input<"filled" | "outlined">();
  /** Size of the checkbox. */
  size = input<"small" | "large">();
  /** Class of a custom checked icon; renders a `span` instead of the default icon. */
  checkboxIcon = input<string>();

  /** Emitted when the user changes the value. */
  onChange = output<UCheckboxChangeEvent>();
  /** Emitted when the native input receives focus. */
  onFocus = output<FocusEvent>();
  /** Emitted when the native input loses focus. */
  onBlur = output<FocusEvent>();

  /** Template that replaces the icons, written as `<ng-template #icon let-checked="checked" let-class="class">`. */
  protected readonly iconTemplate = contentChild<TemplateRef<UCheckboxIconContext>>("icon", {
    descendants: false,
  });

  private readonly inputElement = viewChild<ElementRef<HTMLInputElement>>("input");

  /** The mixed state: follows `indeterminate` and is cleared by a user change. */
  protected readonly isIndeterminate = linkedSignal(() => this.indeterminate());

  /** False while indeterminate; else derived from the value, as PrimeNG's `checked` getter. */
  readonly checked = (): boolean => {
    if (this.isIndeterminate()) return false;
    return this.binary()
      ? this.modelValue() === this.trueValue()
      : contains(this.value(), this.modelValue() as unknown[]);
  };

  /** Focuses the native input. */
  focus(): void {
    this.inputElement()?.nativeElement.focus();
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  protected dataP(): string | null {
    const flags = [
      this.invalid() ? "invalid" : "",
      this.checked() ? "checked" : "",
      this.$disabled() ? "disabled" : "",
      this.variant() === "filled" ? "filled" : "",
      this.size() ?? "",
    ].filter(Boolean);
    return flags.length ? flags.join(" ") : null;
  }

  protected classesParams() {
    return {
      checked: this.checked(),
      disabled: this.$disabled(),
      invalid: this.invalid(),
      variant: this.variant(),
      size: this.size(),
    };
  }

  protected inputClasses(): string | undefined {
    return cn(this.cx("input"), this.inputClass());
  }

  protected iconClasses(): string | undefined {
    return cn(this.cx("icon"), this.checkboxIcon());
  }

  /** Writes a CVA-driven value straight through to `modelValue` — `checked()` derives from it. */
  override writeControlValue(value: unknown, setModelValue: (value: unknown) => void): void {
    setModelValue(value);
    // The same array reference, changed in place, does not notify the signal.
    this.changeDetector.markForCheck();
  }

  protected handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const blocked = this.$disabled() || this.readonly();
    const next = blocked ? undefined : this.nextValue();
    if (!blocked) {
      this.writeModelValue(next);
      this.onModelChange(next);
      this.isIndeterminate.set(false);
    }
    // The browser has already toggled the input and dropped its mixed state.
    target.checked = this.checked();
    target.indeterminate = this.isIndeterminate();
    if (!blocked) {
      this.onChange.emit({ originalEvent: event, checked: next });
    }
  }

  protected handleFocus(event: FocusEvent): void {
    this.onFocus.emit(event);
  }

  protected handleBlur(event: FocusEvent): void {
    this.onBlur.emit(event);
    this.onModelTouched();
  }

  private nextValue(): unknown {
    if (this.binary()) {
      if (this.isIndeterminate()) return this.trueValue();
      return this.checked() ? this.falseValue() : this.trueValue();
    }
    const control = this.injector.get(NgControl, null, { optional: true, self: true });
    const current = (control ? control.value : this.modelValue()) as unknown[] | null | undefined;
    if (this.checked() || this.isIndeterminate()) {
      return (current ?? []).filter((item) => !equals(item, this.value()));
    }
    return current ? [...current, this.value()] : [this.value()];
  }
}
