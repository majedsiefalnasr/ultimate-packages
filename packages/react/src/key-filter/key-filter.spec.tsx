import * as React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { useKeyFilter, type UKeyFilterPattern } from "./key-filter";
import { UInputText } from "../input-text";
import { UInputTextarea } from "../input-textarea";

function TestInput({
  pattern,
  validateOnly,
  onValidate,
}: {
  pattern?: RegExp | UKeyFilterPattern;
  validateOnly?: boolean;
  onValidate?: (valid: boolean) => void;
}) {
  const ref = React.useRef<HTMLInputElement>(null);
  useKeyFilter(ref, { pattern, validateOnly, onValidate });
  return <input ref={ref} aria-label="filtered" />;
}

function filtered(): HTMLInputElement {
  return screen.getByLabelText("filtered") as HTMLInputElement;
}

function keypress(input: HTMLInputElement, key: string): boolean {
  const event = new KeyboardEvent("keypress", { key, cancelable: true, bubbles: true });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

function paste(input: HTMLElement, text: string): boolean {
  const event = new Event("paste", { cancelable: true, bubbles: true }) as ClipboardEvent;
  Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

function beforeInput(input: HTMLInputElement, data: string | null): boolean {
  const event = new InputEvent("beforeinput", { data, cancelable: true, bubbles: true });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

describe("useKeyFilter", () => {
  afterEach(() => vi.restoreAllMocks());

  it("blocks a non-matching keypress for the 'int' preset", () => {
    render(<TestInput pattern="int" />);
    expect(keypress(filtered(), "a")).toBe(true);
  });

  it("allows a matching keypress for the 'int' preset", () => {
    render(<TestInput pattern="int" />);
    expect(keypress(filtered(), "5")).toBe(false);
  });

  it("tests the typed key alone, not the value plus the key", () => {
    render(<TestInput pattern={/^[a-z]$/} />);
    const input = filtered();
    input.value = "ab";
    expect(keypress(input, "c")).toBe(false);
    expect(keypress(input, "1")).toBe(true);
  });

  it.each<[UKeyFilterPattern, string, string]>([
    ["pint", "7", "-"],
    ["int", "-", "."],
    ["pnum", ".", "-"],
    ["money", ",", "-"],
    ["num", "-", ","],
    ["hex", "F", "g"],
    ["email", "@", "+"],
    ["alpha", "_", "1"],
    ["alphanum", "Z", "-"],
  ])("preset %s allows %s after digits and blocks %s", (pattern, allowed, blocked) => {
    render(<TestInput pattern={pattern} />);
    const input = filtered();
    input.value = "12";
    expect(keypress(input, allowed)).toBe(false);
    expect(keypress(input, blocked)).toBe(true);
  });

  it("does not block named keys such as Enter", () => {
    render(<TestInput pattern="int" />);
    expect(keypress(filtered(), "Enter")).toBe(false);
  });

  it("blocks pasting text containing an invalid character", () => {
    render(<TestInput pattern="int" />);
    expect(paste(filtered(), "12a3")).toBe(true);
  });

  it("allows pasting text that fully matches the pattern", () => {
    render(<TestInput pattern="int" />);
    expect(paste(filtered(), "123")).toBe(false);
  });

  it("filters neither keys nor paste when validateOnly is set", () => {
    render(<TestInput pattern="int" validateOnly />);
    expect(keypress(filtered(), "a")).toBe(false);
    expect(paste(filtered(), "abc")).toBe(false);
  });

  it("reports the whole value's validity on input when validateOnly is set", () => {
    const onValidate = vi.fn();
    render(<TestInput pattern={/^\d{3}$/} validateOnly onValidate={onValidate} />);
    const input = filtered();
    for (const value of ["12", "123", ""]) {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    expect(onValidate.mock.calls.map(([valid]) => valid)).toEqual([false, true, true]);
  });

  it("ignores beforeinput off Android", () => {
    render(<TestInput pattern="int" />);
    expect(beforeInput(filtered(), "a")).toBe(false);
  });

  it("filters on beforeinput instead of keypress on Android", () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Linux; Android 14)");
    render(<TestInput pattern="int" />);
    const input = filtered();
    expect(keypress(input, "a")).toBe(false);
    expect(beforeInput(input, "a")).toBe(true);
    expect(beforeInput(input, "1")).toBe(false);
    expect(beforeInput(input, null)).toBe(false);
    expect(beforeInput(input, "abc")).toBe(false);
  });

  it("composes with UInputText and UInputTextarea", () => {
    function Hosts() {
      const text = React.useRef<HTMLInputElement>(null);
      const area = React.useRef<HTMLTextAreaElement>(null);
      useKeyFilter(text, { pattern: "int" });
      useKeyFilter(area, { pattern: "int" });
      return (
        <>
          <UInputText ref={text} aria-label="text" />
          <UInputTextarea ref={area} aria-label="area" />
        </>
      );
    }
    render(<Hosts />);
    expect(paste(screen.getByLabelText("text"), "a")).toBe(true);
    expect(paste(screen.getByLabelText("area"), "a")).toBe(true);
  });
});
