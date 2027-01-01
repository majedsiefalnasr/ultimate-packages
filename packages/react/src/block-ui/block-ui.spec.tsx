import * as React from "react";
import { renderToString } from "react-dom/server";
import { describe, it, expect, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { UBlockUI, type UBlockUIHandle } from "./block-ui";

describe("UBlockUI", () => {
  it("renders its children and no mask when not blocked", () => {
    render(
      <UBlockUI>
        <p>content</p>
      </UBlockUI>
    );
    expect(screen.getByText("content")).toBeInTheDocument();
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("renders a mask when blocked is true", () => {
    render(
      <UBlockUI blocked>
        <p>content</p>
      </UBlockUI>
    );
    expect(document.querySelector(".u-blockui-mask")).not.toBeNull();
  });

  it("toggles the mask visibility when blocked changes", () => {
    const { rerender } = render(<UBlockUI blocked={false} />);
    expect(document.querySelector(".u-blockui-mask")).toBeNull();

    rerender(<UBlockUI blocked={true} />);
    expect(document.querySelector(".u-blockui-mask")).not.toBeNull();

    rerender(<UBlockUI blocked={false} />);
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("sets aria-busy reflecting blocked", () => {
    render(<UBlockUI blocked />);
    expect(document.querySelector(".u-blockui-container")?.getAttribute("aria-busy")).toBe("true");
  });

  it("applies the fullScreen document mask class", () => {
    const { unmount } = render(<UBlockUI blocked fullScreen />);
    expect(document.querySelector(".u-blockui-mask-document")?.parentElement).toBe(document.body);
    unmount();
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("moves the full-screen mask to body and back, and renders it in place on the server (#346)", () => {
    const { rerender, container } = render(<UBlockUI blocked fullScreen />);
    const mask = () => document.querySelector<HTMLElement>(".u-blockui-mask");
    expect(mask()?.parentElement).toBe(document.body);
    expect(Number(mask()?.style.zIndex)).toBeGreaterThanOrEqual(1100);
    rerender(<UBlockUI blocked fullScreen={false} />);
    expect(mask()?.parentElement).toBe(container.firstElementChild);
    expect(renderToString(<UBlockUI blocked fullScreen />)).toContain("u-blockui-mask-document");
  });

  it("calls onBlocked and onUnblocked as blocked toggles", () => {
    const onBlocked = vi.fn();
    const onUnblocked = vi.fn();
    const { rerender } = render(
      <UBlockUI blocked={false} onBlocked={onBlocked} onUnblocked={onUnblocked} />
    );

    rerender(<UBlockUI blocked={true} onBlocked={onBlocked} onUnblocked={onUnblocked} />);
    expect(onBlocked).toHaveBeenCalledOnce();

    rerender(<UBlockUI blocked={false} onBlocked={onBlocked} onUnblocked={onUnblocked} />);
    expect(onUnblocked).toHaveBeenCalledOnce();
  });

  it("keeps the own-region mask geometry in the registered style (row 1)", () => {
    render(<UBlockUI blocked />);
    const css = Array.from(document.querySelectorAll("style"))
      .map((el) => el.textContent ?? "")
      .join("\n");
    expect(css).toMatch(/\.u-blockui-mask\s*\{\s*position:\s*absolute/);
  });

  it("layers the mask on the modal/overlay base and clears it on unblock (rows 4, 13)", () => {
    const { rerender } = render(<UBlockUI blocked baseZIndex={10} />);
    const mask = document.querySelector(".u-blockui-mask") as HTMLElement;
    expect(Number(mask.style.zIndex)).toBeGreaterThan(10);
    rerender(<UBlockUI blocked={false} baseZIndex={10} />);
    expect(mask.style.zIndex).toBe("");
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("uses the modal layer when fullScreen and leaves z-index unset without autoZIndex", () => {
    const { unmount } = render(<UBlockUI blocked fullScreen />);
    expect(
      Number((document.querySelector(".u-blockui-mask") as HTMLElement).style.zIndex)
    ).toBeGreaterThanOrEqual(1100);
    unmount();
    render(<UBlockUI blocked autoZIndex={false} />);
    expect((document.querySelector(".u-blockui-mask") as HTMLElement).style.zIndex).toBe("");
  });

  it("exposes block, unblock and getElement through the ref (row 6)", () => {
    const ref = React.createRef<UBlockUIHandle>();
    const onBlocked = vi.fn();
    const onUnblocked = vi.fn();
    render(<UBlockUI ref={ref} onBlocked={onBlocked} onUnblocked={onUnblocked} />);
    expect(ref.current?.getElement()).toBe(document.querySelector(".u-blockui-container"));

    act(() => ref.current?.block());
    expect(document.querySelector(".u-blockui-mask")).not.toBeNull();
    expect(onBlocked).toHaveBeenCalledOnce();

    act(() => ref.current?.unblock());
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
    expect(onUnblocked).toHaveBeenCalledOnce();
  });

  it("renders the template inside the mask (row 7)", () => {
    render(<UBlockUI blocked template={<span data-testid="spinner">wait</span>} />);
    expect(document.querySelector(".u-blockui-mask [data-testid=spinner]")).not.toBeNull();
  });

  it("renders a function template inside the mask (row 7)", () => {
    render(<UBlockUI blocked template={() => <i data-testid="fn">fn</i>} />);
    expect(screen.getByTestId("fn")).toBeInTheDocument();
  });

  it("keeps the mask until animationend, then removes it (row 8)", () => {
    const { rerender } = render(<UBlockUI blocked />);
    const mask = document.querySelector(".u-blockui-mask") as HTMLElement;
    const spy = vi
      .spyOn(window, "getComputedStyle")
      .mockReturnValue({ animationDuration: "0.15s" } as CSSStyleDeclaration);
    rerender(<UBlockUI blocked={false} />);
    expect(mask.className).toContain("u-overlay-mask-leave-active");
    expect(document.querySelector(".u-blockui-mask")).not.toBeNull();
    act(() => {
      mask.dispatchEvent(new Event("animationend"));
    });
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
    spy.mockRestore();
  });

  it("removes the mask after the fallback timer if animationend never fires (row 8)", () => {
    vi.useFakeTimers();
    try {
      const { rerender } = render(<UBlockUI blocked />);
      const spy = vi
        .spyOn(window, "getComputedStyle")
        .mockReturnValue({ animationDuration: "0.15s" } as CSSStyleDeclaration);
      rerender(<UBlockUI blocked={false} />);
      expect(document.querySelector(".u-blockui-mask")).not.toBeNull();
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(document.querySelector(".u-blockui-mask")).toBeNull();
      spy.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });

  it("blurs the focused element when fullScreen blocks and restores it after (row 10)", () => {
    const tree = (blocked: boolean) => (
      <>
        <button data-testid="b">b</button>
        <UBlockUI blocked={blocked} fullScreen />
      </>
    );
    const { rerender } = render(tree(false));
    const button = screen.getByTestId("b");
    button.focus();
    expect(document.activeElement).toBe(button);
    rerender(tree(true));
    expect(document.activeElement).not.toBe(button);
    rerender(tree(false));
    expect(document.activeElement).toBe(button);
  });

  it("forwards native attributes and className/style to the root (row 12)", () => {
    render(<UBlockUI id="x" data-foo="1" className="mine" style={{ height: 50 }} />);
    const root = document.getElementById("x") as HTMLElement;
    expect(root.getAttribute("data-foo")).toBe("1");
    expect(root.className).toContain("mine");
    expect(root.style.height).toBe("50px");
  });

  it("maps pt sections onto the root and the mask (rows 14, 15)", () => {
    render(<UBlockUI blocked pt={{ root: { "data-pt": "r" }, mask: { "data-pt": "m" } }} />);
    expect(document.querySelector(".u-blockui-container")?.getAttribute("data-pt")).toBe("r");
    expect(document.querySelector(".u-blockui-mask")?.getAttribute("data-pt")).toBe("m");
  });

  it("drops Ultimate's classes when unstyled (row 16)", () => {
    render(<UBlockUI blocked unstyled />);
    expect(document.querySelector(".u-blockui-container")).toBeNull();
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("hands ptOptions to the pass-through resolver (row 15)", () => {
    const merge = vi.fn((_global: unknown, self: unknown, datasets: unknown) => ({
      ...(self as object),
      ...(datasets as object),
      "data-merged": "yes",
    }));
    render(<UBlockUI pt={{ root: { "data-part": "root" } }} ptOptions={{ mergeProps: merge }} />);
    const root = document.querySelector(".u-blockui-container")!;
    expect(merge).toHaveBeenCalled();
    expect(root.getAttribute("data-merged")).toBe("yes");
    expect(root.getAttribute("data-part")).toBe("root");
  });
});

describe("UBlockUI unblocked timing (#248)", () => {
  it("calls onUnblocked after the mask has left the DOM", () => {
    const seen: boolean[] = [];
    const onUnblocked = () => seen.push(!!document.querySelector(".u-blockui-mask"));
    const { rerender } = render(<UBlockUI blocked onUnblocked={onUnblocked} />);
    rerender(<UBlockUI blocked={false} onUnblocked={onUnblocked} />);
    expect(seen).toEqual([false]);
  });
});
