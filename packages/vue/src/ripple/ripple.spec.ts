import { nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { setUltimateRipple, vueCoreStyleSheet } from "@ultimate/vue-core";
import { rippleDirective } from "./ripple";

afterEach(() => {
  vi.useRealTimers();
  setUltimateRipple(true);
  vueCoreStyleSheet.clear();
  document.head.querySelectorAll("style").forEach((el) => el.remove());
});

describe("v-ripple", () => {
  it("creates an ink element with markers on mount and registers structural CSS", () => {
    const wrapper = mount(
      { template: `<div class="card" v-ripple>Default</div>` },
      { global: { directives: { ripple: rippleDirective } } }
    );
    const card = wrapper.find(".card");
    const ink = wrapper.find(".u-ink");

    expect(card.classes()).toContain("u-ripple");
    expect(card.attributes("data-u-ripple")).toBe("true");
    expect(ink.exists()).toBe(true);
    expect(ink.attributes("role")).toBe("presentation");
    expect(ink.attributes("aria-hidden")).toBe("true");
    expect(ink.attributes("data-u-ink")).toBe("true");
    expect(ink.attributes("data-u-ink-active")).toBe("false");
    expect(ink.attributes("data-uc-name")).toBe("ripple");

    expect(vueCoreStyleSheet.has("ripple")).toBe(true);
    expect(vueCoreStyleSheet.getStyles().get("ripple")?.css).toContain(".u-ink");
  });

  it("activates the ink element on mousedown and clears on animationend", async () => {
    const wrapper = mount(
      { template: `<div class="card" v-ripple>Default</div>` },
      { global: { directives: { ripple: rippleDirective } } }
    );
    const ink = wrapper.find(".u-ink");
    await wrapper.find(".card").trigger("mousedown");

    expect(ink.classes()).toContain("u-ink-active");
    expect(ink.attributes("data-u-ink-active")).toBe("true");

    ink.element.dispatchEvent(new Event("animationend"));
    expect(ink.classes()).not.toContain("u-ink-active");
    expect(ink.attributes("data-u-ink-active")).toBe("false");
  });

  it("clears active ink after 401ms timeout fallback", async () => {
    vi.useFakeTimers();
    const wrapper = mount(
      { template: `<div class="card" v-ripple>Default</div>` },
      { global: { directives: { ripple: rippleDirective } } }
    );
    const ink = wrapper.find(".u-ink");
    await wrapper.find(".card").trigger("mousedown");
    expect(ink.classes()).toContain("u-ink-active");

    vi.advanceTimersByTime(401);
    expect(ink.classes()).not.toContain("u-ink-active");
    expect(ink.attributes("data-u-ink-active")).toBe("false");
  });

  it("respects global ultimateConfig.ripple on mount and runtime toggle", async () => {
    setUltimateRipple(false);
    const wrapper = mount(
      { template: `<div class="card" v-ripple>Default</div>` },
      { global: { directives: { ripple: rippleDirective } } }
    );
    expect(wrapper.find(".u-ink").exists()).toBe(false);
    expect(wrapper.find(".card").attributes("data-u-ripple")).toBeUndefined();

    setUltimateRipple(true);
    await nextTick();
    expect(wrapper.find(".u-ink").exists()).toBe(true);
    expect(wrapper.find(".card").attributes("data-u-ripple")).toBe("true");

    setUltimateRipple(false);
    await nextTick();
    expect(wrapper.find(".u-ink").exists()).toBe(false);
    expect(wrapper.find(".card").attributes("data-u-ripple")).toBeUndefined();
  });

  it("removes the ink element and host markers on unmount", () => {
    const wrapper = mount(
      { template: `<div class="card" v-ripple>Default</div>` },
      { global: { directives: { ripple: rippleDirective } } }
    );
    wrapper.unmount();
    expect(document.querySelector(".u-ink")).toBeNull();
  });
});
