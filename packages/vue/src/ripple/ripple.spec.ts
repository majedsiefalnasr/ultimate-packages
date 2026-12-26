import { nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { setUltimateRipple, vueCoreStyleSheet } from "@ultimate/vue-core";
import { rippleDirective } from "./ripple";

beforeEach(() => {
  setUltimateRipple(true);
});

afterEach(() => {
  vi.useRealTimers();
  setUltimateRipple(false);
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

  it("keeps the u-ripple host class when a bound class changes", async () => {
    const wrapper = mount(
      {
        props: ["kind"],
        template: `<div :class="kind" v-ripple>Default</div>`,
      },
      { props: { kind: "a" }, global: { directives: { ripple: rippleDirective } } }
    );

    await wrapper.setProps({ kind: "b" });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["b", "u-ripple"]));
  });

  it("applies pt root attributes from the binding value to the ink", () => {
    const wrapper = mount(
      {
        template: `<div v-ripple="{ pt: { root: { class: 'from-pt', title: 't' } } }">Default</div>`,
      },
      { global: { directives: { ripple: rippleDirective } } }
    );
    const ink = wrapper.find(".u-ink");

    expect(ink.classes()).toEqual(expect.arrayContaining(["u-ink", "from-pt"]));
    expect(ink.attributes("title")).toBe("t");
    expect(ink.attributes("data-pc-name")).toBe("ripple");
    expect(ink.attributes("data-pc-section")).toBe("root");
  });

  it("uses the latest binding when ripple is enabled after an update", async () => {
    setUltimateRipple(false);
    const wrapper = mount(
      {
        props: ["title"],
        template: `<div v-ripple="{ pt: { root: { title } } }">Default</div>`,
      },
      { props: { title: "old" }, global: { directives: { ripple: rippleDirective } } }
    );

    await wrapper.setProps({ title: "new" });
    setUltimateRipple(true);
    await nextTick();
    expect(wrapper.find(".u-ink").attributes("title")).toBe("new");
    wrapper.unmount();
  });

  it("hands ptOptions to the pass-through resolver", () => {
    const merger = vi.fn((...all: (Record<string, unknown> | undefined)[]) =>
      Object.assign({ "data-merged": "yes" }, ...all)
    );
    const wrapper = mount(
      {
        data: () => ({ options: { pt: { root: {} }, ptOptions: { mergeProps: merger } } }),
        template: `<div v-ripple="options">Default</div>`,
      },
      { global: { directives: { ripple: rippleDirective } } }
    );

    expect(merger).toHaveBeenCalled();
    expect(wrapper.find(".u-ink").attributes("data-merged")).toBe("yes");
  });
});
