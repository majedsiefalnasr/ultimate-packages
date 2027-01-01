/// <reference types="@testing-library/jest-dom" />
import * as React from "react";
import { createRef } from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, cleanup, act, fireEvent } from "@testing-library/react";
import { UScroller } from "./scroller";
import type { UScrollerHandle } from "./scroller";

describe("UScroller", () => {
  let resizeObserverCallback: ResizeObserverCallback | undefined;

  beforeEach(() => {
    resizeObserverCallback = undefined;
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(cb: ResizeObserverCallback) {
          resizeObserverCallback = cb;
        }
        observe(target: Element) {
          resizeObserverCallback?.(
            [{ target } as ResizeObserverEntry],
            this as unknown as ResizeObserver
          );
        }
        disconnect() {}
      }
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    cleanup();
  });

  function mockViewportHeight(element: HTMLElement, height: number): void {
    Object.defineProperty(element, "offsetHeight", { value: height, configurable: true });
  }

  it("clamps last (getLast) against the live items array length, per spec §9", () => {
    const { container } = render(
      <UScroller
        items={Array.from({ length: 5 }, (_, i) => i)}
        itemSize={20}
        numToleratedItems={50}
      />
    );
    expect(container.querySelector("[data-last]")?.getAttribute("data-last")).toBe("5");
  });

  it("returns 0 for last when items is empty", () => {
    const { container } = render(<UScroller items={[]} itemSize={20} />);
    expect(container.querySelector("[data-last]")?.getAttribute("data-last")).toBe("0");
  });

  it("measures the root viewport element's offsetHeight and computes numItemsInViewport from it, matching real PrimeReact's measured element/property", () => {
    const { container, rerender } = render(
      <UScroller items={Array.from({ length: 1000 }, (_, i) => i)} itemSize={20} resizeDelay={0} />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    rerender(
      <UScroller items={Array.from({ length: 1000 }, (_, i) => i)} itemSize={20} resizeDelay={0} />
    );
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("10");
  });

  it("renders only the windowed subset of items, not the full array, given a mocked 200px viewport", () => {
    const { container } = render(
      <UScroller items={Array.from({ length: 1000 }, (_, i) => i)} itemSize={20} resizeDelay={0} />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    const renderedItems = container.querySelectorAll("[data-u-scroller-item]");
    expect(renderedItems.length).toBe(20);
  });

  it("renders loader markup with .u-scroller-loader when showLoader and loading are true", () => {
    const { container } = render(<UScroller items={[]} itemSize={20} loading showLoader />);
    expect(container.querySelector(".u-scroller-loader")).not.toBeNull();
  });

  it("does not render loader markup when loading is true but showLoader is default false", () => {
    const { container } = render(<UScroller items={[]} itemSize={20} loading />);
    expect(container.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("does not render loader markup when loaderDisabled is true even if showLoader and loading are true", () => {
    const { container } = render(
      <UScroller items={[]} itemSize={20} loading showLoader loaderDisabled />
    );
    expect(container.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("does not render loader markup when loading is false or unset", () => {
    const { container } = render(<UScroller items={[]} itemSize={20} />);
    expect(container.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("disabled mode renders all items with zero virtualization", () => {
    const { container } = render(
      <UScroller items={Array.from({ length: 50 }, (_, i) => i)} itemSize={20} disabled />
    );
    expect(container.querySelectorAll("[data-u-scroller-item]").length).toBe(50);
  });

  it("exposes scrollTo/scrollToIndex via ref", () => {
    const ref = createRef<UScrollerHandle>();
    const { container } = render(
      <UScroller ref={ref} items={Array.from({ length: 100 }, (_, i) => i)} itemSize={20} />
    );
    const root = container.firstChild as HTMLElement;
    const scrollToSpy = vi.fn();
    root.scrollTo = scrollToSpy;
    ref.current?.scrollToIndex(10);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 200, behavior: "auto" });
  });

  it("sets aria-busy=true on the root while loading is true", () => {
    const { container } = render(<UScroller items={[]} itemSize={20} loading />);
    expect((container.firstChild as HTMLElement).getAttribute("aria-busy")).toBe("true");
  });

  it("does not set aria-busy when loading is false or unset", () => {
    const { container } = render(<UScroller items={[]} itemSize={20} />);
    expect((container.firstChild as HTMLElement).getAttribute("aria-busy")).toBeNull();
  });

  it("fires onLazyLoad with {first, last} after a scroll-triggered window change, when lazy is true, given a mocked 200px viewport", async () => {
    const onLazyLoad = vi.fn();
    const { container } = render(
      <UScroller
        items={Array.from({ length: 1000 }, (_, i) => i)}
        itemSize={20}
        lazy
        resizeDelay={0}
        onLazyLoad={onLazyLoad}
      />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    // See the deviation note on the earlier offsetHeight test: constructing a
    // *new* ResizeObserver(() => {}) here would clobber the module-scope
    // resizeObserverCallback the mock uses, discarding the component's real
    // captured callback (same bug class hit in Tasks 3, 7, and 8's briefs).
    // Re-invoke the already-captured callback directly instead, wrapped in
    // act() because it synchronously triggers a React state update
    // (setContentSizeState) outside of React's own event handling.
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    Object.defineProperty(root, "scrollTop", { value: 2000, writable: true, configurable: true });
    act(() => {
      root.dispatchEvent(new Event("scroll"));
    });
    await Promise.resolve();
    // first = floor(2000/20) = 100; numItemsInViewport=10, numToleratedItems=5,
    // calculateLast(100, 10, 5) = 100+10+3*5=125, clamped to items.length
    // (1000) -> 125.
    expect(onLazyLoad).toHaveBeenCalledWith({ first: 100, last: 125 });
  });

  it("does not fire onLazyLoad when lazy is false", async () => {
    const onLazyLoad = vi.fn();
    const { container } = render(
      <UScroller
        items={Array.from({ length: 1000 }, (_, i) => i)}
        itemSize={20}
        onLazyLoad={onLazyLoad}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "scrollTop", { value: 2000, writable: true, configurable: true });
    act(() => {
      root.dispatchEvent(new Event("scroll"));
    });
    await Promise.resolve();
    expect(onLazyLoad).not.toHaveBeenCalled();
  });

  it("advances first (data-first) on a plain scroll event when lazy is not set, given a mocked 200px viewport", () => {
    const { container } = render(
      <UScroller items={Array.from({ length: 1000 }, (_, i) => i)} itemSize={20} />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    const initialFirst = root.getAttribute("data-first");
    Object.defineProperty(root, "scrollTop", { value: 2000, writable: true, configurable: true });
    act(() => {
      root.dispatchEvent(new Event("scroll"));
    });
    // scrollTop=2000, itemSize=20 -> first = floor(2000/20) = 100
    expect(root.getAttribute("data-first")).toBe("100");
    expect(root.getAttribute("data-first")).not.toBe(initialFirst);
  });

  it("is exported from its own subpath index", async () => {
    const { UScroller: SubpathExport } = await import("./index");
    expect(SubpathExport).toBe(UScroller);
  });
});

describe("UScroller content template (Task 3)", () => {
  // Deviation from the brief: this describe block is a sibling of the main
  // "UScroller" describe above, not nested inside it, so it does not
  // inherit that block's beforeEach/afterEach ResizeObserver stub — every
  // UScroller render mounts the offsetHeight-measuring ResizeObserver
  // effect (scroller.tsx), which throws ReferenceError without a stub.
  // Mirroring the same stub setup here (rather than restructuring the
  // existing describe nesting, which the task's additive-only constraint
  // rules out) is the minimal fix. Also mirrors the main block's
  // mockViewportHeight helper: jsdom's default offsetHeight is 0, which
  // (via calculateNumItemsInViewport) makes the non-disabled windowed
  // visibleItems empty — the brief's literal tests assume a real, non-zero
  // viewport the way the main describe block's own windowing tests do.
  let resizeObserverCallback: ResizeObserverCallback | undefined;

  beforeEach(() => {
    resizeObserverCallback = undefined;
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(cb: ResizeObserverCallback) {
          resizeObserverCallback = cb;
        }
        observe(target: Element) {
          resizeObserverCallback?.(
            [{ target } as ResizeObserverEntry],
            this as unknown as ResizeObserver
          );
        }
        disconnect() {}
      }
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    cleanup();
  });

  function mockViewportHeight(element: HTMLElement, height: number): void {
    Object.defineProperty(element, "offsetHeight", { value: height, configurable: true });
  }

  it("renders the consumer-supplied contentTemplate instead of the built-in item divs when provided", () => {
    const items = Array.from({ length: 50 }, (_, i) => `Row ${i}`);
    const { container } = render(
      <UScroller
        items={items}
        itemSize={30}
        resizeDelay={0}
        contentTemplate={({ items: visible }) => (
          <table data-test-content-template>
            <tbody>
              {visible.map((entry) => (
                <tr key={entry.index} data-index={entry.index}>
                  <td>{String(entry.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    expect(container.querySelector("[data-test-content-template]")).not.toBeNull();
    expect(container.querySelectorAll("[data-u-scroller-item]").length).toBe(0);
    expect(container.querySelectorAll("tr[data-index]").length).toBeGreaterThan(0);
  });

  it("renders the actual nested table > tbody > tr > td DOM structure, not just element presence (direct-child scoping, not flat selector counts)", () => {
    const items = Array.from({ length: 50 }, (_, i) => `Row ${i}`);
    const { container } = render(
      <UScroller
        items={items}
        itemSize={30}
        resizeDelay={0}
        contentTemplate={({ items: visible }) => (
          <table data-test-content-template>
            <tbody>
              {visible.map((entry) => (
                <tr key={entry.index} data-index={entry.index}>
                  <td>{String(entry.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });

    const table = container.querySelector("table[data-test-content-template]") as HTMLTableElement;
    expect(table).not.toBeNull();
    const tbody = table.querySelector("tbody");
    expect(tbody).not.toBeNull();
    expect(tbody?.parentElement).toBe(table);

    const rows = tbody!.querySelectorAll(":scope > tr");
    expect(rows.length).toBe(15);
    expect(rows.length).toBeLessThan(50);
    rows.forEach((row) => {
      expect(row.querySelector(":scope > td")).not.toBeNull();
    });
  });

  it("still renders the built-in item divs when no contentTemplate is supplied (existing behavior unchanged)", () => {
    const { container } = render(
      <UScroller items={["a", "b", "c"]} itemSize={30} resizeDelay={0} />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    expect(container.querySelectorAll("[data-u-scroller-item]").length).toBeGreaterThan(0);
  });

  it("exposes a real getItemOptions(index) returning {index, count, first, last, even, odd} — matching real PrimeReact's getOptions() shape", () => {
    const items = ["a", "b", "c"];
    const { container } = render(
      <UScroller
        items={items}
        itemSize={30}
        resizeDelay={0}
        contentTemplate={({ items: visible, getItemOptions }) => (
          <table data-test-content-template>
            <tbody>
              {visible.map((entry) => (
                <tr
                  key={entry.index}
                  data-index={entry.index}
                  data-first={String(getItemOptions(entry.index).first)}
                >
                  <td>{String(entry.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      />
    );
    const root = container.firstChild as HTMLElement;
    mockViewportHeight(root, 200);
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    expect(container.querySelector("tr[data-index='0']")?.getAttribute("data-first")).toBe("true");
  });

  it("passes the full unwindowed item list when disabled=true, matching UScroller's existing shipped disabled behavior", () => {
    const items = Array.from({ length: 50 }, (_, i) => `Row ${i}`);
    const { container } = render(
      <UScroller
        items={items}
        itemSize={30}
        disabled
        contentTemplate={({ items: visible }) => (
          <table data-test-content-template>
            <tbody>
              {visible.map((entry) => (
                <tr key={entry.index} data-index={entry.index}>
                  <td>{String(entry.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      />
    );
    expect(container.querySelectorAll("tr[data-index]").length).toBe(50);
  });

  it("renders the loader and hides content while showLoader and loading are true", () => {
    const { container } = render(
      <UScroller
        items={["a", "b"]}
        itemSize={30}
        loading
        showLoader
        contentTemplate={() => <table data-test-content-template />}
      />
    );
    expect(container.querySelector(".u-scroller-loader")).not.toBeNull();
    expect(container.querySelector("[data-test-content-template]")).toBeNull();
  });
});

describe("UScroller Phase 4 gap features", () => {
  let resizeObserverCallback: ResizeObserverCallback | undefined;

  beforeEach(() => {
    resizeObserverCallback = undefined;
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(cb: ResizeObserverCallback) {
          resizeObserverCallback = cb;
        }
        observe(target: Element) {
          resizeObserverCallback?.(
            [{ target } as ResizeObserverEntry],
            this as unknown as ResizeObserver
          );
        }
        disconnect() {}
      }
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    cleanup();
  });

  it("supports horizontal and both orientations with spacer and translate3d", () => {
    const { container: hContainer } = render(
      <UScroller
        items={["A", "B", "C", "D"]}
        itemSize={50}
        orientation="horizontal"
        scrollWidth="120px"
        resizeDelay={0}
      />
    );
    const hRoot = hContainer.firstChild as HTMLElement;
    expect(hRoot.classList.contains("u-scroller-horizontal")).toBe(true);
    expect(hRoot.style.width).toBe("120px");
    expect((hContainer.querySelector(".u-scroller-spacer") as HTMLElement).style.width).toBe(
      "200px"
    );

    const { container: bContainer } = render(
      <UScroller
        items={[
          ["r0c0", "r0c1", "r0c2"],
          ["r1c0", "r1c1", "r1c2"],
        ]}
        itemSize={[30, 60]}
        orientation="both"
        scrollHeight="60px"
        scrollWidth="120px"
        resizeDelay={0}
      />
    );
    const bRoot = bContainer.firstChild as HTMLElement;
    expect(bRoot.classList.contains("u-scroller-both")).toBe(true);
    expect(bRoot.style.height).toBe("60px");
    expect(bRoot.style.width).toBe("120px");
    const bSpacer = bContainer.querySelector(".u-scroller-spacer") as HTMLElement;
    expect(bSpacer.style.height).toBe("60px");
    expect(bSpacer.style.width).toBe("180px");
  });

  it("batches lazy range emission by step when step > 0", async () => {
    const onLazyLoad = vi.fn();
    const { container } = render(
      <UScroller
        items={Array.from({ length: 100 }, (_, i) => i)}
        itemSize={20}
        lazy
        step={20}
        resizeDelay={0}
        onLazyLoad={onLazyLoad}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    await Promise.resolve();
    onLazyLoad.mockClear();
    Object.defineProperty(root, "scrollTop", { value: 500, writable: true, configurable: true });
    act(() => {
      root.dispatchEvent(new Event("scroll"));
    });
    await Promise.resolve();
    expect(onLazyLoad).toHaveBeenCalledWith({ first: 20, last: 40 });
  });

  it("renders custom loaderTemplate and loadingIconTemplate", () => {
    const { container } = render(
      <UScroller
        items={Array.from({ length: 20 }, (_, i) => i)}
        itemSize={20}
        loading
        showLoader
        resizeDelay={0}
        loaderTemplate={(options) => (
          <div className="custom-loader-row" data-index={options.index}>
            Loading row
          </div>
        )}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 60, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    expect(container.querySelectorAll(".custom-loader-row").length).toBe(3);
    expect(
      container.querySelector(".u-scroller-loader")?.classList.contains("u-scroller-loader-mask")
    ).toBe(false);

    const { container: iconContainer } = render(
      <UScroller
        items={[]}
        itemSize={20}
        loading
        showLoader
        loadingIconTemplate={() => <span className="custom-loading-icon">...</span>}
      />
    );
    expect(iconContainer.querySelector(".custom-loading-icon")).not.toBeNull();
  });

  it("supports scrollInView to-start and to-end and getRenderedRange", () => {
    const ref = createRef<UScrollerHandle>();
    const { container } = render(
      <UScroller
        ref={ref}
        items={Array.from({ length: 100 }, (_, i) => i)}
        itemSize={20}
        resizeDelay={0}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    const scrollToSpy = vi.fn();
    root.scrollTo = scrollToSpy;
    Object.defineProperty(root, "scrollTop", { value: 100, writable: true, configurable: true });

    ref.current?.scrollInView(2, "to-start");
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 40, behavior: "auto" });

    scrollToSpy.mockClear();
    ref.current?.scrollInView(12, "to-end");
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 160, behavior: "auto" });

    expect(ref.current?.getRenderedRange()).toEqual({
      first: 0,
      last: 11,
      viewport: { first: 5, last: 10 },
    });
  });

  it("emits onScroll and onScrollIndexChange and supports debounced delay", () => {
    vi.useFakeTimers();
    const onScrollSpy = vi.fn();
    const onIndexChangeSpy = vi.fn();
    const { container } = render(
      <UScroller
        items={Array.from({ length: 100 }, (_, i) => i)}
        itemSize={20}
        delay={50}
        resizeDelay={0}
        onScroll={onScrollSpy}
        onScrollIndexChange={onIndexChangeSpy}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    act(() => {
      root.dispatchEvent(new Event("scroll"));
    });
    expect(onScrollSpy).toHaveBeenCalledTimes(1);
    expect(onIndexChangeSpy).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(onIndexChangeSpy).toHaveBeenCalledWith({ first: 10, last: 24 });
  });

  it("supports appendOnly, inline, showSpacer=false, trackBy, id/className/style/rest, pt/ptOptions, and unstyled", () => {
    const { container, rerender } = render(
      <UScroller
        id="my-scroller"
        className="custom-scroller"
        style={{ border: "1px solid red" }}
        data-custom="abc"
        items={[
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
        ]}
        itemSize={20}
        inline
        showSpacer={false}
        appendOnly
        trackBy={(_, item) => (item as { id: string }).id}
        pt={{ root: { "data-pt-root": "yes" } }}
        ptOptions={{ mergeProps: true }}
      />
    );
    const root = container.querySelector("#my-scroller") as HTMLElement;
    expect(root).not.toBeNull();
    expect(root.classList.contains("custom-scroller")).toBe(true);
    expect(root.classList.contains("u-scroller-inline")).toBe(true);
    expect(root.style.border).toBe("1px solid red");
    expect(root.getAttribute("data-custom")).toBe("abc");
    expect(root.getAttribute("data-pt-root")).toBe("yes");
    expect(root.getAttribute("tabindex")).toBe("0");
    expect(container.querySelector(".u-scroller-spacer")).toBeNull();

    rerender(<UScroller id="my-scroller" items={[]} itemSize={20} unstyled />);
    expect(root.classList.contains("u-scroller")).toBe(false);
  });

  it("measures before the first lazy range and clears the debounce loader", async () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    const onLazyLoad = vi.fn();
    const { container } = render(
      <UScroller
        items={["A", "B"]}
        columns={Array.from({ length: 100 }, (_, i) => i)}
        itemSize={10}
        orientation="horizontal"
        lazy
        delay={50}
        showLoader
        onLazyLoad={onLazyLoad}
      />
    );
    await act(async () => {});
    expect(onLazyLoad.mock.calls[0]![0].last).toBeGreaterThan(0);

    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "scrollLeft", { value: 200, configurable: true });
    await act(async () => {
      fireEvent.scroll(root);
    });
    expect(container.querySelector(".u-scroller-loader")).not.toBeNull();
    await act(async () => {
      vi.advanceTimersByTime(50);
    });
    expect(container.querySelector(".u-scroller-loader")).toBeNull();
    expect(onLazyLoad.mock.calls.at(-1)![0].first).toBe(20);
  });

  it("clears the debounce loader when loading is explicitly false with lazy", async () => {
    vi.useFakeTimers();
    const { container } = render(
      <UScroller
        items={Array.from({ length: 100 }, (_, i) => i)}
        itemSize={20}
        lazy
        loading={false}
        showLoader
        delay={50}
        resizeDelay={0}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    await act(async () => {
      fireEvent.scroll(root);
    });
    expect(container.querySelector(".u-scroller-loader")).not.toBeNull();

    await act(async () => {
      vi.advanceTimersByTime(50);
    });
    expect(container.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("debounces ResizeObserver updates when resizeDelay > 0", () => {
    vi.useFakeTimers();
    const { container } = render(
      <UScroller items={Array.from({ length: 100 }, (_, i) => i)} itemSize={20} resizeDelay={40} />
    );
    const root = container.firstChild as HTMLElement;
    let height = 100;
    Object.defineProperty(root, "offsetHeight", { get: () => height, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
      vi.advanceTimersByTime(40);
    });
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("5");

    height = 200;
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("5");

    act(() => {
      vi.advanceTimersByTime(40);
    });
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("10");
  });

  it("keeps items anchored from index 0 in appendOnly mode and invokes trackBy", () => {
    const ref = createRef<UScrollerHandle>();
    const trackBy = vi.fn((_: number, item: unknown) => (item as { id: string }).id);
    const { container } = render(
      <UScroller
        ref={ref}
        items={Array.from({ length: 50 }, (_, i) => ({ id: `row-${i}`, label: `Item ${i}` }))}
        itemSize={20}
        appendOnly
        trackBy={trackBy}
        resizeDelay={0}
      />
    );
    const root = container.firstChild as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    act(() => {
      resizeObserverCallback?.(
        [{ target: root } as unknown as ResizeObserverEntry],
        {} as unknown as ResizeObserver
      );
    });
    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    act(() => {
      fireEvent.scroll(root);
    });

    const content = container.querySelector(".u-scroller-content") as HTMLElement;
    const renderedItems = container.querySelectorAll("[data-u-scroller-item]");
    expect(content.style.transform).toBe("translate3d(0px, 0px, 0px)");
    expect(renderedItems.length).toBe(ref.current?.getRenderedRange().last);
    expect(trackBy).toHaveBeenCalled();
  });
});
