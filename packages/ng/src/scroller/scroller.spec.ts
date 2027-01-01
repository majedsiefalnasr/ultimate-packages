import { Component, PLATFORM_ID, ViewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { applyUltimateTheme } from "@ultimate/themes";
import { calculateNumItemsInViewport } from "@ultimate/uix-data";
import { UScroller } from "./scroller";
import { UScroller as RootExport } from "../index";

describe("UScroller", () => {
  beforeAll(() => {
    applyUltimateTheme();
  });

  // Shared by every test below that needs a non-zero measured viewport
  // (Task 3's own tests, and Task 4/5's scrollTo/lazy-load tests).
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
          // Synchronously invoke once, matching a real ResizeObserver's
          // initial-observation callback, so tests don't need to await a
          // real resize event loop.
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

  it("computes numItemsInViewport via uix-data's calculateNumItemsInViewport, wired to the real shared function", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.detectChanges();
    // contentSize is a fixed 0 until Task 3's real DOM measurement lands, so
    // calculateNumItemsInViewport(0, 20) is a real, computable, deterministic
    // result — asserting the actual expected number, not merely that the
    // component's calculateNumItemsInViewport import was called at all, is
    // what proves genuine wiring to the shared uix-data function rather than
    // a hardcoded stand-in value.
    const rootDiv = fixture.nativeElement.querySelector(".u-scroller");
    expect(rootDiv?.getAttribute("data-num-items-in-viewport")).toBe(
      String(calculateNumItemsInViewport(0, 20))
    );
  });

  it("clamps last (getLast) against the live items array length, per spec §9", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 5 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("numToleratedItems", 50); // deliberately large tolerance
    fixture.detectChanges();
    // calculateLast's raw output would exceed 5 with a tolerance this large;
    // getLast must clamp it down to the live items.length.
    const rootDiv = fixture.nativeElement.querySelector(".u-scroller");
    expect(rootDiv?.getAttribute("data-last")).toBe("5");
  });

  it("returns 0 for last when items is empty", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("items", []);
    fixture.detectChanges();
    const rootDiv = fixture.nativeElement.querySelector(".u-scroller");
    expect(rootDiv?.getAttribute("data-last")).toBe("0");
  });

  it("measures the root viewport element's offsetHeight and computes numItemsInViewport from it, matching real PrimeNG's measured element/property", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 1000 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("10");
  });

  it("renders only the windowed subset of items (first through last), not the full array, given a mocked 200px viewport", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 1000 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    const renderedItems = fixture.nativeElement.querySelectorAll("[data-u-scroller-item]");
    expect(renderedItems.length).toBe(20);
    expect(renderedItems.length).toBeLessThan(1000);
  });

  it("advances first/last on scroll, given a mocked 200px viewport", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 1000 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    const initialFirst = root.getAttribute("data-first");
    Object.defineProperty(root, "scrollTop", { value: 2000, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    expect(root.getAttribute("data-first")).toBe("100");
    expect(root.getAttribute("data-first")).not.toBe(initialFirst);
  });

  it("renders loader markup with .u-scroller-loader when showLoader and loading are true", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("loading", true);
    fixture.componentRef.setInput("showLoader", true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-scroller-loader")).not.toBeNull();
  });

  it("does not render loader markup when loading is true but showLoader is default false", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("loading", true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("does not render loader markup when loaderDisabled is true even if showLoader and loading are true", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("loading", true);
    fixture.componentRef.setInput("showLoader", true);
    fixture.componentRef.setInput("loaderDisabled", true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("does not render loader markup when loading is false or unset", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-scroller-loader")).toBeNull();
  });

  it("scrollTo calls the native Element.scrollTo with the given options", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[data-u-scroller-content]")
      .parentElement as HTMLElement;
    const scrollToSpy = vi.fn();
    root.scrollTo = scrollToSpy;
    fixture.componentInstance.scrollTo({ top: 100 });
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 100 });
  });

  it("scrollToIndex computes the target position from index * itemSize", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[data-u-scroller-content]")
      .parentElement as HTMLElement;
    const scrollToSpy = vi.fn();
    root.scrollTo = scrollToSpy;
    fixture.componentInstance.scrollToIndex(10);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 200, behavior: "auto" });
  });

  it("disabled mode renders all items with zero virtualization", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 50 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("disabled", true);
    fixture.detectChanges();
    const renderedItems = fixture.nativeElement.querySelectorAll("[data-u-scroller-item]");
    expect(renderedItems.length).toBe(50);
  });

  it("fires onLazyLoad with {first, last} after a scroll-triggered window change, when lazy is true", async () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 1000 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("lazy", true);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    const emitted: unknown[] = [];
    fixture.componentInstance.onLazyLoad.subscribe((e: unknown) => emitted.push(e));
    Object.defineProperty(root, "scrollTop", { value: 2000, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    await Promise.resolve();
    expect(emitted).toContainEqual({ first: 100, last: 125 });
  });

  it("does not fire onLazyLoad when lazy is false", async () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 1000 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    fixture.detectChanges();
    let emitted: unknown;
    fixture.componentInstance.onLazyLoad.subscribe((e: unknown) => (emitted = e));
    Object.defineProperty(root, "scrollTop", { value: 2000, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    await Promise.resolve();
    expect(emitted).toBeUndefined();
  });

  it("sets aria-busy=true on the root while loading is true", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("loading", true);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector("[class*=u-scroller]").getAttribute("aria-busy")
    ).toBe("true");
  });

  it("does not set aria-busy when loading is false or unset", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector("[class*=u-scroller]").hasAttribute("aria-busy")
    ).toBe(false);
  });

  it("resolves the same virtualscroller.loader.mask.background token as the React/Vue cross-framework consistency test (packages/themes/test/cross-framework-consistency.test.ts)", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("loading", true);
    fixture.detectChanges();

    const styleEl = Array.from(document.head.querySelectorAll("style")).find((el) =>
      (el.textContent ?? "").includes(".u-scroller-loader {")
    );
    expect(styleEl).not.toBeUndefined();
    const ngCss = styleEl!.textContent ?? "";

    expect(ngCss).toContain("var(--u-virtualscroller-loader-mask-background");
  });
});

