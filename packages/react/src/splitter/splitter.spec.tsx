import * as React from "react";
import { render, act } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { USplitter, type USplitterHandle } from "./splitter";

function mockOffset(el: HTMLElement, width: number): void {
  Object.defineProperty(el, "offsetWidth", { value: width, configurable: true });
}

/** jsdom's `MouseEvent` doesn't accept `pageX`/`pageY` via its constructor init dict — set them directly (real, readonly-in-spec but writable-in-jsdom properties). */
function mouseEventAt(type: string, pageX: number): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true });
  Object.defineProperty(event, "pageX", { value: pageX, configurable: true });
  Object.defineProperty(event, "pageY", { value: 0, configurable: true });
  return event;
}

const two = [{ content: "A" }, { content: "B" }];

const basisOf = (container: HTMLElement, index = 0): string =>
  container.querySelectorAll<HTMLElement>(".u-splitter-panel")[index].style.flexBasis;

const handleOf = (container: HTMLElement): HTMLElement =>
  container.querySelector<HTMLElement>(".u-splitter-gutter-handle")!;

function drag(container: HTMLElement, from: number, to: number, gutterIndex = 0): void {
  mockOffset(container.querySelector(".u-splitter") as HTMLElement, 400);
  const gutter = container.querySelectorAll<HTMLElement>(".u-splitter-gutter")[gutterIndex];
  act(() => {
    gutter.dispatchEvent(mouseEventAt("mousedown", from));
  });
  act(() => {
    document.dispatchEvent(mouseEventAt("mousemove", to));
  });
  act(() => {
    document.dispatchEvent(mouseEventAt("mouseup", to));
  });
}

function press(container: HTMLElement, code: string): void {
  const handle = handleOf(container);
  act(() => {
    handle.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code }));
  });
  act(() => {
    handle.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
  });
}

