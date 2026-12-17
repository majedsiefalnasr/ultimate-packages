import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { UDeferredContent } from "./index";

const VIEWPORT_HEIGHT = 800;

/** Mounts with the root measured at `top` before the mount hook runs. */
function mountAt(top: number, options: Record<string, unknown> = {}) {
  const proto = HTMLDivElement.prototype;
  const original = proto.getBoundingClientRect;
  proto.getBoundingClientRect = () => ({ top }) as DOMRect;
  try {
    return mount(UDeferredContent, {
      slots: { default: "<span>Loaded</span>" },
      attachTo: document.body,
      ...options,
    });
  } finally {
    proto.getBoundingClientRect = original;
  }
}

function placeAt(element: Element, top: number): void {
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
}

describe("UDeferredContent", () => {
  beforeEach(() => {
    Object.defineProperty(document.documentElement, "clientHeight", {
      configurable: true,
      value: VIEWPORT_HEIGHT,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    document.body.innerHTML = "";
  });

  it("renders no slot content while the root is below the viewport", () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 1);
    expect(wrapper.find("span").exists()).toBe(false);
    wrapper.unmount();
  });

  it("loads on mount when the root is inside the viewport and emits load without an event", async () => {
    const wrapper = mountAt(100);
    await wrapper.vm.$nextTick();
    expect(wrapper.find("span").text()).toBe("Loaded");
    expect(wrapper.emitted("load")).toHaveLength(1);
    expect(wrapper.emitted("load")?.[0]).toEqual([undefined]);
    wrapper.unmount();
  });

  it("loads on mount when the root is already above the viewport", async () => {
    const wrapper = mountAt(-5000);
    await wrapper.vm.$nextTick();
    expect(wrapper.find("span").exists()).toBe(true);
    wrapper.unmount();
  });

  it("loads on a window scroll once the root enters the viewport, emitting the scroll event", async () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 500);
    placeAt(wrapper.element, VIEWPORT_HEIGHT + 500);

    window.dispatchEvent(new Event("scroll"));
    await wrapper.vm.$nextTick();
    expect(wrapper.find("span").exists()).toBe(false);
    expect(wrapper.emitted("load")).toBeUndefined();

    placeAt(wrapper.element, VIEWPORT_HEIGHT);
    window.dispatchEvent(new Event("scroll"));
    await wrapper.vm.$nextTick();
    expect(wrapper.find("span").exists()).toBe(true);
    expect(wrapper.emitted("load")).toHaveLength(1);
    expect((wrapper.emitted("load")?.[0]?.[0] as Event).type).toBe("scroll");
    wrapper.unmount();
  });

  it("does not load from a scroll inside a nested scroller", async () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 500);
    placeAt(wrapper.element, 0);
    wrapper.element.dispatchEvent(new Event("scroll", { bubbles: false }));
    await wrapper.vm.$nextTick();
    expect(wrapper.find("span").exists()).toBe(false);
    wrapper.unmount();
  });

  it("loads once and stops listening after the load", async () => {
    const remove = vi.spyOn(window, "removeEventListener");
    const wrapper = mountAt(VIEWPORT_HEIGHT + 500);
    placeAt(wrapper.element, 0);
    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("scroll"));
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("load")).toHaveLength(1);
    expect(remove.mock.calls.some(([type]) => type === "scroll")).toBe(true);
    wrapper.unmount();
  });

  it("removes the scroll listener on unmount", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    const wrapper = mountAt(VIEWPORT_HEIGHT + 500);
    const added = add.mock.calls.find(([type]) => type === "scroll");
    expect(added).toBeDefined();
    wrapper.unmount();
    expect(remove).toHaveBeenCalledWith("scroll", added?.[1]);
  });

  it("does not use IntersectionObserver", () => {
    const observer = vi.fn();
    vi.stubGlobal("IntersectionObserver", observer);
    const wrapper = mountAt(100);
    expect(observer).not.toHaveBeenCalled();
    wrapper.unmount();
    vi.unstubAllGlobals();
  });

  it("forwards native attributes to the root", () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 1, {
      attrs: { id: "dc", "data-testid": "dc", "aria-label": "Deferred", class: "mine" },
    });
    expect(wrapper.element.id).toBe("dc");
    expect(wrapper.attributes("data-testid")).toBe("dc");
    expect(wrapper.attributes("aria-label")).toBe("Deferred");
    expect(wrapper.classes()).toContain("mine");
    wrapper.unmount();
  });

  it("applies pt to the root", () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 1, {
      props: { pt: { root: { class: "from-pt", "data-pt": "yes" } } },
    });
    expect(wrapper.attributes("data-pt")).toBe("yes");
    expect(wrapper.classes()).toContain("from-pt");
    expect(wrapper.attributes("data-pc-name")).toBe("deferredcontent");
    expect(wrapper.attributes("data-pc-section")).toBe("root");
    wrapper.unmount();
  });

  it("honors ptOptions.mergeSections false for the instance pt", () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 1, {
      props: { pt: { root: { class: "mine" } }, ptOptions: { mergeSections: false } },
    });
    expect(wrapper.classes()).toContain("mine");
    wrapper.unmount();
  });

  it("accepts the inherited unstyled and dt props without leaking them to the DOM", () => {
    const wrapper = mountAt(VIEWPORT_HEIGHT + 1, {
      props: { unstyled: true, dt: { foo: "bar" } },
    });
    expect(wrapper.attributes("unstyled")).toBeUndefined();
    expect(wrapper.attributes("dt")).toBeUndefined();
    expect(wrapper.vm.$props).toMatchObject({ unstyled: true, dt: { foo: "bar" } });
    wrapper.unmount();
  });
});