describe("package exports", () => {
  it("is exported from the package root barrel", () => {
    expect(RootExport).toBe(UScroller);
  });
});

@Component({
  standalone: true,
  imports: [UScroller],
  template: `
    <u-scroller
      [items]="items"
      [itemSize]="30"
      [loading]="loading"
      [showLoader]="showLoader"
      [disabled]="disabled"
      [resizeDelay]="0"
    >
      <ng-template #content let-visibleItems let-options="options">
        <table data-test-content-template>
          <tbody>
            @for (item of visibleItems; track item.index) {
              <tr
                [attr.data-index]="item.index"
                [attr.data-first]="options.getItemOptions(item.index).first"
              >
                <td>{{ item.value }}</td>
              </tr>
            }
          </tbody>
        </table>
      </ng-template>
    </u-scroller>
  `,
})
class ContentTemplateHostComponent {
  items = Array.from({ length: 50 }, (_, i) => `Row ${i}`);
  loading = false;
  showLoader = false;
  disabled = false;
  @ViewChild(UScroller) scroller!: UScroller;
}

describe("UScroller content template (Task 1)", () => {
  // ResizeObserver is not implemented in jsdom; UScroller's ngAfterViewInit
  // constructs one unconditionally (see the top-level "UScroller" describe
  // block's identical stub above). This describe block is a sibling, not a
  // nested block, so it needs its own stub rather than inheriting that one.
  // The callback is captured (not auto-invoked on observe()) so tests can
  // mock a non-zero offsetHeight first, then re-invoke it — matching the
  // top-level describe block's own zoneless/signal-update pattern, needed
  // here because the non-disabled windowed path renders zero rows at the
  // default zero-height jsdom viewport.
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

  it("renders the consumer-supplied content template instead of the built-in item divs when #content is provided", () => {
    const fixture = TestBed.createComponent(ContentTemplateHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector("[data-test-content-template]")).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll("[data-u-scroller-item]").length).toBe(0);
    expect(fixture.nativeElement.querySelectorAll("tr[data-index]").length).toBeGreaterThan(0);
  });

  it("renders the actual nested table > tbody > tr > td DOM structure, not just element presence (direct-child scoping, not flat selector counts)", () => {
    const fixture = TestBed.createComponent(ContentTemplateHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();

    const table = fixture.nativeElement.querySelector(
      "table[data-test-content-template]"
    ) as HTMLTableElement;
    expect(table).not.toBeNull();
    const tbody = table.querySelector("tbody");
    expect(tbody).not.toBeNull();
    expect(tbody?.parentElement).toBe(table);

    const rows = tbody!.querySelectorAll(":scope > tr");
    // numItemsInViewport=200/30=7 (rounded), numToleratedItems=ceil(7/2)=4,
    // calculateLast(0, 7, 4)=0+7+2*4=15, clamped to items.length (50) -> 15.
    expect(rows.length).toBe(15);
    expect(rows.length).toBeLessThan(50);
    rows.forEach((row) => {
      expect(row.querySelector(":scope > td")).not.toBeNull();
    });
  });

  it("still renders the built-in item divs when no #content template is supplied (existing behavior unchanged)", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("items", ["a", "b", "c"]);
    fixture.componentRef.setInput("itemSize", 30);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll("[data-u-scroller-item]").length).toBeGreaterThan(
      0
    );
  });

  it("exposes a real options.getItemOptions(index) returning {index, count, first, last, even, odd} — matching real PrimeNG's getOptions() shape", () => {
    const fixture = TestBed.createComponent(ContentTemplateHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("[class*=u-scroller]") as HTMLElement;
    mockViewportHeight(root, 200);
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    const firstRow = fixture.nativeElement.querySelector("tr[data-index='0']");
    expect(firstRow.getAttribute("data-first")).toBe("true");
  });

  it("dispatches the content template with the full unwindowed item list when disabled=true, matching UScroller's existing shipped disabled behavior (spec: no reduced/empty list)", () => {
    const fixture = TestBed.createComponent(ContentTemplateHostComponent);
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll("tr[data-index]").length).toBe(50);
  });

  it("renders the loader and hides content while showLoader and loading are true", () => {
    const fixture = TestBed.createComponent(ContentTemplateHostComponent);
    fixture.componentInstance.loading = true;
    fixture.componentInstance.showLoader = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-scroller-loader")).not.toBeNull();
    expect(fixture.nativeElement.querySelector("[data-test-content-template]")).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [UScroller],
  template: `
    <u-scroller
      [items]="items"
      [itemSize]="20"
      [loading]="true"
      [showLoader]="true"
      [resizeDelay]="0"
    >
      <ng-template #loader let-options>
        <div class="custom-loader-row" [attr.data-index]="options.index">Loading row</div>
      </ng-template>
    </u-scroller>
  `,
})
class CustomLoaderHostComponent {
  items = Array.from({ length: 20 }, (_, i) => `Item ${i}`);
}

