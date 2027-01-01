import { afterEach, describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { UStyleClass } from "./style-class";

describe("UStyleClass", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it("toggles a class on the next sibling when toggleClass is set", () => {
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '@next', toggleClass: 'active' }">Toggle</button>
            <div id="target"></div>
          </div>
        `,
      },
      { global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find("#target").element as HTMLDivElement;

    button.click();
    expect(target.classList.contains("active")).toBe(true);

    button.click();
    expect(target.classList.contains("active")).toBe(false);
  });

  it("adds enterToClass and removes enterFromClass immediately when no enterActiveClass is set", () => {
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '@next', enterFromClass: 'hidden', enterToClass: 'visible' }">
              Toggle
            </button>
            <div id="target" class="hidden"></div>
          </div>
        `,
      },
      { global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find("#target").element as HTMLDivElement;

    button.click();
    expect(target.classList.contains("visible")).toBe(true);
    expect(target.classList.contains("hidden")).toBe(false);
  });

  it("resolves a plain CSS selector target", () => {
    // The directive's plain-CSS-selector fallback branch resolves via
    // document.querySelector(selector) (a real DOM-wide query, not scoped
    // to the mounted component's own virtual tree) — the wrapper must
    // actually be attached to document.body for that query to find
    // anything.
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '.target', toggleClass: 'open' }">Toggle</button>
            <div class="target"></div>
          </div>
        `,
      },
      { attachTo: document.body, global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find(".target").element as HTMLDivElement;

    button.click();
    expect(target.classList.contains("open")).toBe(true);

    wrapper.unmount();
  });

  it("hides on outside click when hideOnOutsideClick is set", () => {
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '@next', enterToClass: 'visible', leaveFromClass: 'visible', hideOnOutsideClick: true }">
              Toggle
            </button>
            <div id="target" style="display:block"></div>
            <div id="outside"></div>
          </div>
        `,
      },
      { attachTo: document.body, global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find("#target").element as HTMLDivElement;
    const outside = wrapper.find("#outside").element as HTMLDivElement;
    // jsdom never computes real layout, so offsetParent is always null.
    // UStyleClass's click handler reads target.offsetParent === null to
    // decide enter() vs leave() on this same click, and the document click
    // listener it binds inside enter() — registered synchronously during
    // this same click's bubble phase, so it still observes this very click
    // event once it reaches `document` — reads it again via isVisible() to
    // decide whether to self-unbind. A getter keyed off the "visible" class
    // (the same signal a real browser's own layout engine would use)
    // satisfies both call sites at their different points in the same
    // synchronous click dispatch; a static pre- or post-click stub cannot.
    Object.defineProperty(target, "offsetParent", {
      configurable: true,
      get: () => (target.classList.contains("visible") ? document.body : null),
    });

    button.click();
    expect(target.classList.contains("visible")).toBe(true);

    outside.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(target.classList.contains("visible")).toBe(false);

    wrapper.unmount();
  });

  it("hides on Escape when hideOnEscape is set", () => {
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '@next', enterToClass: 'visible', leaveFromClass: 'visible', hideOnEscape: true }">
              Toggle
            </button>
            <div id="target" style="display:block"></div>
          </div>
        `,
      },
      { attachTo: document.body, global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find("#target").element as HTMLDivElement;
    // See the "hides on outside click" test above for why this stub must
    // be a getter keyed off the "visible" class, not a static value.
    Object.defineProperty(target, "offsetParent", {
      configurable: true,
      get: () => (target.classList.contains("visible") ? document.body : null),
    });

    button.click();
    expect(target.classList.contains("visible")).toBe(true);

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(target.classList.contains("visible")).toBe(false);

    wrapper.unmount();
  });

  it("runs the enter animation class sequence and removes enterActiveClass on animationend", () => {
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '@next', enterActiveClass: 'animating', enterToClass: 'visible' }">
              Toggle
            </button>
            <div id="target"></div>
          </div>
        `,
      },
      { global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find("#target").element as HTMLDivElement;

    button.click();
    expect(target.classList.contains("animating")).toBe(true);

    target.dispatchEvent(new Event("animationend"));
    expect(target.classList.contains("animating")).toBe(false);
    expect(target.classList.contains("visible")).toBe(true);
  });

  it("cleans up document listeners on unmount", () => {
    const wrapper = mount(
      {
        template: `
          <div>
            <button v-style-class="{ selector: '@next', enterToClass: 'visible', leaveFromClass: 'visible', hideOnOutsideClick: true }">
              Toggle
            </button>
            <div id="target" style="display:block"></div>
          </div>
        `,
      },
      { attachTo: document.body, global: { directives: { "style-class": UStyleClass } } }
    );
    const button = wrapper.find("button").element as HTMLButtonElement;
    const target = wrapper.find("#target").element as HTMLDivElement;
    // See the "hides on outside click" test above for why this stub must
    // be a getter keyed off the "visible" class, not a static value.
    Object.defineProperty(target, "offsetParent", {
      configurable: true,
      get: () => (target.classList.contains("visible") ? document.body : null),
    });
    button.click();

    const removeSpy = vi.spyOn(document, "removeEventListener");
    wrapper.unmount();
    expect(removeSpy).toHaveBeenCalledWith("click", expect.any(Function));
    removeSpy.mockRestore();
  });

  function stubResizeObserver() {
    const observers: { callback: () => void; observe: Element[]; disconnected: boolean }[] = [];
    vi.stubGlobal(
      "ResizeObserver",
      class {
        private readonly record: (typeof observers)[number];
        constructor(callback: () => void) {
          this.record = { callback, observe: [], disconnected: false };
          observers.push(this.record);
        }
        observe(element: Element) {
          this.record.observe.push(element);
        }
        disconnect() {
          this.record.disconnected = true;
        }
      }
    );
    return observers;
  }

  function open(options: Record<string, unknown>) {
    const wrapper = mount(
      {
        data: () => ({ options: { selector: "@next", leaveToClass: "gone", ...options }, tick: 0 }),
        template: `
          <div>
            <button v-style-class="options" :data-tick="tick">Toggle</button>
            <div id="target"></div>
            <div id="observed"></div>
          </div>
        `,
      },
      { global: { directives: { styleClass: UStyleClass } }, attachTo: document.body }
    );
    const button = wrapper.element.querySelector("button") as HTMLButtonElement;
    const target = wrapper.element.querySelector("#target") as HTMLDivElement;
    // jsdom computes no layout: visible only once the enter step has run.
    let visible = false;
    Object.defineProperty(target, "offsetParent", {
      get: () => (visible ? document.body : null),
      configurable: true,
    });
    button.click();
    visible = true;
    return { wrapper, target };
  }

  it("observes resizeSelector's element, ignores the first callback and hides on the next", () => {
    const observers = stubResizeObserver();
    const { wrapper, target } = open({ hideOnResize: true, resizeSelector: "#observed" });
    expect(observers).toHaveLength(1);
    expect(observers[0].observe[0].id).toBe("observed");

    observers[0].callback();
    window.dispatchEvent(new Event("resize"));
    expect(target.classList.contains("gone")).toBe(false);

    observers[0].callback();
    expect(target.classList.contains("gone")).toBe(true);
    expect(observers[0].disconnected).toBe(true);

    wrapper.unmount();
    vi.unstubAllGlobals();
  });

  it("keeps dismissal listeners active after the directive updates while visible", async () => {
    const observers = stubResizeObserver();
    const { wrapper, target } = open({ hideOnResize: true, resizeSelector: "#observed" });
    observers[0].callback(); // Initial observation is not a resize.

    await wrapper.setData({ tick: 1 });
    observers[0].callback();

    expect(target.classList.contains("gone")).toBe(true);
    expect(observers[0].disconnected).toBe(true);
    wrapper.unmount();
  });

  it("disconnects the resize observer on unmount", () => {
    const observers = stubResizeObserver();
    const { wrapper } = open({ hideOnResize: true, resizeSelector: "#observed" });
    wrapper.unmount();
    expect(observers[0].disconnected).toBe(true);
    vi.unstubAllGlobals();
  });

  it.each([undefined, "window", "document", "#missing"])(
    "hides on window resize when resizeSelector is %s",
    (resizeSelector) => {
      const observers = stubResizeObserver();
      const { wrapper, target } = open({ hideOnResize: true, resizeSelector });
      expect(observers).toHaveLength(0);

      window.dispatchEvent(new Event("resize"));
      expect(target.classList.contains("gone")).toBe(true);

      wrapper.unmount();
      vi.unstubAllGlobals();
    }
  );

  it("releases the outside-click and resize listeners when Escape hides the target", () => {
    const { wrapper, target } = open({
      hideOnEscape: true,
      hideOnOutsideClick: true,
      hideOnResize: true,
    });

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(target.classList.contains("gone")).toBe(true);

    target.classList.remove("gone");
    document.body.click();
    window.dispatchEvent(new Event("resize"));
    expect(target.classList.contains("gone")).toBe(false);

    wrapper.unmount();
  });

  describe("selector keywords", () => {
    function clickHost(selector: string) {
      const wrapper = mount(
        {
          data: () => ({ selector }),
          template: `
            <div>
              <div id="grandparent">
                <div id="parent">
                  <span id="previous"></span>
                  <button v-style-class="{ selector, toggleClass: 'open' }">
                    <span id="first"></span>
                    <span id="second"></span>
                    <span id="last"></span>
                  </button>
                  <span id="next"></span>
                </div>
              </div>
            </div>
          `,
        },
        { global: { directives: { "style-class": UStyleClass } } }
      );
      (wrapper.find("button").element as HTMLButtonElement).click();
      const openIds = wrapper.findAll(".open").map((el) => el.element.id);
      wrapper.unmount();
      return openIds;
    }

    it.each([
      ["@first", "first"],
      ["@last", "last"],
      ["@child", "first"],
      ["@child[1]", "second"],
      ["@prev", "previous"],
      ["@next", "next"],
      ["@parent", "parent"],
      ["@grandparent", "grandparent"],
    ])("resolves %s relative to the host", (selector, id) => {
      expect(clickHost(selector)).toEqual([id]);
    });

    it("does nothing when @child[n] is out of range", () => {
      expect(clickHost("@child[9]")).toEqual([]);
    });

    it("resolves body to the document body", () => {
      clickHost("body");
      expect(document.body.classList.contains("open")).toBe(true);
      document.body.classList.remove("open");
    });

    it.each(["window", "document"])("does not treat %s as a CSS selector", (selector) => {
      // A `<window>` or `<document>` element would match if the keyword were queried.
      const decoy = document.body.appendChild(document.createElement(selector));

      expect(clickHost(selector)).toEqual([]);
      expect(decoy.classList.contains("open")).toBe(false);
      decoy.remove();
    });
  });
});
