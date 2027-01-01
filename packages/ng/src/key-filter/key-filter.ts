import { isPlatformBrowser } from "@angular/common";
import {
  Directive,
  ElementRef,
  forwardRef,
  HostListener,
  inject,
  Injector,
  input,
  OnChanges,
  PLATFORM_ID,
} from "@angular/core";
import { NG_VALIDATORS, NgControl, type ValidationErrors, type Validator } from "@angular/forms";
import { isAndroid } from "@ultimate/uix-utils/dom";

export type UKeyFilterPattern =
  "pint" | "int" | "pnum" | "money" | "num" | "hex" | "email" | "alpha" | "alphanum";

const DEFAULT_MASKS: Record<UKeyFilterPattern, RegExp> = {
  pint: /^[\d]*$/,
  int: /^[-]?[\d]*$/,
  pnum: /^[\d.]*$/,
  money: /^[\d.\s,]*$/,
  num: /^[-]?[\d.]*$/,
  hex: /^[0-9a-f]*$/i,
  email: /^[a-z0-9_.\-@]*$/i,
  alpha: /^[a-z_]*$/i,
  alphanum: /^[a-z0-9_]*$/i,
};

/**
 * Legacy Safari reports navigation and editing keys as private-use codes. PrimeNG maps them to
 * standard key codes; here they are only recognized so they are never filtered.
 */
const SAFARI_KEY_CODES = new Set([63232, 63233, 63234, 63235, 63272, 63273, 63275, 63276, 63277]);

/** Tab, Shift, Ctrl, Alt, Pause, Caps Lock and Escape. */
const CONTROL_KEY_CODES = new Set([9, 16, 17, 18, 19, 20, 27]);

/** A `{n}` quantifier means the pattern describes a whole value, not single characters. */
const QUANTIFIER = /\{[0-9]+\}/;

/** Returns the text that `value` has and `previous` does not, when it is one contiguous run. */
function findDelta(value: string, previous: string): string {
  let delta = "";
  for (let i = 0; i < value.length; i++) {
    if (value.slice(0, i) + value.slice(i + value.length - previous.length) === previous) {
      delta = value.slice(i, i + value.length - previous.length);
    }
  }
  return delta;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `KeyFilter` directive: an attribute directive that filters
 * typed and pasted characters on its host `<input>`. With `validateOnly` it does not block keys and
 * instead reports a `validatePattern` error to Angular forms. Android does not report usable key
 * codes, so there the value is checked on `input` and reverted.
 */
@Directive({
  standalone: true,
  selector: "[uKeyFilter]",
  providers: [{ provide: NG_VALIDATORS, useExisting: forwardRef(() => UKeyFilter), multi: true }],
})
export class UKeyFilter implements Validator, OnChanges {
  private readonly el: ElementRef<HTMLInputElement> = inject(ElementRef);
  private readonly android = isPlatformBrowser(inject(PLATFORM_ID)) && isAndroid();
  private readonly injector = inject(Injector);
  private lastValue = "";
  private revalidate?: () => void;

  /** Sets the pattern for key filtering — a named preset or a custom RegExp. */
  pattern = input<RegExp | UKeyFilterPattern | undefined>(undefined, { alias: "uKeyFilter" });
  /** When enabled, instead of blocking keys, the resulting value is validated after the fact. */
  validateOnly = input(false);

  private get regex(): RegExp {
    const pattern = this.pattern();
    if (pattern instanceof RegExp) {
      return pattern;
    }
    if (pattern && pattern in DEFAULT_MASKS) {
      return DEFAULT_MASKS[pattern];
    }
    return /./;
  }

  private isValidString(value: string): boolean {
    return [...value].every((char) => this.regex.test(char));
  }

  /**
   * Restores the field and, when a forms directive is present, the model. The control is looked up
   * here rather than injected: it depends on this directive through NG_VALIDATORS.
   */
  private revert(value: string): void {
    this.el.nativeElement.value = value;
    const control = this.injector.get(NgControl, null, { self: true, optional: true });
    control?.control?.setValue(value);
  }

  /** The value to revert to: whatever the field holds before Android changes it. */
  @HostListener("beforeinput")
  protected onBeforeInput(): void {
    this.lastValue = this.el.nativeElement.value;
  }

  @HostListener("input")
  protected onInput(): void {
    if (!this.android || this.validateOnly()) {
      return;
    }
    const value = this.el.nativeElement.value;
    const inserted = findDelta(value, this.lastValue);
    const removed = findDelta(this.lastValue, value);
    const pasted = inserted.length > 1 || (!inserted && !removed);

    const rejected = pasted ? !this.isValidString(value) : !removed && !this.regex.test(inserted);
    if (rejected) {
      this.revert(this.lastValue);
    }

    const current = this.el.nativeElement.value;
    if (this.isValidString(current)) {
      this.lastValue = current;
    }
  }

  @HostListener("keypress", ["$event"])
  protected onKeyPress(event: KeyboardEvent): void {
    if (this.android || this.validateOnly()) {
      return;
    }
    if (event.ctrlKey || event.altKey || event.metaKey || event.key === "Enter") {
      return;
    }
    const code = event.keyCode || event.charCode;
    if (CONTROL_KEY_CODES.has(code) || SAFARI_KEY_CODES.has(code)) {
      return;
    }
    const existingValue = this.el.nativeElement.value || "";
    if (!this.regex.test(existingValue + event.key)) {
      event.preventDefault();
    }
  }

  @HostListener("paste", ["$event"])
  protected onPaste(event: ClipboardEvent): void {
    const clipboardData = event.clipboardData;
    if (!clipboardData) {
      return;
    }
    const pastedText = clipboardData.getData("text");
    const valid = QUANTIFIER.test(this.regex.toString())
      ? this.regex.test(pastedText)
      : this.isValidString(pastedText);
    if (!valid) {
      event.preventDefault();
    }
  }

  registerOnValidatorChange(fn: () => void): void {
    this.revalidate = fn;
  }

  /** Both inputs change what `validate()` reports, so forms must run it again. */
  ngOnChanges(): void {
    this.revalidate?.();
  }

  validate(): ValidationErrors | null {
    if (!this.validateOnly()) {
      return null;
    }
    const value = this.el.nativeElement.value;
    return value && !this.regex.test(value) ? { validatePattern: false } : null;
  }
}