@Component({
  standalone: true,
  imports: [UScroller],
  template: `
    <u-scroller
      [items]="items"
      [itemSize]="20"
      [loading]="true"
      [showLoader]="true"
      [resizeDelay]="0"
    >
      <ng-template #loadingicon>
        <span class="custom-loading-icon">...</span>
      </ng-template>
    </u-scroller>
  `,
})
class CustomLoadingIconHostComponent {
  items = Array.from({ length: 20 }, (_, i) => `Item ${i}`);
}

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
  });

  it("requests horizontal lazy ranges past items.length and shows no loader without a new position", () => {
    vi.useFakeTimers();
    vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(100);
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("items", ["A", "B"]);
    fixture.componentRef.setInput(
      "columns",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 10);
    fixture.componentRef.setInput("orientation", "horizontal");
    fixture.componentRef.setInput("lazy", true);
    fixture.componentRef.setInput("delay", 50);
    fixture.componentRef.setInput("showLoader", true);
    const ranges: { first: number; last: number }[] = [];
    fixture.componentInstance.onLazyLoad.subscribe((range) => ranges.push(range));
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;

    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    expect(root.querySelector(".u-scroller-loader")).toBeNull();

    Object.defineProperty(root, "scrollLeft", { value: 200, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    expect(root.querySelector(".u-scroller-loader")).not.toBeNull();
    vi.advanceTimersByTime(50);
    fixture.detectChanges();
    expect(root.querySelector(".u-scroller-loader")).toBeNull();
    return Promise.resolve().then(() => expect(ranges.at(-1)!.first).toBe(20));
  });

  it("supports horizontal and both orientations with spacer and translate3d", () => {
    const hFixture = TestBed.createComponent(UScroller);
    hFixture.componentRef.setInput("items", ["A", "B", "C", "D"]);
    hFixture.componentRef.setInput("itemSize", 50);
    hFixture.componentRef.setInput("orientation", "horizontal");
    hFixture.componentRef.setInput("scrollWidth", "120px");
    hFixture.componentRef.setInput("resizeDelay", 0);
    hFixture.detectChanges();
    const hRoot = hFixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    expect(hRoot.classList.contains("u-scroller-horizontal")).toBe(true);
    expect(hRoot.style.width).toBe("120px");
    const hSpacer = hFixture.nativeElement.querySelector(".u-scroller-spacer") as HTMLElement;
    expect(hSpacer.style.width).toBe("200px");

    const bFixture = TestBed.createComponent(UScroller);
    bFixture.componentRef.setInput("items", [
      ["r0c0", "r0c1", "r0c2"],
      ["r1c0", "r1c1", "r1c2"],
    ]);
    bFixture.componentRef.setInput("itemSize", [30, 60]);
    bFixture.componentRef.setInput("orientation", "both");
    bFixture.componentRef.setInput("scrollHeight", "60px");
    bFixture.componentRef.setInput("scrollWidth", "120px");
    bFixture.componentRef.setInput("resizeDelay", 0);
    bFixture.detectChanges();
    const bRoot = bFixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    expect(bRoot.classList.contains("u-scroller-both")).toBe(true);
    expect(bRoot.style.height).toBe("60px");
    expect(bRoot.style.width).toBe("120px");
    const bSpacer = bFixture.nativeElement.querySelector(".u-scroller-spacer") as HTMLElement;
    expect(bSpacer.style.height).toBe("60px");
    expect(bSpacer.style.width).toBe("180px");
  });

  it("batches lazy range emission by step when step > 0", async () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("lazy", true);
    fixture.componentRef.setInput("step", 20);
    fixture.componentRef.setInput("resizeDelay", 0);
    const emitted: Array<{ first: number; last: number }> = [];
    fixture.componentInstance.onLazyLoad.subscribe((e) => emitted.push(e));
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    await Promise.resolve();
    emitted.length = 0;
    Object.defineProperty(root, "scrollTop", { value: 500, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    await Promise.resolve();
    expect(emitted).toEqual([{ first: 20, last: 40 }]);
  });

  it("renders custom #loader and #loadingicon templates", () => {
    const loaderFixture = TestBed.createComponent(CustomLoaderHostComponent);
    loaderFixture.detectChanges();
    const root = loaderFixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 60, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    loaderFixture.detectChanges();
    expect(loaderFixture.nativeElement.querySelectorAll(".custom-loader-row").length).toBe(3);
    expect(
      loaderFixture.nativeElement
        .querySelector(".u-scroller-loader")
        ?.classList.contains("u-scroller-loader-mask")
    ).toBe(false);

    const iconFixture = TestBed.createComponent(CustomLoadingIconHostComponent);
    iconFixture.detectChanges();
    expect(iconFixture.nativeElement.querySelector(".custom-loading-icon")).not.toBeNull();
  });

  it("supports scrollInView to-start and to-end and getRenderedRange", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();

    const scrollToSpy = vi.fn();
    root.scrollTo = scrollToSpy;
    Object.defineProperty(root, "scrollTop", { value: 100, writable: true, configurable: true });

    fixture.componentInstance.scrollInView(2, "to-start");
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 40, behavior: "auto" });

    scrollToSpy.mockClear();
    fixture.componentInstance.scrollInView(12, "to-end");
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 160, behavior: "auto" });

    expect(fixture.componentInstance.getRenderedRange()).toEqual({
      first: 0,
      last: 11,
      viewport: { first: 5, last: 10 },
    });
  });

  it("emits onScroll and onScrollIndexChange and supports debounced delay", () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("delay", 50);
    fixture.componentRef.setInput("resizeDelay", 0);
    const onScrollSpy = vi.fn();
    const onIndexChangeSpy = vi.fn();
    fixture.componentInstance.onScroll.subscribe(onScrollSpy);
    fixture.componentInstance.onScrollIndexChange.subscribe(onIndexChangeSpy);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();

    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    expect(onScrollSpy).toHaveBeenCalledTimes(1);
    expect(onIndexChangeSpy).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    fixture.detectChanges();
    expect(onIndexChangeSpy).toHaveBeenCalledWith({ first: 10, last: 24 });
  });

  it("supports appendOnly, inline, showSpacer=false, trackBy, id/style/styleClass, pt/ptOptions, unstyled, and dt", () => {
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput("items", [
      { id: "a", label: "Alpha" },
      { id: "b", label: "Beta" },
    ]);
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("id", "my-scroller");
    fixture.componentRef.setInput("styleClass", "custom-scroller");
    fixture.componentRef.setInput("style", { border: "1px solid red" });
    fixture.componentRef.setInput("inline", true);
    fixture.componentRef.setInput("showSpacer", false);
    fixture.componentRef.setInput("appendOnly", true);
    fixture.componentRef.setInput(
      "trackBy",
      (_: number, item: unknown) => (item as { id: string }).id
    );
    fixture.componentRef.setInput("pt", { root: { "data-pt-root": "yes" } });
    fixture.componentRef.setInput("ptOptions", { mergeProps: true });
    fixture.componentRef.setInput("dt", { loader: { mask: { background: "rgb(1, 2, 3)" } } });
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector("#my-scroller") as HTMLElement;
    expect(root).not.toBeNull();
    expect(root.classList.contains("custom-scroller")).toBe(true);
    expect(root.classList.contains("u-scroller-inline")).toBe(true);
    expect(root.style.border).toBe("1px solid red");
    expect(root.getAttribute("data-pt-root")).toBe("yes");
    expect(root.getAttribute("tabindex")).toBe("0");
    expect(fixture.nativeElement.querySelector(".u-scroller-spacer")).toBeNull();

    fixture.componentRef.setInput("unstyled", true);
    fixture.detectChanges();
    expect(root.classList.contains("u-scroller")).toBe(false);
  });

  it("clears the debounce loader when loading is explicitly false with lazy", async () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("lazy", true);
    fixture.componentRef.setInput("loading", false);
    fixture.componentRef.setInput("showLoader", true);
    fixture.componentRef.setInput("delay", 50);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();

    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();
    expect(root.querySelector(".u-scroller-loader")).not.toBeNull();

    vi.advanceTimersByTime(50);
    fixture.detectChanges();
    expect(root.querySelector(".u-scroller-loader")).toBeNull();
    await Promise.resolve();
  });

  it("debounces ResizeObserver updates when resizeDelay > 0", () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 100 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("resizeDelay", 40);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    let height = 100;
    Object.defineProperty(root, "offsetHeight", { get: () => height, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    vi.advanceTimersByTime(40);
    fixture.detectChanges();
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("5");

    height = 200;
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("5");

    vi.advanceTimersByTime(40);
    fixture.detectChanges();
    expect(root.getAttribute("data-num-items-in-viewport")).toBe("10");
  });

  it("keeps items anchored from index 0 in appendOnly mode and invokes trackBy", () => {
    const trackBy = vi.fn((_: number, item: unknown) => (item as { id: string }).id);
    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 50 }, (_, i) => ({ id: `row-${i}`, label: `Item ${i}` }))
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.componentRef.setInput("appendOnly", true);
    fixture.componentRef.setInput("trackBy", trackBy);
    fixture.componentRef.setInput("resizeDelay", 0);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-scroller") as HTMLElement;
    Object.defineProperty(root, "offsetHeight", { value: 100, configurable: true });
    resizeObserverCallback?.(
      [{ target: root } as unknown as ResizeObserverEntry],
      {} as unknown as ResizeObserver
    );
    fixture.detectChanges();

    Object.defineProperty(root, "scrollTop", { value: 200, writable: true, configurable: true });
    root.dispatchEvent(new Event("scroll"));
    fixture.detectChanges();

    const content = root.querySelector(".u-scroller-content") as HTMLElement;
    const renderedItems = root.querySelectorAll("[data-u-scroller-item]");
    expect(content.style.transform).toBe("translate3d(0px, 0px, 0px)");
    expect(renderedItems[0]?.textContent?.trim()).toBe("[object Object]");
    expect(renderedItems.length).toBe(fixture.componentInstance.getRenderedRange().last);
    expect(trackBy).toHaveBeenCalled();
  });
});

describe("UScroller SSR safety (GAP-080)", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reaches no ResizeObserver or layout measurement on the server platform", async () => {
    const constructed = vi.fn();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor() {
          constructed();
        }
        observe() {}
        disconnect() {}
      }
    );
    const offsetHeight = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get");
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: "server" }] });

    const fixture = TestBed.createComponent(UScroller);
    fixture.componentRef.setInput(
      "items",
      Array.from({ length: 10 }, (_, i) => i)
    );
    fixture.componentRef.setInput("itemSize", 20);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(() => fixture.destroy()).not.toThrow();

    expect(constructed).not.toHaveBeenCalled();
    expect(offsetHeight).not.toHaveBeenCalled();
  });
});