describe("USplitter", () => {
  afterEach(() => {
    sessionStorage.clear();
    localStorage.clear();
  });
  it("renders one panel wrapper per panels entry, with gutters between them", () => {
    const { container } = render(
      <USplitter panels={[{ content: "Left" }, { content: "Right" }]} />
    );
    const panels = container.querySelectorAll(".u-splitter-panel");
    const gutters = container.querySelectorAll(".u-splitter-gutter");
    expect(panels.length).toBe(2);
    expect(gutters.length).toBe(1);
    expect(panels[0].textContent).toBe("Left");
    expect(panels[1].textContent).toBe("Right");
  });

  it("distributes initial panel sizes evenly", () => {
    const { container } = render(<USplitter panels={[{ content: "A" }, { content: "B" }]} />);
    const panels = container.querySelectorAll<HTMLElement>(".u-splitter-panel");
    expect(panels[0].style.flexBasis).toContain("50%");
    expect(panels[1].style.flexBasis).toContain("50%");
  });

  it("resizes panels on a mousedown/mousemove/mouseup drag sequence", () => {
    const { container } = render(<USplitter panels={[{ content: "A" }, { content: "B" }]} />);
    const root = container.querySelector(".u-splitter") as HTMLElement;
    mockOffset(root, 400);
    const gutter = container.querySelector(".u-splitter-gutter") as HTMLElement;

    act(() => {
      gutter.dispatchEvent(mouseEventAt("mousedown", 200));
      document.dispatchEvent(mouseEventAt("mousemove", 240));
      document.dispatchEvent(mouseEventAt("mouseup", 240));
    });

    const panels = container.querySelectorAll<HTMLElement>(".u-splitter-panel");
    expect(panels[0].style.flexBasis).toContain("60%");
  });

  it("clamps resize against each panel's minSize", () => {
    const { container } = render(
      <USplitter panels={[{ content: "A", minSize: 45 }, { content: "B" }]} />
    );
    const root = container.querySelector(".u-splitter") as HTMLElement;
    mockOffset(root, 400);
    const gutter = container.querySelector(".u-splitter-gutter") as HTMLElement;

    act(() => {
      gutter.dispatchEvent(mouseEventAt("mousedown", 200));
      document.dispatchEvent(mouseEventAt("mousemove", 0));
      document.dispatchEvent(mouseEventAt("mouseup", 0));
    });

    const panels = container.querySelectorAll<HTMLElement>(".u-splitter-panel");
    expect(panels[0].style.flexBasis).toContain("45%");
  });

  it("resizes on ArrowRight keydown for a horizontal layout, by step", () => {
    const { container } = render(
      <USplitter panels={[{ content: "A" }, { content: "B" }]} step={10} />
    );
    const root = container.querySelector(".u-splitter") as HTMLElement;
    mockOffset(root, 400);
    const handle = container.querySelector(".u-splitter-gutter-handle") as HTMLElement;

    act(() => {
      handle.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "ArrowRight" }));
      handle.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
    });

    const panels = container.querySelectorAll<HTMLElement>(".u-splitter-panel");
    expect(panels[0].style.flexBasis).not.toContain("50%");
  });

  it("calls onResizeStart and onResizeEnd around a drag", () => {
    const onResizeStart = vi.fn();
    const onResizeEnd = vi.fn();
    const { container } = render(
      <USplitter
        panels={[{ content: "A" }, { content: "B" }]}
        onResizeStart={onResizeStart}
        onResizeEnd={onResizeEnd}
      />
    );
    const root = container.querySelector(".u-splitter") as HTMLElement;
    mockOffset(root, 400);
    const gutter = container.querySelector(".u-splitter-gutter") as HTMLElement;

    act(() => {
      gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    });
    expect(onResizeStart).toHaveBeenCalledTimes(1);
    act(() => {
      document.dispatchEvent(mouseEventAt("mouseup", 200));
    });
    expect(onResizeEnd).toHaveBeenCalledTimes(1);
  });

  it("removes drag listeners on unmount, so a later mouseup writes nothing", () => {
    const onResizeEnd = vi.fn();
    const { container, unmount } = render(
      <USplitter panels={two} stateKey="unmount-test" onResizeEnd={onResizeEnd} />
    );
    mockOffset(container.querySelector(".u-splitter") as HTMLElement, 400);
    const gutter = container.querySelector<HTMLElement>(".u-splitter-gutter")!;
    act(() => {
      gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    });
    unmount();
    act(() => {
      document.dispatchEvent(mouseEventAt("mouseup", 220));
    });
    expect(onResizeEnd).not.toHaveBeenCalled();
    expect(sessionStorage.getItem("unmount-test")).toBeNull();
  });

  it("stops a held arrow key's repeat on unmount", () => {
    vi.useFakeTimers();
    try {
      const onResizeStart = vi.fn();
      const { container, unmount } = render(
        <USplitter panels={two} onResizeStart={onResizeStart} />
      );
      act(() => {
        handleOf(container).dispatchEvent(
          new KeyboardEvent("keydown", { bubbles: true, code: "ArrowRight" })
        );
      });
      expect(onResizeStart).toHaveBeenCalledTimes(1);
      unmount();
      vi.advanceTimersByTime(200);
      expect(onResizeStart).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("applies vertical layout class", () => {
    const { container } = render(
      <USplitter panels={[{ content: "A" }, { content: "B" }]} layout="vertical" />
    );
    expect(container.querySelector(".u-splitter")?.className).toContain("u-splitter-vertical");
  });

  it("uses each panel's configured size and shares the rest equally", () => {
    const { container } = render(
      <USplitter
        panels={[
          { content: "A", size: 30 },
          { content: "B", size: 70 },
        ]}
      />
    );
    expect(basisOf(container, 0)).toContain("30%");
    expect(basisOf(container, 1)).toContain("70%");
  });

  it("applies new panel sizes when the configuration changes", () => {
    const { container, rerender } = render(<USplitter panels={two} />);
    rerender(<USplitter panels={[...two, { content: "C" }]} />);
    expect(basisOf(container, 2)).toContain("33.3333");
  });

  it("keeps the adjacent pair's total when a third panel clamps a drag", () => {
    const { container } = render(
      <USplitter panels={[{ content: "A" }, { content: "B", minSize: 10 }, { content: "C" }]} />
    );
    drag(container, 200, 320);
    expect(basisOf(container, 0)).toContain("56.66");
    expect(basisOf(container, 1)).toContain("10%");
  });

  it.each([
    ["ArrowDown", "60%"],
    ["ArrowUp", "40%"],
  ])("moves the vertical gutter with %s", (code, expected) => {
    const { container } = render(<USplitter panels={two} layout="vertical" step={10} />);
    press(container, code);
    expect(basisOf(container)).toContain(expected);
  });

  it.each([
    ["Home", "80%"],
    ["End", "20%"],
    ["Enter", "80%"],
    ["NumpadEnter", "80%"],
  ])("moves the gutter with %s", (code, expected) => {
    const { container } = render(
      <USplitter
        panels={[
          { content: "A", minSize: 20 },
          { content: "B", minSize: 20 },
        ]}
      />
    );
    press(container, code);
    expect(basisOf(container)).toContain(expected);
  });

  it("toggles back to the minimum with Enter once the panel is expanded", () => {
    const { container } = render(
      <USplitter panels={[{ content: "A", minSize: 20 }, { content: "B" }]} />
    );
    press(container, "Enter");
    press(container, "Enter");
    expect(basisOf(container)).toContain("20%");
  });

  it("describes the separator", () => {
    const { container } = render(
      <USplitter
        panels={[
          {
            content: "A",
            minSize: 20,
            attrs: { id: "nav", tabIndex: 3, "aria-label": "Navigation", "aria-labelledby": "h" },
          },
          { content: "B" },
        ]}
      />
    );
    const handle = handleOf(container);
    expect(handle.getAttribute("aria-orientation")).toBe("vertical");
    expect(handle.getAttribute("aria-controls")).toBe("nav");
    expect(handle.getAttribute("aria-label")).toBe("Navigation");
    expect(handle.getAttribute("aria-labelledby")).toBe("h");
    expect(handle.getAttribute("aria-valuenow")).toBe("50");
    expect(handle.getAttribute("aria-valuetext")).toBe("50%");
    expect(handle.getAttribute("aria-valuemin")).toBe("20");
    expect(handle.getAttribute("aria-valuemax")).toBe("100");
    expect(handle.tabIndex).toBe(3);
  });

  it("puts per-panel attributes on the panel wrapper", () => {
    const { container } = render(
      <USplitter
        panels={[
          { content: "A", attrs: { className: "nav", style: { color: "red" }, title: "t" } },
          { content: "B" },
        ]}
      />
    );
    const [first, second] = container.querySelectorAll<HTMLElement>(".u-splitter-panel");
    expect(first.classList.contains("nav")).toBe(true);
    expect(first.style.color).toBe("red");
    expect(first.style.flexBasis).toContain("50%");
    expect(first.getAttribute("role")).toBe("presentation");
    expect(first.getAttribute("title")).toBe("t");
    expect(second.id).not.toBe("");
    expect(handleOf(container).getAttribute("aria-controls")).toBe(first.id);
  });

  it("uses the previous and next panel minimums for Home, End and Enter", () => {
    const cases = [
      { panels: [{ content: "A", minSize: 40 }, { content: "B" }], key: "Home", expected: "100%" },
      { panels: [{ content: "A", minSize: 40 }, { content: "B" }], key: "End", expected: "40%" },
      { panels: [{ content: "A", minSize: 40 }, { content: "B" }], key: "Enter", expected: "100%" },
      { panels: [{ content: "A" }, { content: "B", minSize: 30 }], key: "Enter", expected: "70%" },
    ] as const;
    for (const item of cases) {
      const { container } = render(<USplitter panels={[...item.panels]} />);
      act(() =>
        handleOf(container).dispatchEvent(
          new KeyboardEvent("keydown", { code: item.key, bubbles: true })
        )
      );
      expect(basisOf(container)).toContain(item.expected);
    }

    const { container } = render(
      <USplitter panels={[{ content: "A" }, { content: "B", minSize: 30 }]} />
    );
    press(container, "Enter");
    expect(basisOf(container)).toContain("70%");
    press(container, "Enter");
    expect(basisOf(container)).toContain("0%");
  });

  it("preserves the configured root style when pt adds its own style", () => {
    const { container } = render(
      <USplitter
        panels={two}
        style={{ height: 300 }}
        pt={{ root: { style: { border: "1px solid" } } }}
      />
    );
    const root = container.querySelector<HTMLElement>(".u-splitter")!;
    expect(root.style.height).toBe("300px");
    expect(root.style.border).toBe("1px solid");
  });

  it("ignores pointer movement when the splitter has no measurable size", () => {
    const { container } = render(<USplitter panels={two} stateKey="zero-size" />);
    act(() => {
      container.querySelector(".u-splitter-gutter")!.dispatchEvent(mouseEventAt("mousedown", 0));
      document.dispatchEvent(mouseEventAt("mousemove", 0));
      document.dispatchEvent(mouseEventAt("mouseup", 0));
    });
    expect(basisOf(container)).toContain("50%");
    expect(sessionStorage.getItem("zero-size")).toBe("[50,50]");
  });

  it("marks a panel whose nested splitter sits inside a wrapper element", () => {
    const { container } = render(
      <USplitter
        panels={[
          {
            content: (
              <div>
                <USplitter panels={two} />
              </div>
            ),
          },
          { content: "B" },
        ]}
      />
    );
    const panel = container.querySelector(".u-splitter-panel")!;
    expect(panel.classList.contains("u-splitter-panel-nested")).toBe(true);
  });

  it("renders on the server without React warnings", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    renderToString(<USplitter panels={two} />);
    const calls = error.mock.calls;
    error.mockRestore();
    expect(calls).toEqual([]);
  });

  it("marks a panel that directly holds a nested splitter", () => {
    const { container } = render(
      <USplitter panels={[{ content: <USplitter panels={two} /> }, { content: "B" }]} />
    );
    const panel = container.querySelector(".u-splitter-panel")!;
    expect(panel.classList.contains("u-splitter-panel-nested")).toBe(true);
  });

  it("forwards native attributes to the root and exposes it through the ref", () => {
    const ref = React.createRef<USplitterHandle>();
    const { container } = render(
      <USplitter ref={ref} panels={two} id="main" data-testid="s" style={{ height: 200 }} />
    );
    const root = container.querySelector<HTMLElement>(".u-splitter")!;
    expect(root.id).toBe("main");
    expect(root.getAttribute("data-testid")).toBe("s");
    expect(root.style.height).toBe("200px");
    expect(ref.current?.getElement()).toBe(root);
  });

  it("marks the root while a gutter is being dragged", () => {
    const { container } = render(<USplitter panels={two} />);
    const root = container.querySelector(".u-splitter")!;
    act(() => {
      container.querySelector(".u-splitter-gutter")!.dispatchEvent(mouseEventAt("mousedown", 200));
    });
    expect(root.getAttribute("data-resizing")).toBe("true");
    act(() => {
      document.dispatchEvent(mouseEventAt("mouseup", 200));
    });
    expect(root.hasAttribute("data-resizing")).toBe(false);
  });

  it.each(["session", "local"] as const)("saves and restores sizes in %s storage", (kind) => {
    const storage = kind === "local" ? localStorage : sessionStorage;
    const first = render(<USplitter panels={two} stateKey="k" stateStorage={kind} />);
    drag(first.container, 200, 240);
    expect(JSON.parse(storage.getItem("k")!)).toEqual([60, 40]);
    first.unmount();

    const second = render(<USplitter panels={two} stateKey="k" stateStorage={kind} />);
    expect(basisOf(second.container)).toContain("60%");
  });

  const sized = [
    { content: "A", size: 30 },
    { content: "B", size: 70 },
  ];

  it("applies changed configured sizes", () => {
    const { container, rerender } = render(<USplitter panels={two} />);
    rerender(<USplitter panels={sized} />);
    expect(basisOf(container)).toContain("30%");
  });

  it("keeps the saved sizes when the configured sizes change", () => {
    sessionStorage.setItem("k", "[80,20]");
    const { container, rerender } = render(<USplitter panels={two} stateKey="k" />);
    rerender(<USplitter panels={sized} stateKey="k" />);
    expect(basisOf(container)).toContain("80%");
  });

  it("keeps the restored sizes under StrictMode", () => {
    sessionStorage.setItem("k", "[70,30]");
    const { container } = render(
      <React.StrictMode>
        <USplitter panels={two} stateKey="k" />
      </React.StrictMode>
    );
    expect(basisOf(container)).toContain("70%");
  });

  it("restores the saved sizes when the panels arrive after mount", () => {
    sessionStorage.setItem("k", "[70,30]");
    const { container, rerender } = render(<USplitter panels={[]} stateKey="k" />);
    rerender(<USplitter panels={two} stateKey="k" />);
    expect(basisOf(container)).toContain("70%");
  });

  it("loads the saved sizes of a new stateKey and keeps the current ones without any", () => {
    sessionStorage.setItem("a", "[70,30]");
    sessionStorage.setItem("b", "[20,80]");
    const { container, rerender } = render(<USplitter panels={two} stateKey="a" />);
    rerender(<USplitter panels={two} stateKey="b" />);
    expect(basisOf(container)).toContain("20%");
    rerender(<USplitter panels={two} stateKey="empty" />);
    expect(basisOf(container)).toContain("20%");
  });

  it("ignores stored state that does not fit the panels", () => {
    sessionStorage.setItem("k", "[1,2,3]");
    const { container } = render(<USplitter panels={two} stateKey="k" />);
    expect(basisOf(container)).toContain("50%");
  });

  it("applies pt to every section", () => {
    const { container } = render(
      <USplitter
        panels={two}
        pt={{
          root: { "data-pt": "root" },
          panel: { "data-pt": "panel" },
          gutter: { "data-pt": "gutter" },
          gutterHandler: { "data-pt": "handler" },
        }}
      />
    );
    expect(container.querySelector(".u-splitter")!.getAttribute("data-pt")).toBe("root");
    expect(container.querySelector(".u-splitter-panel")!.getAttribute("data-pt")).toBe("panel");
    expect(container.querySelector(".u-splitter-gutter")!.getAttribute("data-pt")).toBe("gutter");
    expect(handleOf(container).getAttribute("data-pt")).toBe("handler");
  });

  it("keeps the panel size when pt adds a style", () => {
    const { container } = render(
      <USplitter panels={two} pt={{ panel: { style: { color: "red" } } }} />
    );
    const panel = container.querySelector<HTMLElement>(".u-splitter-panel")!;
    expect(panel.style.color).toBe("red");
    expect(basisOf(container)).toContain("50%");
  });

  it("renders without classes when unstyled", () => {
    const { container } = render(<USplitter panels={two} unstyled />);
    expect(container.querySelector('[class*="u-"]')).toBeNull();
    expect(container.querySelectorAll("[role=separator]")).toHaveLength(1);
  });
});
