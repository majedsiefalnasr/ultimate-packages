import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { animateOnScrollDirective } from "./animate-on-scroll";

/** jsdom does not implement IntersectionObserver — mock it and expose the
 * registered callbacks so tests can simulate viewport-intersection events. */
class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = [];
  callback: IntersectionObserverCallback;
  observedElements: Element[] = [];
  options?: IntersectionObserverInit;

  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback;
    this.options = options;
    MockIntersectionObserver.instances.push(this);
  }
  observe(el: Element): void {
    this.observedElements.push(el);
  }
  unobserve(el: Element): void {
    this.observedElements = this.observedElements.filter((e) => e !== el);
  }
  disconnect(): void {}
  trigger(entry: Partial<IntersectionObserverEntry>): void {
    this.callback([entry as IntersectionObserverEntry], this as unknown as IntersectionObserver);
  }
}

describe("v-animate-on-scroll", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    MockIntersectionObserver.instances = [];
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver =
      MockIntersectionObserver;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("adds the enterClass when the element becomes intersecting", () => {
    const wrapper = mount(
      {
        template: `<div v-animate-on-scroll="{ enterClass: 'fade-in', leaveClass: 'fade-out' }"></div>`,
      },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer] = MockIntersectionObserver.instances;
    observer.trigger({ isIntersecting: true, boundingClientRect: { top: 100 } as DOMRect });

    expect(wrapper.find("div").classes()).toContain("fade-in");
  });

  it("sets opacity 0 initially when an enterClass is configured", () => {
    const wrapper = mount(
      { template: `<div v-animate-on-scroll="{ enterClass: 'fade-in' }"></div>` },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    expect((wrapper.find("div").element as HTMLElement).style.opacity).toBe("0");
  });

  it("applies the leaveClass once already-active and no longer intersecting (top > 0)", () => {
    const wrapper = mount(
      {
        template: `<div v-animate-on-scroll="{ enterClass: 'fade-in', leaveClass: 'fade-out' }"></div>`,
      },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer] = MockIntersectionObserver.instances;
    observer.trigger({ isIntersecting: true, boundingClientRect: { top: 100 } as DOMRect });
    observer.trigger({ isIntersecting: false, boundingClientRect: { top: 100 } as DOMRect });

    const classes = wrapper.find("div").classes();
    expect(classes).toContain("fade-out");
    expect(classes).not.toContain("fade-in");
  });

  it("stops observing after the first enter when once is true", () => {
    mount(
      { template: `<div v-animate-on-scroll="{ enterClass: 'fade-in', once: true }"></div>` },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer] = MockIntersectionObserver.instances;
    observer.trigger({ isIntersecting: true, boundingClientRect: { top: 100 } as DOMRect });

    expect(observer.observedElements.length).toBe(0);
  });

  it("removes the applied class after the animationend event fires", () => {
    const wrapper = mount(
      { template: `<div v-animate-on-scroll="{ enterClass: 'fade-in' }"></div>` },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer] = MockIntersectionObserver.instances;
    observer.trigger({ isIntersecting: true, boundingClientRect: { top: 100 } as DOMRect });
    expect(wrapper.find("div").classes()).toContain("fade-in");

    wrapper.find("div").element.dispatchEvent(new Event("animationend"));
    expect(wrapper.find("div").classes()).not.toContain("fade-in");
  });

  it("removes any listeners/observer references on unmount without throwing", () => {
    const wrapper = mount(
      { template: `<div v-animate-on-scroll="{ enterClass: 'fade-in' }"></div>` },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();
    expect(() => wrapper.unmount()).not.toThrow();
  });

  it("passes root, rootMargin and an explicit threshold of 0 to the observer", () => {
    const root = document.createElement("div");
    mount(
      {
        template: `<div v-animate-on-scroll="{ root, rootMargin: '10px 0px', threshold: 0 }"></div>`,
        data: () => ({ root }),
      },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer] = MockIntersectionObserver.instances;
    expect(observer.options?.root).toBe(root);
    expect(observer.options?.rootMargin).toBe("10px 0px");
    expect(observer.options?.threshold).toBe(0);
  });

  it("stops observing after the first enter with the .once modifier", () => {
    const wrapper = mount(
      { template: `<div v-animate-on-scroll.once="{ enterClass: 'fade-in' }"></div>` },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer, resetObserver] = MockIntersectionObserver.instances;
    observer.trigger({ isIntersecting: true, boundingClientRect: { top: 100 } as DOMRect });
    const el = wrapper.find("div").element;
    el.dispatchEvent(new Event("animationend"));

    expect(observer.observedElements).not.toContain(el);
    expect(resetObserver.observedElements).not.toContain(el);
  });

  it("falls back to a threshold of 0.5 when the bound threshold is NaN", () => {
    mount(
      {
        template: `<div v-animate-on-scroll="{ threshold: NaN }"></div>`,
      },
      { global: { directives: { "animate-on-scroll": animateOnScrollDirective } } }
    );
    vi.runAllTimers();

    const [observer] = MockIntersectionObserver.instances;
    expect(observer.options?.threshold).toBe(0.5);
  });
});

describe("animateOnScroll review follow-ups (#247)", () => {
  it("does not observe an element unmounted before the deferred bind", () => {
    const observe = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = observe;
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
    );
    vi.useFakeTimers();
    const wrapper = mount({
      directives: { animateonscroll: animateOnScrollDirective },
      template: `<div v-animateonscroll="{ enterClass: 'in' }"></div>`,
    });
    wrapper.unmount();
    vi.runAllTimers();
    expect(observe).not.toHaveBeenCalled();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });
});
