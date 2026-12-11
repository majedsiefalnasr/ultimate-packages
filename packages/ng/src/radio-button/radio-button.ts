import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injectable,
  ViewEncapsulation,
  booleanAttribute,
  inject,
  input,
  numberAttribute,
  output,
  signal,
  viewChild,
} from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import { UBaseEditableHolder, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { UAutoFocus } from "@ultimate/ng/autofocus";
import { cn } from "@ultimate/uix-utils/classnames";
import { radioButtonStyleModule } from "./radio-button-style";

/** Payload of `onClick`: the native event and the value of the selected radio. */
export interface URadioButtonClickEvent {
  originalEvent: Event;
  value: unknown;
}

/**
 * Internal, root-scoped list of live radio buttons. The browser unchecks the
 * previous native radio of a group, but Angular forms do not write back to the
 * sibling accessors, so a sibling's `checked` signal (and its host class) would
 * stay set. On selection, `select` clears `checked` on the other radios with
 * the same `name` in the same form owner. Not exported from the package.
 */
@Injectable({ providedIn: "root" })
class URadioSiblings {
  private readonly radios = new Set<URadioButton>();

  add(radio: URadioButton): void {
    this.radios.add(radio);
  }

  remove(radio: URadioButton): void {
    this.radios.delete(radio);
  }

  select(selected: URadioButton): void {
    const name = selected.name();
    if (!name) {
      return;
    }
    for (const radio of this.radios) {
      if (
        radio !== selected &&
        radio.name() === name &&
        radio.formOwner() === selected.formOwner()
      ) {
        radio.checked.set(false);
      }
    }
  }
}

/**
 * Ultimate-owned adaptation of PrimeNG's `RadioButton` component (see
 * `.vendor-extracted/ng/radiobutton/radiobutton.ts`). Renders a native
 * `<input type="radio">` inside a `.u-radio-button-box` wrapper (matching
 * upstream's own two-element template shape), extends `UBaseEditableHolder`
 * for the `ControlValueAccessor` contract via the `writeControlValue`
 * bridge — same tier `UCheckbox` extends, confirmed against real source:
 * `RadioButton extends BaseEditableHolder<RadioButtonPassThrough>`, not
 * `BaseInput`.
 *
 * Deliberately excludes upstream's public `RadioControlRegistry` and any group
 * component: radios sharing a `name` are made exclusive by the browser. A
 * private, unexported helper (`URadioSiblings`) only clears the `checked` state
 * of the radios the browser unchecked (same `name`, same form owner), because
 * Angular forms do not write back to sibling accessors.
 *
 * The native input carries `id` (`inputId`), `name`, `value`, `required`,
 * `tabindex`, the accessible name (`ariaLabel`, `ariaLabelledBy`),
 * `inputClass`, `inputStyle` and `autofocus`; `invalid` adds `p-invalid` and
 * `aria-invalid`. The control is marked touched on blur.
 *
 * `pt`, `unstyled` and `dt` come from `UBaseComponent`. The root section is
 * bound through the `UBind` host directive, and `input`, `box` and `icon` bind
 * their own sections. Also excluded: upstream's deprecated `styleClass`.
 *
 * `name` is declared as this component's own local `input()` (not inherited
 * from `UBaseEditableHolder`, which has no `name`/`required` surface) —
 * matching how `UCheckbox` declares its own local `binary`/`label` inputs
 * that aren't backed by the base tier either.
 *
 * `providers: [NG_VALUE_ACCESSOR]` is required here (not inherited), for the
 * same DI reason `UCheckbox` documents: base `@Directive` providers do not
 * propagate to a derived `@Component`.
 *
 * `writeControlValue(value, setModelValue)` mirrors `UCheckbox`'s own
 * bridge: for `binary` mode, the control value directly reflects the
 * checked boolean; for value-matching mode (the default), `checked`
 * reflects whether the written value equals this radio's own `value()`.
 */
@Component({
  standalone: true,
  selector: "u-radio-button",
  imports: [UBind, UAutoFocus],
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: URadioButton, multi: true },
    { provide: U_PARENT_INSTANCE, useExisting: URadioButton },
  ],
  template: `
    <input
      #input
      type="radio"
      [uBind]="ptm('input')"
      [class]="inputClasses()"
      [style]="inputStyle()"
      [attr.id]="inputId()"
      [attr.name]="name()"
      [checked]="checked()"
      [disabled]="$disabled()"
      [attr.value]="value()"
      [attr.required]="required() ? '' : null"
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
      <div [uBind]="ptm('icon')" [class]="cx('icon')" [attr.data-p]="dataP()"></div>
    </div>
  `,
  host: {
    "[class]": "cx('root', classesParams())",
    "[attr.data-p-checked]": "checked()",
    "[attr.data-p-disabled]": "$disabled()",
    "[attr.data-p]": "dataP()",
  },
  hostDirectives: [UBind],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class URadioButton extends UBaseEditableHolder {
  protected override readonly componentName = "radiobutton";
  protected override readonly styleModule = radioButtonStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });
  private readonly siblings = inject(URadioSiblings);

  constructor() {
    super();
    this.siblings.add(this);
    inject(DestroyRef).onDestroy(() => this.siblings.remove(this));
  }

  /** Value of the radio button — compared against the written control value to derive `checked` (non-binary mode). */
  value = input<unknown>();
  /** Allows to select a boolean value instead of matching against `value()`. */
  binary = input(false, { transform: booleanAttribute });
  /** Native `name` grouping attribute — radios sharing a `name` are mutually exclusive natively. */
  name = input<string>();
  /** Accessible label for the native input. */
  ariaLabel = input<string>();
  /** IDs of the elements that name the radio button. */
  ariaLabelledBy = input<string>();
  /** Identifier of the native input, for an external `<label for>`. */
  inputId = input<string>();
  /** Marks the native input as required. */
  required = input(false, { transform: booleanAttribute });
  /** Index of the native input in the tabbing order. */
  tabindex = input<number | undefined, unknown>(undefined, { transform: numberAttribute });
  /** Class of the native input. */
  inputClass = input<string>();
  /** Inline style of the native input. */
  inputStyle = input<Record<string, string> | null>();
  /** Shows the invalid state. */
  invalid = input(false, { transform: booleanAttribute });
  /** Focuses the radio button on load. */
  autofocus = input(false, { transform: booleanAttribute });
  /** Input variant. */
  variant = input<"filled" | "outlined">();
  /** Size of the radio button. */
  size = input<"small" | "large">();

  /** Emitted when the user selects the radio button. */
  onClick = output<URadioButtonClickEvent>();
  /** Emitted when the native input receives focus. */
  onFocus = output<FocusEvent>();
  /** Emitted when the native input loses focus. */
  onBlur = output<FocusEvent>();

  private readonly inputElement = viewChild<ElementRef<HTMLInputElement>>("input");

  /** Current checked state, reflected by the native input and CVA. */
  readonly checked = signal(false);

  /** The form the native input belongs to (`null` outside a form); used to scope name groups. */
  formOwner(): HTMLFormElement | null {
    return this.inputElement()?.nativeElement.form ?? null;
  }

  /** Focuses the native input. */
  focus(): void {
    this.inputElement()?.nativeElement.focus();
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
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

  /** Writes a CVA-driven value into `checked` and, via `setModelValue`, into `modelValue`. */
  override writeControlValue(value: unknown, setModelValue: (value: unknown) => void): void {
    const isChecked = this.binary() ? !!value : value === this.value();
    this.checked.set(isChecked);
    setModelValue(value);
  }

  protected handleChange(event: Event): void {
    if (this.$disabled()) {
      return;
    }
    this.checked.set(true);
    this.siblings.select(this);
    const next = this.binary() ? true : this.value();
    this.writeModelValue(next);
    this.onModelChange(next);
    this.onClick.emit({ originalEvent: event, value: this.value() });
  }

  protected handleFocus(event: FocusEvent): void {
    this.onFocus.emit(event);
  }

  protected handleBlur(event: FocusEvent): void {
    this.onModelTouched();
    this.onBlur.emit(event);
  }
}
