import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { h } from "vue";
import UScroller from "./Scroller.vue";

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
});

function mockViewportHeight(element: HTMLElement, height: number): void {
  Object.defineProperty(element, "offsetHeight", { value: height, configurable: true });
}

describe("UScroller", () => {
  it("clamps last (getLast) against the live items array length, per spec §9", () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 5 }, (_, i) => i), itemSize: 20, numToleratedItems: 50 },
    });
    expect(wrapper.attributes("data-last")).toBe("5");
  });

  it("returns 0 for last when items is empty", () => {
    const wrapper = mount(UScroller, { props: { items: [], itemSize: 20 } });
    expect(wrapper.attributes("data-last")).toBe("0");
  });

  it("initializes internal first/last/numItemsInViewport as reactive data, not props", () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 100 }, (_, i) => i), itemSize: 20 },
    });
    expect(typeof (wrapper.vm as unknown as { first: number }).first).toBe("number");
    // Confirms these are NOT props: the component definition below has no
    // `first`/`last`/`numItemsInViewport` entries in its `props` object.
    expect(
      (wrapper.vm.$options as { props?: Record<string, unknown> }).props?.first
    ).toBeUndefined();
  });

  it("measures the root viewport element's offsetHeight and computes numItemsInViewport from it, matching real PrimeVue's measured element/property", async () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 1000 }, (_, i) => i), itemSize: 20, resizeDelay: 0 },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 200);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-num-items-in-viewport")).toBe("10");
  });

  it("renders only the windowed subset of items, not the full array, given a mocked 200px viewport", async () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 1000 }, (_, i) => i), itemSize: 20, resizeDelay: 0 },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 200);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    const renderedItems = wrapper.findAll("[data-u-scroller-item]");
    expect(renderedItems.length).toBe(20);
  });

  it("scrollTo calls the native Element.scrollTo with the given options", () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 100 }, (_, i) => i), itemSize: 20 },
    });
    const scrollToSpy = vi.fn();
    wrapper.element.scrollTo = scrollToSpy;
    (wrapper.vm as unknown as { scrollTo: (o: ScrollToOptions) => void }).scrollTo({ top: 100 });
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 100 });
  });

  it("scrollToIndex computes the target position from index * itemSize", () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 100 }, (_, i) => i), itemSize: 20 },
    });
    const scrollToSpy = vi.fn();
    wrapper.element.scrollTo = scrollToSpy;
    (wrapper.vm as unknown as { scrollToIndex: (i: number) => void }).scrollToIndex(10);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 200, behavior: "auto" });
  });

  it("disabled mode renders all items with zero virtualization", () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 50 }, (_, i) => i), itemSize: 20, disabled: true },
    });
    expect(wrapper.findAll("[data-u-scroller-item]").length).toBe(50);
  });

  it("renders loader markup with .u-scroller-loader when showLoader and loading are true", () => {
    const wrapper = mount(UScroller, {
      props: { items: [], itemSize: 20, loading: true, showLoader: true },
    });
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(true);
  });

  it("does not render loader markup when loading is true but showLoader is default false", () => {
    const wrapper = mount(UScroller, { props: { items: [], itemSize: 20, loading: true } });
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(false);
  });

  it("does not render loader markup when loaderDisabled is true even if showLoader and loading are true", () => {
    const wrapper = mount(UScroller, {
      props: { items: [], itemSize: 20, loading: true, showLoader: true, loaderDisabled: true },
    });
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(false);
  });

  it("does not render loader markup when loading is false or unset", () => {
    const wrapper = mount(UScroller, { props: { items: [], itemSize: 20 } });
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(false);
  });

  it("emits lazy-load with {first, last} after a scroll-triggered window change, when lazy is true, given a mocked 200px viewport", async () => {
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 1000 }, (_, i) => i),
        itemSize: 20,
        lazy: true,
        resizeDelay: 0,
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 200);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    Object.defineProperty(wrapper.element, "scrollTop", {
      value: 2000,
      writable: true,
      configurable: true,
    });
    await wrapper.trigger("scroll");
    await Promise.resolve();
    const events = wrapper.emitted("lazy-load");
    expect(events).toBeTruthy();
    expect(events!.map((e) => e[0])).toContainEqual({ first: 100, last: 125 });
  });

  it("does not emit lazy-load when lazy is false", async () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 1000 }, (_, i) => i), itemSize: 20 },
    });
    Object.defineProperty(wrapper.element, "scrollTop", {
      value: 2000,
      writable: true,
      configurable: true,
    });
    await wrapper.trigger("scroll");
    await Promise.resolve();
    expect(wrapper.emitted("lazy-load")).toBeFalsy();
  });

  it("sets aria-busy=true on the root while loading is true", () => {
    const wrapper = mount(UScroller, { props: { items: [], itemSize: 20, loading: true } });
    expect(wrapper.attributes("aria-busy")).toBe("true");
  });

  it("does not set aria-busy when loading is false or unset", () => {
    const wrapper = mount(UScroller, { props: { items: [], itemSize: 20 } });
    expect(wrapper.attributes("aria-busy")).toBeUndefined();
  });

  it("is exported from its own subpath index", async () => {
    // The brief's own example test destructures a `default` export from
    // "./index", but this package's own established sibling pattern (see
    // button/checkbox/dialog/menu's index.ts + spec.ts files) — and the
    // brief's own Step 3 implementation code
    // (`export { default as UScroller } from "./Scroller.vue"`) — both use
    // a *named* export (`UScroller`), not a `default` re-export. Matching
    // the real, consistent convention here rather than the brief's buggy
    // test line.
    const { UScroller: SubpathExport } = await import("./index");
    expect(SubpathExport).toBe(UScroller);
  });
});

