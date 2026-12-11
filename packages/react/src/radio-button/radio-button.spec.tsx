import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { URadioButton, type URadioButtonHandle } from "./radio-button";

describe("URadioButton", () => {
  it("renders a native radio input reflecting the checked prop", () => {
    render(<URadioButton checked={true} onChange={() => {}} />);
    expect(screen.getByRole("radio")).toBeChecked();
  });

  it("does not manage its own internal checked state — stays checked=false until the prop changes", () => {
    const onChange = vi.fn();
    render(<URadioButton checked={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole("radio"));
    expect(onChange).toHaveBeenCalledOnce();
    expect(screen.getByRole("radio")).not.toBeChecked();
  });

  it("onChange receives a custom event shape with checked/value/originalEvent", () => {
    const onChange = vi.fn();
    render(<URadioButton checked={false} onChange={onChange} name="option" value="a" />);
    fireEvent.click(screen.getByRole("radio"));
    expect(onChange).toHaveBeenCalledWith(
      expect.objectContaining({
        checked: true,
        value: "a",
        target: expect.objectContaining({ name: "option", checked: true, value: "a" }),
      })
    );
  });

  it("applies disabled to the native input and prevents onChange", () => {
    const onChange = vi.fn();
    render(<URadioButton checked={false} onChange={onChange} disabled />);
    const input = screen.getByRole("radio");
    expect(input).toBeDisabled();
    fireEvent.click(input);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("sets aria-invalid from the invalid prop", () => {
    render(<URadioButton checked={false} onChange={() => {}} invalid />);
    expect(screen.getByRole("radio")).toHaveAttribute("aria-invalid", "true");
  });

  it("forwards inputRef to the native <input> element", () => {
    const inputRef = React.createRef<HTMLInputElement>();
    render(<URadioButton checked={false} onChange={() => {}} inputRef={inputRef} />);
    expect(inputRef.current).toBeInstanceOf(HTMLInputElement);
    expect(inputRef.current?.type).toBe("radio");
  });

  it("native name grouping: multiple controlled radios sharing a name render independently", () => {
    function Group() {
      const [selected, setSelected] = React.useState("a");
      return (
        <>
          <URadioButton
            name="group"
            value="a"
            checked={selected === "a"}
            onChange={(e) => setSelected(e.value as string)}
          />
          <URadioButton
            name="group"
            value="b"
            checked={selected === "b"}
            onChange={(e) => setSelected(e.value as string)}
          />
        </>
      );
    }
    render(<Group />);
    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toBeChecked();
    fireEvent.click(radios[1]);
    expect(radios[1]).toBeChecked();
    expect(radios[0]).not.toBeChecked();
  });

  it("ref handle exposes focus(), getElement() and getInput()", () => {
    const ref = React.createRef<URadioButtonHandle>();
    render(<URadioButton ref={ref} checked={false} onChange={() => {}} />);
    act(() => ref.current?.focus());
    expect(document.activeElement).toBe(screen.getByRole("radio"));
    expect(ref.current?.getInput()).toBe(screen.getByRole("radio"));
    expect(ref.current?.getElement()).toBeInstanceOf(HTMLDivElement);
  });
});

describe("URadioButton — input attributes, pass-through and styling", () => {
  const root = (container: HTMLElement) => container.firstElementChild as HTMLElement;

  it("puts required and tabIndex on the native input", () => {
    render(<URadioButton checked={false} required tabIndex={3} />);
    const input = screen.getByRole("radio");
    expect(input).toBeRequired();
    expect(input).toHaveAttribute("tabindex", "3");
  });

  it("puts aria-label and aria-labelledby on the native input", () => {
    render(<URadioButton checked={false} aria-label="Accept" aria-labelledby="terms" />);
    const input = screen.getByRole("radio");
    expect(input).toHaveAttribute("aria-label", "Accept");
    expect(input).toHaveAttribute("aria-labelledby", "terms");
  });

  it("calls onFocus and onBlur from the native input", () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(<URadioButton checked={false} onFocus={onFocus} onBlur={onBlur} />);
    const input = screen.getByRole("radio");
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(onFocus).toHaveBeenCalledOnce();
    expect(onBlur).toHaveBeenCalledOnce();
  });

  it("puts other attributes on the root, not the input", () => {
    const { container } = render(<URadioButton checked={false} data-testid="accept" />);
    expect(root(container)).toHaveAttribute("data-testid", "accept");
    expect(screen.getByRole("radio")).not.toHaveAttribute("data-testid");
  });

  it("applies the state and variant classes and data attributes", () => {
    const { container } = render(<URadioButton checked disabled invalid variant="filled" />);
    for (const name of [
      "u-radio-button",
      "u-radio-button-checked",
      "p-disabled",
      "p-invalid",
      "p-variant-filled",
    ]) {
      expect(root(container)).toHaveClass(name);
    }
    expect(root(container)).toHaveAttribute("data-p-checked", "true");
    expect(root(container)).toHaveAttribute("data-p-disabled", "true");
  });

  it("applies pass-through attributes with the checked and disabled context", () => {
    const { container } = render(
      <URadioButton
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
    expect(root(container)).toHaveAttribute("data-pc-name", "radiobutton");
    expect(screen.getByRole("radio")).toHaveAttribute("data-slot", "input");
    expect(container.querySelector(".u-radio-button-box")).toHaveAttribute(
      "data-slot",
      "box-true-false"
    );
    expect(container.querySelector(".u-radio-button-icon")).toHaveAttribute("data-slot", "icon");
  });

  it("renders no Ultimate classes when unstyled", () => {
    const { container } = render(<URadioButton checked unstyled />);
    expect(container.querySelector("[class*='u-radio-button']")).toBeNull();
  });

  it("registers the shared radiobutton styles", () => {
    render(<URadioButton checked={false} />);
    const css = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent)
      .join("");
    expect(css).toContain(".u-radio-button-sm");
  });
});
