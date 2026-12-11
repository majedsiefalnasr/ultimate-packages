import * as React from "react";
import {
  createPassThrough,
  renderIcon,
  UCheckIcon,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
  type UIconSlotProps,
  type UIconSource,
} from "@ultimate/react-core";
import { checkboxStyleModule } from "./checkbox-style";

export interface UCheckboxChangeEvent {
  originalEvent: React.ChangeEvent<HTMLInputElement>;
  /** The `value` prop. */
  value: unknown;
  /** The next `trueValue` or `falseValue`. */
  checked: unknown;
  stopPropagation: () => void;
  /** Also stops the component from moving focus back to the input. */
  preventDefault: () => void;
  target: { type: "checkbox"; name?: string; id?: string; value: unknown; checked: unknown };
}

export interface UCheckboxHandle {
  /** Moves focus to the native input. */
  focus: () => void;
  /** Returns the root element. */
  getElement: () => HTMLDivElement | null;
  /** Returns the native input. */
  getInput: () => HTMLInputElement | null;
}

export interface UCheckboxProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange" | "onFocus" | "onBlur" | "children"
> {
  checked: unknown;
  trueValue?: unknown;
  falseValue?: unknown;
  onChange?: (event: UCheckboxChangeEvent) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  /** Shows the invalid state. */
  invalid?: boolean;
  /** `filled` draws the filled background; there is no global input style. */
  variant?: "outlined" | "filled";
  name?: string;
  value?: unknown;
  /** Identifier of the root element. */
  id?: string;
  /** Identifier of the native input, for an external `<label htmlFor>`. */
  inputId?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  /** Replaces the default check icon. */
  icon?: UIconSource;
  /** Index of the native input in the tabbing order. */
  tabIndex?: number;
  /** Focuses the native input on mount. */
  autoFocus?: boolean;
  /** Classes added to the root element. */
  className?: string;
  /** Renders the component with no Ultimate classes or styles. */
  unstyled?: boolean;
  /** Attributes for the `root`, `input`, `box` and `icon` sections. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Checkbox` (see
 * `.vendor-extracted/react/checkbox/Checkbox.js` and `CheckboxBase.js`). Fully
 * controlled through `checked` and `onChange`; `checked` is compared against
 * `trueValue`, as in the real source.
 *
 * `aria-*` props and `tabIndex` go on the native input, and every other prop on
 * the root. `onFocus` and `onBlur` are the input's. After `onChange` the input
 * takes focus unless the handler called `preventDefault()`. The ref exposes
 * `focus()`, `getElement()` and `getInput()`. `pt`, `ptOptions` and `unstyled`
 * come from the shared foundations, and the CSS is the shared
 * `@ultimate/uix-styles/checkbox` module on the Aura `checkbox` tokens.
 *
 * Deliberately excludes the `tooltip` props (composition through `UTooltip`);
 * this is recorded in the Checkbox ADR. PrimeReact has no indeterminate state.
 */
export const UCheckbox = React.forwardRef<UCheckboxHandle, UCheckboxProps>(
  function UCheckbox(props, ref) {
    const {
      checked,
      trueValue = true,
      falseValue = false,
      onChange,
      onFocus,
      onBlur,
      disabled = false,
      readOnly = false,
      required,
      invalid = false,
      variant,
      name,
      value,
      id,
      inputId,
      inputRef,
      icon,
      tabIndex,
      autoFocus = false,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "checkbox",
      styleModule: checkboxStyleModule,
      unstyled,
    });
    const isChecked = checked === trueValue;
    const { ptm } = createPassThrough("checkbox", {
      props: { pt, ptOptions },
      context: { checked: isChecked, disabled },
    });
    const mergeProps = useMergeProps();
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const internalInputRef = React.useRef<HTMLInputElement | null>(null);

    const setInputRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        internalInputRef.current = node;
        if (typeof inputRef === "function") {
          inputRef(node);
        } else if (inputRef) {
          (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
        }
      },
      [inputRef]
    );

    React.useImperativeHandle(ref, () => ({
      focus: () => internalInputRef.current?.focus(),
      getElement: () => rootRef.current,
      getInput: () => internalInputRef.current,
    }));

    const ariaProps: Record<string, unknown> = {};
    const rootProps: Record<string, unknown> = {};
    for (const [key, propValue] of Object.entries(rest)) {
      if (key.startsWith("aria-")) ariaProps[key] = propValue;
      else rootProps[key] = propValue;
    }

    const handleChange = (originalEvent: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled || readOnly || !onChange) return;
      const nextChecked = isChecked ? falseValue : trueValue;
      onChange({
        originalEvent,
        value,
        checked: nextChecked,
        stopPropagation: () => originalEvent.stopPropagation(),
        preventDefault: () => originalEvent.preventDefault(),
        target: { type: "checkbox", name, id, value, checked: nextChecked },
      });
      if (originalEvent.isDefaultPrevented()) return;
      internalInputRef.current?.focus();
    };

    const iconProps = mergeProps({ className: cx("icon") }, ptm("icon")) as UIconSlotProps;

    return (
      <div
        ref={rootRef}
        {...mergeProps(
          {
            id,
            className: [
              cx("root", {
                checked: isChecked,
                disabled,
                invalid,
                filled: variant === "filled",
              }),
              className,
            ]
              .filter(Boolean)
              .join(" "),
            "data-p-highlight": isChecked,
            "data-p-disabled": disabled,
          },
          rootProps,
          ptm("root")
        )}
      >
        <input
          ref={setInputRef}
          {...mergeProps(
            {
              type: "checkbox",
              id: inputId,
              className: cx("input"),
              name,
              checked: isChecked,
              disabled,
              readOnly,
              required,
              tabIndex,
              autoFocus,
              "aria-invalid": invalid || undefined,
              onChange: handleChange,
              onFocus,
              onBlur,
              ...ariaProps,
            },
            ptm("input")
          )}
        />
        <div
          {...mergeProps(
            {
              className: cx("box"),
              "data-p-highlight": isChecked,
              "data-p-disabled": disabled,
            },
            ptm("box")
          )}
        >
          {isChecked &&
            (icon ? (
              renderIcon(icon, iconProps)
            ) : (
              <UCheckIcon aria-hidden {...(iconProps as React.SVGAttributes<SVGSVGElement>)} />
            ))}
        </div>
      </div>
    );
  }
);