describe("UScroller content template (Task 5)", () => {
  it("renders the consumer-supplied #content slot instead of the built-in item divs when provided", async () => {
    const wrapper = mount(UScroller, {
      // Uses mockViewportHeight + a resizeObserverCallback re-invocation
      // (the same pattern as the sibling "renders only the windowed
      // subset" test above) to exercise the real windowed `visibleItems`
      // branch, rather than disabled:true's unwindowed full-list branch.
      // This test is about slot composition receiving the real windowed
      // data, which is the entire point of Task 5's eventual consumer
      // (UTable's Task 21b needs the windowed path, not the disabled one).
      props: {
        items: Array.from({ length: 50 }, (_, i) => `Row ${i}`),
        itemSize: 30,
        resizeDelay: 0,
      },
      slots: {
        content: (slotProps: { items: { index: number; value: unknown }[] }) =>
          h("table", { "data-test-content-template": true }, [
            h(
              "tbody",
              {},
              slotProps.items.map((entry) =>
                h("tr", { key: entry.index, "data-index": entry.index }, [
                  h("td", {}, String(entry.value)),
                ])
              )
            ),
          ]),
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 300);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    expect(wrapper.find("[data-test-content-template]").exists()).toBe(true);
    expect(wrapper.findAll("[data-u-scroller-item]").length).toBe(0);
    const renderedRows = wrapper.findAll("tr[data-index]");
    expect(renderedRows.length).toBe(20);
    expect(renderedRows.length).toBeLessThan(50);
  });

  it("renders the actual nested table > tbody > tr > td DOM structure, not just element presence (direct-child scoping, not flat selector counts)", async () => {
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 50 }, (_, i) => `Row ${i}`),
        itemSize: 30,
        resizeDelay: 0,
      },
      slots: {
        content: (slotProps: { items: { index: number; value: unknown }[] }) =>
          h("table", { "data-test-content-template": true }, [
            h(
              "tbody",
              {},
              slotProps.items.map((entry) =>
                h("tr", { key: entry.index, "data-index": entry.index }, [
                  h("td", {}, String(entry.value)),
                ])
              )
            ),
          ]),
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 300);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();

    const table = wrapper.element.querySelector(
      "table[data-test-content-template]"
    ) as HTMLTableElement;
    expect(table).not.toBeNull();
    const tbody = table.querySelector("tbody");
    expect(tbody).not.toBeNull();
    expect(tbody?.parentElement).toBe(table);

    const rows = tbody!.querySelectorAll(":scope > tr");
    expect(rows.length).toBe(20);
    expect(rows.length).toBeLessThan(50);
    rows.forEach((row) => {
      expect(row.querySelector(":scope > td")).not.toBeNull();
    });
  });

  it("still renders the built-in item divs when no #content slot is supplied (existing behavior unchanged)", async () => {
    const wrapper = mount(UScroller, {
      props: { items: ["a", "b", "c"], itemSize: 30, resizeDelay: 0 },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 90);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll("[data-u-scroller-item]").length).toBeGreaterThan(0);
  });

  it("exposes a real getItemOptions(index) returning {index, count, first, last, even, odd} — matching real PrimeVue's getOptions() shape", async () => {
    const wrapper = mount(UScroller, {
      props: { items: ["a", "b", "c"], itemSize: 30, resizeDelay: 0 },
      slots: {
        content: (slotProps: {
          items: { index: number; value: unknown }[];
          getItemOptions: (index: number) => { first: boolean };
        }) =>
          h("table", { "data-test-content-template": true }, [
            h(
              "tbody",
              {},
              slotProps.items.map((entry) =>
                h(
                  "tr",
                  {
                    key: entry.index,
                    "data-index": entry.index,
                    "data-first": String(slotProps.getItemOptions(entry.index).first),
                  },
                  [h("td", {}, String(entry.value))]
                )
              )
            ),
          ]),
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 90);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    expect(wrapper.find("tr[data-index='0']").attributes("data-first")).toBe("true");
  });

  it("passes the full unwindowed item list when disabled=true, matching UScroller's existing shipped disabled behavior", () => {
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 50 }, (_, i) => `Row ${i}`),
        itemSize: 30,
        disabled: true,
      },
      slots: {
        content: (slotProps: { items: { index: number; value: unknown }[] }) =>
          h("table", { "data-test-content-template": true }, [
            h(
              "tbody",
              {},
              slotProps.items.map((entry) =>
                h("tr", { key: entry.index, "data-index": entry.index }, [
                  h("td", {}, String(entry.value)),
                ])
              )
            ),
          ]),
      },
    });
    expect(wrapper.findAll("tr[data-index]").length).toBe(50);
  });

  it("renders the loader and hides content while showLoader and loading are true", () => {
    const wrapper = mount(UScroller, {
      props: { items: ["a", "b"], itemSize: 30, loading: true, showLoader: true },
      slots: { content: () => h("table", { "data-test-content-template": true }) },
    });
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(true);
    expect(wrapper.find("[data-test-content-template]").exists()).toBe(false);
  });
});

