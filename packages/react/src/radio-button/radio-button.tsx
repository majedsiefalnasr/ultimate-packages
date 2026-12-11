import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { radioButtonStyleModule } from "./radio-button-style";

export interface URadioButtonChangeEvent {
  originalEvent: React.ChangeEvent<HTMLInputElement>;
  value: unknown;
  checked: boolean;
  target: { type: "radio"; name?: string; id?: string; value: unknown; checked: boolean };
}

export interface URadioButtonProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange" | "onFocus" | "onBlur" | "children"
> {
  checked: boolean;
  value?: unknown;
  onChange?: (event: URadioButtonChangeEvent) => void;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  /** `filled` draws the filled background; there is no global input style. */
  variant?: "outlined" | "filled";
  name?: string;
  /** Identifier of the root element. */
  id?: string;
  /** Identifier of the native input, for an external `<label htmlFor>`. */
  inputId?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  /** Index of the native input in the tabbing order. */
  tabIndex?: number;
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
 * Ultimate-owned adaptation of PrimeReact's `RadioButton` component (see
 * `.vendor-extracted/react/radiobutton/RadioButton.js`). Fully controlled
 * through `checked`/`onChange` (upstream's `onChange` fires with `checked: !checked`
 * only, never flipping internal state), the same discipline `UCheckbox` follows.
 *
 * `aria-*` props and `tabIndex` go on the native input, and every other prop on
 * the root. `onFocus` and `onBlur` are the input's. The ref exposes `focus()`,
 * `getElement()` and `getInput()`. `pt`, `ptOptions` and `unstyled` come from the
 * shared foundations, and the CSS is the shared `@ultimate/uix-styles/radiobutton`
 * module on the Aura `radiobutton` tokens.
 *
 * Deliberately excludes the `tooltip` props (composition through `UTooltip`, as
 * `UCheckbox` does) and a `binary` option (`checked` is already a boolean); radios
 * sharing a `name` are grouped by the caller's state. Both are recorded in the
 * RadioButton ADR.
 */
export interface URadioButtonHandle {
  focus: () => void;
  getElement: () => HTMLDivElement | null;
  getInput: () => HTMLInputElement | null;
}

export const URadioButton = React.forwardRef<URadioButtonHandle, URadioButtonProps>(
  function URadioButton(props, ref): React.ReactElement {
    const {
      checked,
      value,
      onChange,
      onFocus,
      onBlur,
      disabled = false,
      readOnly = false,
      required,
      invalid = false,
      variant,
      name,
      id,
      inputId,
      inputRef,
      tabIndex,
      autoFocus = false,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "radiobutton",
      styleModule: radioButtonStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("radiobutton", {
      props: { pt, ptOptions },
      context: { checked, disabled },
    });
    const mergeProps = useMergeProps();
    const internalInputRef = React.useRef<HTMLInputElement | null>(null);
    const rootRef = React.useRef<HTMLDivElement | null>(null);

    React.useImperativeHandle(ref, () => ({
      focus: () => internalInputRef.current?.focus(),
      getElement: () => rootRef.current,
      getInput: () => internalInputRef.current,
    }));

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

    const ariaProps: Record<string, unknown> = {};
    const rootProps: Record<string, unknown> = {};
    for (const [key, propValue] of Object.entries(rest)) {
      if (key.startsWith("aria-")) ariaProps[key] = propValue;
      else rootProps[key] = propValue;
    }

    const handleChange = (originalEvent: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled || readOnly || !onChange) return;
      const nextChecked = !checked;
      onChange({
        originalEvent,
        value,
        checked: nextChecked,
        target: { type: "radio", name, id, value, checked: nextChecked },
      });
    };

    return (
      <div
        ref={rootRef}
        {...mergeProps(
          {
            id,
            className: [
              cx("root", { checked, disabled, invalid, filled: variant === "filled" }),
              className,
            ]
              .filter(Boolean)
              .join(" "),
            "data-p-checked": checked,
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
              type: "radio",
              id: inputId,
              className: cx("input"),
              name,
              checked,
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
        <div {...mergeProps({ className: cx("box") }, ptm("box"))}>
          <div {...mergeProps({ className: cx("icon") }, ptm("icon"))} />
        </div>
      </div>
    );
  }
);
