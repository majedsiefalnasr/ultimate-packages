import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render } from "@testing-library/react";
import { UltimateConfigProvider, reactCoreStyleSheet } from "@ultimate/react-core";
import { URipple, type URippleRef } from "./ripple";

afterEach(() => {
  vi.useRealTimers();
  reactCoreStyleSheet.clear();
  document.head.querySelectorAll("style").forEach((el) => el.remove());
});

describe("URipple", () => {
  it("renders an idle ink span with host/ink markers and registers structural CSS by default", () => {
    const ref = React.createRef<URippleRef>();
    const { container } = render(
      <button type="button">
        Click
        <URipple ref={ref} />
      </button>
    );

    const button = container.querySelector("button")!;
    const ink = button.querySelector(".u-ink") as HTMLSpanElement;

    expect(button.classList.contains("u-ripple")).toBe(true);
    expect(ink).not.toBeNull();
    expect(ink.getAttribute("role")).toBe("presentation");
    expect(ink.getAttribute("aria-hidden")).toBe("true");
    expect(ink.getAttribute("data-u-ink")).toBe("true");
    expect(ink.getAttribute("data-u-ink-active")).toBe("false");
    expect(ref.current?.getInk()).toBe(ink);
    expect(ref.current?.getTarget()).toBe(button);

    expect(reactCoreStyleSheet.has("ripple")).toBe(true);
    expect(reactCoreStyleSheet.getStyles().get("ripple")?.css).toContain(".u-ink");
  });

  it("sizes, positions, and activates the ink on pointerdown and clears on animationend", () => {
    const { container } = render(
      <button type="button">
        Click
        <URipple />
      </button>
    );

    const button = container.querySelector("button")!;
    const ink = button.querySelector(".u-ink") as HTMLSpanElement;

    vi.spyOn(button, "offsetWidth", "get").mockReturnValue(120);
    vi.spyOn(button, "offsetHeight", "get").mockReturnValue(40);
    vi.spyOn(button, "getBoundingClientRect").mockReturnValue({
      top: 10,
      left: 20,
      right: 140,
      bottom: 50,
      width: 120,
      height: 40,
      x: 20,
      y: 10,
      toJSON: () => ({}),
    });

    fireEvent.pointerDown(button, { bubbles: true });
    expect(ink.style.width).toBe("120px");
    expect(ink.style.height).toBe("120px");
    expect(ink.classList.contains("u-ink-active")).toBe(true);
    expect(ink.getAttribute("data-u-ink-active")).toBe("true");

    fireEvent.animationEnd(ink);
    expect(ink.classList.contains("u-ink-active")).toBe(false);
    expect(ink.getAttribute("data-u-ink-active")).toBe("false");
  });

  it("clears active ink after 401ms timeout fallback", () => {
    vi.useFakeTimers();
    const { container } = render(
      <button type="button">
        Click
        <URipple />
      </button>
    );

    const button = container.querySelector("button")!;
    const ink = button.querySelector(".u-ink") as HTMLSpanElement;

    fireEvent.pointerDown(button, { bubbles: true });
    expect(ink.classList.contains("u-ink-active")).toBe(true);

    vi.advanceTimersByTime(401);
    expect(ink.classList.contains("u-ink-active")).toBe(false);
    expect(ink.getAttribute("data-u-ink-active")).toBe("false");
  });

  it("renders nothing and registers no styles when global ripple is disabled", () => {
    const { container, rerender } = render(
      <UltimateConfigProvider value={{ ripple: false }}>
        <button type="button">
          Click
          <URipple />
        </button>
      </UltimateConfigProvider>
    );

    const button = container.querySelector("button")!;
    expect(button.querySelector(".u-ink")).toBeNull();
    expect(button.classList.contains("u-ripple")).toBe(false);
    expect(reactCoreStyleSheet.has("ripple")).toBe(false);

    rerender(
      <UltimateConfigProvider value={{ ripple: true }}>
        <button type="button">
          Click
          <URipple />
        </button>
      </UltimateConfigProvider>
    );

    expect(button.querySelector(".u-ink")).not.toBeNull();
    expect(button.classList.contains("u-ripple")).toBe(true);
    expect(reactCoreStyleSheet.has("ripple")).toBe(true);
  });

  it("removes host class and active timer on unmount", () => {
    const { container, unmount } = render(
      <button type="button">
        Click
        <URipple />
      </button>
    );

    const button = container.querySelector("button")!;
    expect(button.classList.contains("u-ripple")).toBe(true);

    unmount();
    expect(button.classList.contains("u-ripple")).toBe(false);
  });
});