describe("UScroller Phase 4 gap features", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("supports horizontal and both orientations with spacer and translate3d", () => {
    const hWrapper = mount(UScroller, {
      props: {
        items: ["A", "B", "C", "D"],
        itemSize: 50,
        orientation: "horizontal",
        scrollWidth: "120px",
        resizeDelay: 0,
      },
    });
    expect(hWrapper.classes()).toContain("u-scroller-horizontal");
    expect((hWrapper.element as HTMLElement).style.width).toBe("120px");
    expect((hWrapper.find(".u-scroller-spacer").element as HTMLElement).style.width).toBe("200px");

    const bWrapper = mount(UScroller, {
      props: {
        items: [
          ["r0c0", "r0c1", "r0c2"],
          ["r1c0", "r1c1", "r1c2"],
        ],
        itemSize: [30, 60],
        orientation: "both",
        scrollHeight: "60px",
        scrollWidth: "120px",
        resizeDelay: 0,
      },
    });
    expect(bWrapper.classes()).toContain("u-scroller-both");
    expect((bWrapper.element as HTMLElement).style.height).toBe("60px");
    expect((bWrapper.element as HTMLElement).style.width).toBe("120px");
    const bSpacer = bWrapper.find(".u-scroller-spacer").element as HTMLElement;
    expect(bSpacer.style.height).toBe("60px");
    expect(bSpacer.style.width).toBe("180px");
  });

  it("batches lazy range emission by step when step > 0", async () => {
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 100 }, (_, i) => i),
        itemSize: 20,
        lazy: true,
        step: 20,
        resizeDelay: 0,
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 100);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    await Promise.resolve();
    const initialCount = wrapper.emitted("lazy-load")?.length ?? 0;

    Object.defineProperty(wrapper.element, "scrollTop", {
      value: 500,
      writable: true,
      configurable: true,
    });
    await wrapper.trigger("scroll");
    await Promise.resolve();
    const emitted = wrapper.emitted("lazy-load") ?? [];
    expect(emitted.length).toBeGreaterThan(initialCount);
    expect(emitted[emitted.length - 1][0]).toEqual({ first: 20, last: 40 });
  });

  it("renders custom #loader and #loadingicon slots", async () => {
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 20 }, (_, i) => i),
        itemSize: 20,
        loading: true,
        showLoader: true,
        resizeDelay: 0,
      },
      slots: {
        loader: (slotProps: { options: { index: number } }) =>
          h("div", { class: "custom-loader-row", "data-index": slotProps.options.index }, "Load"),
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 60);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll(".custom-loader-row").length).toBe(3);
    expect(wrapper.find(".u-scroller-loader").classes()).not.toContain("u-scroller-loader-mask");

    const iconWrapper = mount(UScroller, {
      props: { items: [], itemSize: 20, loading: true, showLoader: true },
      slots: {
        loadingicon: () => h("span", { class: "custom-loading-icon" }, "..."),
      },
    });
    expect(iconWrapper.find(".custom-loading-icon").exists()).toBe(true);
  });

  it("supports scrollInView to-start and to-end and getRenderedRange", async () => {
    const wrapper = mount(UScroller, {
      props: { items: Array.from({ length: 100 }, (_, i) => i), itemSize: 20, resizeDelay: 0 },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 100);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();

    const scrollToSpy = vi.fn();
    wrapper.element.scrollTo = scrollToSpy;
    Object.defineProperty(wrapper.element, "scrollTop", {
      value: 100,
      writable: true,
      configurable: true,
    });

    const vm = wrapper.vm as unknown as {
      scrollInView: (i: number, to?: "to-start" | "to-end", b?: ScrollBehavior) => void;
      getRenderedRange: () => unknown;
    };
    vm.scrollInView(2, "to-start");
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 40, behavior: "auto" });

    scrollToSpy.mockClear();
    vm.scrollInView(12, "to-end");
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 160, behavior: "auto" });

    expect(vm.getRenderedRange()).toEqual({
      first: 0,
      last: 11,
      viewport: { first: 5, last: 10 },
    });
  });

  it("emits scroll and scroll-index-change and supports debounced delay", async () => {
    vi.useFakeTimers();
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 100 }, (_, i) => i),
        itemSize: 20,
        delay: 50,
        resizeDelay: 0,
      },
    });
    mockViewportHeight(wrapper.element as HTMLElement, 100);
    resizeObserverCallback?.(
      [{ target: wrapper.element } as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();

    Object.defineProperty(wrapper.element, "scrollTop", {
      value: 200,
      writable: true,
      configurable: true,
    });
    await wrapper.trigger("scroll");
    expect(wrapper.emitted("scroll")?.length).toBe(1);
    expect(wrapper.emitted("scroll-index-change")).toBeFalsy();

    vi.advanceTimersByTime(50);
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("scroll-index-change")?.[0][0]).toEqual({ first: 10, last: 24 });
  });

  it("supports appendOnly, inline, showSpacer=false, trackBy, pt/ptOptions, unstyled, and dt", async () => {
    const wrapper = mount(UScroller, {
      props: {
        items: [
          { id: "a", label: "Alpha" },
          { id: "b", label: "Beta" },
        ],
        itemSize: 20,
        inline: true,
        showSpacer: false,
        appendOnly: true,
        trackBy: (_: number, item: unknown) => (item as { id: string }).id,
        pt: { root: { "data-pt-root": "yes" } },
        ptOptions: { mergeProps: true },
        dt: { loader: { mask: { background: "rgb(1, 2, 3)" } } },
      },
      attrs: { id: "my-scroller", class: "custom-scroller" },
    });
    expect(wrapper.attributes("id")).toBe("my-scroller");
    expect(wrapper.classes()).toContain("custom-scroller");
    expect(wrapper.classes()).toContain("u-scroller-inline");
    expect(wrapper.attributes("data-pt-root")).toBe("yes");
    expect(wrapper.attributes("tabindex")).toBe("0");
    expect(wrapper.find(".u-scroller-spacer").exists()).toBe(false);

    await wrapper.setProps({ unstyled: true });
    expect(wrapper.classes()).not.toContain("u-scroller");
  });

  it("requests horizontal lazy ranges past items.length and clears the debounce loader", async () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    const wrapper = mount(UScroller, {
      props: {
        items: ["A", "B"],
        columns: Array.from({ length: 100 }, (_, i) => i),
        itemSize: 10,
        orientation: "horizontal",
        lazy: true,
        delay: 50,
        showLoader: true,
      },
    });
    const root = wrapper.element as HTMLElement;
    Object.defineProperty(root, "scrollLeft", { value: 200, configurable: true });
    await wrapper.trigger("scroll");
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(true);
    vi.advanceTimersByTime(50);
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(false);
    expect((wrapper.emitted("lazy-load")!.at(-1)![0] as { first: number }).first).toBe(20);
  });

  it("clears the debounce loader when loading is explicitly false with lazy", async () => {
    vi.useFakeTimers();
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 100 }, (_, i) => i),
        itemSize: 20,
        lazy: true,
        loading: false,
        showLoader: true,
        delay: 50,
        resizeDelay: 0,
      },
    });
    const root = wrapper.element as HTMLElement;
    mockViewportHeight(root, 100);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();

    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    await wrapper.trigger("scroll");
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(true);

    vi.advanceTimersByTime(50);
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-scroller-loader").exists()).toBe(false);
  });

  it("debounces ResizeObserver updates when resizeDelay > 0", async () => {
    vi.useFakeTimers();
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 100 }, (_, i) => i),
        itemSize: 20,
        resizeDelay: 40,
      },
    });
    const root = wrapper.element as HTMLElement;
    let height = 100;
    Object.defineProperty(root, "offsetHeight", { get: () => height, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    vi.advanceTimersByTime(40);
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-num-items-in-viewport")).toBe("5");

    height = 200;
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-num-items-in-viewport")).toBe("5");

    vi.advanceTimersByTime(40);
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-num-items-in-viewport")).toBe("10");
  });

  it("keeps items anchored from index 0 in appendOnly mode and invokes trackBy", async () => {
    const trackBy = vi.fn((_: number, item: unknown) => (item as { id: string }).id);
    const wrapper = mount(UScroller, {
      props: {
        items: Array.from({ length: 50 }, (_, i) => ({ id: `row-${i}`, label: `Item ${i}` })),
        itemSize: 20,
        appendOnly: true,
        trackBy,
        resizeDelay: 0,
      },
    });
    const root = wrapper.element as HTMLElement;
    mockViewportHeight(root, 100);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    await wrapper.vm.$nextTick();

    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    await wrapper.trigger("scroll");
    await wrapper.vm.$nextTick();

    const content = wrapper.find(".u-scroller-content").element as HTMLElement;
    const renderedItems = wrapper.findAll("[data-u-scroller-item]");
    expect(content.style.transform).toBe("translate3d(0px, 0px, 0px)");
    const vm = wrapper.vm as unknown as { getRenderedRange: () => { last: number } };
    expect(renderedItems.length).toBe(vm.getRenderedRange().last);
    expect(trackBy).toHaveBeenCalled();
  });
});
