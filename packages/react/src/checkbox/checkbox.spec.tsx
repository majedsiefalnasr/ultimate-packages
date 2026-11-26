import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { UCheckbox, type UCheckboxHandle } from "./checkbox";

describe("UCheckbox", () => {
  it("renders a native checkbox input reflecting the checked prop", () => {
    render(<UCheckbox checked={true} onChange={() => {}} />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("does not manage its own internal checked state — stays checked=false until the prop changes", () => {
    const onChange = vi.fn();
    render(<UCheckbox checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledOnce();
    // A fully-controlled component must not flip its own visual state without a prop change:
    expect(screen.getByRole("checkbox")).not.toBeChecked();
  });

  it("onChange receives a custom event shape with checked/value/originalEvent", () => {
    const onChange = vi.fn();
    render(<UCheckbox checked={false} onChange={onChange} name="agree" />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        checked: true,
        target: expect.objectContaining({ name: "agree", checked: true }),
      })
    );
  });

  it("respects trueValue/falseValue for non-boolean checked semantics", () => {
    render(<UCheckbox checked="yes" trueValue="yes" falseValue="no" onChange={() => {}} />);
    expect(screen.getByRole("checkbox")).toBeChecked();
  });

  it("applies disabled to the native input and prevents onChange", () => {
    const onChange = vi.fn();
    render(<UCheckbox checked={false} onChange={onChange} disabled />);
    const input = screen.getByRole("checkbox");
    expect(input).toBeDisabled();
    fireEvent.click(input);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("sets aria-invalid from the invalid prop", () => {
    render(<UCheckbox checked={false} onChange={() => {}} invalid />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("forwards inputRef to the native <input> element", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    render(<UCheckbox checked={false} onChange={() => {}} inputRef={inputRef} />);
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(inputRef.current?.type).toBe("checkbox");
  });
});

describe("UCheckbox PrimeReact parity", () => {
  const root = (container: HTMLElement) => container.firstElementChild as HTMLElement;

  it("restores the native checked state after a read-only click", () => {
    const onChange = vi.fn();
    render(<UCheckbox checked={false} onChange={onChange} readOnly />);
    const input = screen.getByRole("checkbox");
    fireEvent.click(input);
    expect(onChange).not.toHaveBeenCalled();
    expect(input).not.toBeChecked();
    expect(input).toHaveAttribute("readonly");
  });

  it("reports the value, the next checked value and a typed target", () => {
    const onChange = vi.fn();
    render(
      <UCheckbox
        checked="no"
        trueValue="yes"
        falseValue="no"
        value="terms"
        name="agree"
        id="agree-root"
        onChange={onChange}
      />
    );
    fireEvent.click(screen.getByRole("checkbox"));
    const event = onChange.mock.calls[0][0];
    expect(event.value).toBe("terms");
    expect(event.checked).toBe("yes");
    expect(event.stopPropagation).toBeTypeOf("function");
    expect(event.preventDefault).toBeTypeOf("function");
    expect(event.target).toEqual({
      type: "checkbox",
      name: "agree",
      id: "agree-root",
      value: "terms",
      checked: "yes",
    });
  });

  it("focuses the input after a change", () => {
    render(<UCheckbox checked={false} onChange={() => {}} />);
    const input = screen.getByRole("checkbox");
    fireEvent.click(input);
    expect(input).toHaveFocus();
  });

  it("leaves focus alone when the change handler prevents the default", () => {
    render(<UCheckbox checked={false} onChange={(event) => event.preventDefault()} />);
    const input = screen.getByRole("checkbox");
    fireEvent.click(input);
    expect(input).not.toHaveFocus();
  });

  it("calls onFocus and onBlur from the input", () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(<UCheckbox checked={false} onFocus={onFocus} onBlur={onBlur} />);
    const input = screen.getByRole("checkbox");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(onFocus).toHaveBeenCalledOnce();
    expect(onBlur).toHaveBeenCalledOnce();
  });

  it("exposes focus, getElement and getInput on the ref", () => {
    const ref = React.createRef<UCheckboxHandle>();
    const { container } = render(<UCheckbox ref={ref} checked={false} />);
    ref.current?.focus();
    expect(screen.getByRole("checkbox")).toHaveFocus();
    expect(ref.current?.getElement()).toBe(root(container));
    expect(ref.current?.getInput()).toBe(screen.getByRole("checkbox"));
  });

  it("renders a custom icon in each supported form, only when checked", () => {
    const { container, rerender } = render(<UCheckbox checked icon="pi pi-star" />);
    expect(container.querySelector("span.pi-star")).toHaveClass("u-checkbox-icon");
    rerender(<UCheckbox checked icon={<b className="own" />} />);
    expect(container.querySelector("b.own")).toHaveClass("u-checkbox-icon");
    rerender(<UCheckbox checked icon={(iconProps) => <i {...iconProps} />} />);
    expect(container.querySelector("i")).toHaveClass("u-checkbox-icon");
    rerender(<UCheckbox checked={false} icon="pi pi-star" />);
    expect(container.querySelector(".u-checkbox-icon")).toBeNull();
  });

  it("hides the default check icon from assistive technology", () => {
    const { container } = render(<UCheckbox checked />);
    expect(container.querySelector("svg.u-checkbox-icon")).toHaveAttribute("aria-hidden", "true");
  });

  it("puts aria props and tabIndex on the input and other props on the root", () => {
    const onClick = vi.fn();
    const { container } = render(
      <UCheckbox
        checked={false}
        aria-label="Accept"
        aria-labelledby="terms"
        tabIndex={3}
        inputId="accept"
        id="accept-root"
        name="accept"
        required
        title="Terms"
        data-testid="accept-box"
        style={{ margin: 4 }}
        className="own"
        onClick={onClick}
      />
    );
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input).toHaveAttribute("aria-label", "Accept");
    expect(input).toHaveAttribute("aria-labelledby", "terms");
    expect(input).toHaveAttribute("tabindex", "3");
    expect(input).toHaveAttribute("name", "accept");
    expect(input).toBeRequired();
    expect(input.id).toBe("accept");
    expect(input).not.toHaveAttribute("title");
    expect(root(container).id).toBe("accept-root");
    expect(root(container)).toHaveAttribute("title", "Terms");
    expect(root(container)).toHaveAttribute("data-testid", "accept-box");
    expect(root(container).style.margin).toBe("4px");
    expect(root(container)).toHaveClass("own");
    expect(root(container)).not.toHaveAttribute("aria-label");
    fireEvent.click(root(container));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("leaves aria-invalid off a valid input", () => {
    render(<UCheckbox checked={false} />);
    expect(screen.getByRole("checkbox")).not.toHaveAttribute("aria-invalid");
  });

  it("focuses the input on mount with autoFocus", () => {
    render(<UCheckbox checked={false} autoFocus />);
    expect(screen.getByRole("checkbox")).toHaveFocus();
  });

  it("marks the state classes and data-p attributes", () => {
    const { container } = render(<UCheckbox checked disabled invalid variant="filled" />);
    for (const name of [
      "u-checkbox",
      "u-component",
      "u-checkbox-checked",
      "p-highlight",
      "p-disabled",
      "p-invalid",
      "p-variant-filled",
    ]) {
      expect(root(container)).toHaveClass(name);
    }
    for (const element of [root(container), container.querySelector(".u-checkbox-box")]) {
      expect(element).toHaveAttribute("data-p-highlight", "true");
      expect(element).toHaveAttribute("data-p-disabled", "true");
    }
  });

  it("applies pass-through attributes with the checked and disabled context", () => {
    const { container } = render(
      <UCheckbox
        checked
        pt={{
          root: { "data-slot": "root" },
          input: { "data-slot": "input" },
          box: ({ context }: { context: { checked: boolean; disabled: boolean } }) => ({
            "data-slot": `box-${context.checked}-${context.disabled}`,
          }),
          icon: { "data-slot": "icon" },
        }}
      />
    );
    expect(root(container)).toHaveAttribute("data-slot", "root");
    expect(root(container)).toHaveAttribute("data-pc-name", "checkbox");
    expect(container.querySelector("input")).toHaveAttribute("data-slot", "input");
    expect(container.querySelector(".u-checkbox-box")).toHaveAttribute(
      "data-slot",
      "box-true-false"
    );
    expect(container.querySelector("svg")).toHaveAttribute("data-slot", "icon");
  });

  it("renders no Ultimate classes when unstyled", () => {
    const { container } = render(<UCheckbox checked unstyled />);
    expect(container.querySelector("[class*='u-checkbox']")).toBeNull();
  });
});
