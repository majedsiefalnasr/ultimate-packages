import { describe, it, expect, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createSSRApp, defineComponent, h, KeepAlive, ref } from "vue";
import { renderToString } from "vue/server-renderer";
import { UBlockUI } from "./index";

describe("UBlockUI", () => {
  it("renders its slotted content and no mask when not blocked", () => {
    const wrapper = mount(UBlockUI, { slots: { default: "<p>content</p>" } });
    expect(wrapper.text()).toContain("content");
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
  });

  it("renders a mask when blocked is true", () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true } });
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(true);
  });

  it("toggles the mask visibility when blocked changes", async () => {
    const wrapper = mount(UBlockUI, { props: { blocked: false } });
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);

    await wrapper.setProps({ blocked: true });
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(true);

    await wrapper.setProps({ blocked: false });
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
  });

  it("sets aria-busy reflecting blocked", () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true } });
    expect(wrapper.attributes("aria-busy")).toBe("true");
  });

  it("applies the fullScreen document mask class", async () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true, fullScreen: true } });
    await wrapper.vm.$nextTick();
    expect(document.querySelector(".u-blockui-mask-document")?.parentElement).toBe(document.body);
    wrapper.unmount();
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("moves the full-screen mask to body and back, and renders it in place on the server (#346)", async () => {
    // Attached, so the in-place mask is still reachable through `document`.
    const wrapper = mount(UBlockUI, {
      props: { blocked: true, fullScreen: true },
      attachTo: document.body,
    });
    await wrapper.vm.$nextTick();
    const mask = () => document.querySelector(".u-blockui-mask");
    expect(mask()?.parentElement).toBe(document.body);
    await wrapper.setProps({ fullScreen: false });
    expect(mask()?.parentElement).toBe(wrapper.element);
    wrapper.unmount();
    const html = await renderToString(createSSRApp(UBlockUI, { blocked: true, fullScreen: true }));
    expect(html).toContain("u-blockui-mask-document");
  });

  it("emits blocked and unblocked as blocked toggles", async () => {
    const wrapper = mount(UBlockUI, { props: { blocked: false } });
    await wrapper.setProps({ blocked: true });
    expect(wrapper.emitted("blocked")).toHaveLength(1);

    await wrapper.setProps({ blocked: false });
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("unblocked")).toHaveLength(1);
  });

  it("layers the mask on the modal base and clears it when removed (row 4)", async () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true, baseZIndex: 10 } });
    await wrapper.vm.$nextTick();
    const mask = wrapper.find(".u-blockui-mask").element as HTMLElement;
    expect(Number(mask.style.zIndex)).toBeGreaterThan(10);
    await wrapper.setProps({ blocked: false });
    await wrapper.vm.$nextTick();
    expect(mask.style.zIndex).toBe("");
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
  });

  it("uses the 1100 modal base when baseZIndex is 0, none without autoZIndex (row 4)", async () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true } });
    await wrapper.vm.$nextTick();
    expect(
      Number((wrapper.find(".u-blockui-mask").element as HTMLElement).style.zIndex)
    ).toBeGreaterThanOrEqual(1100);
    const off = mount(UBlockUI, { props: { blocked: true, autoZIndex: false } });
    await off.vm.$nextTick();
    expect((off.find(".u-blockui-mask").element as HTMLElement).style.zIndex).toBe("");
  });

  it("renders the mask from block()/unblock() and returns the root from getElement() (row 6)", async () => {
    const wrapper = mount(UBlockUI);
    const api = wrapper.vm as unknown as {
      block(): void;
      unblock(): void;
      getElement(): HTMLElement;
    };
    expect(api.getElement()).toBe(wrapper.element);
    api.block();
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(true);
    expect(wrapper.emitted("blocked")).toHaveLength(1);
    api.unblock();
    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
    expect(wrapper.emitted("unblocked")).toHaveLength(1);
  });

  it("keeps the mask until animationend, then removes it (row 8)", async () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true } });
    await wrapper.vm.$nextTick();
    const mask = wrapper.find(".u-blockui-mask").element as HTMLElement;
    const spy = vi
      .spyOn(window, "getComputedStyle")
      .mockReturnValue({ animationDuration: "0.15s" } as CSSStyleDeclaration);
    await wrapper.setProps({ blocked: false });
    await wrapper.vm.$nextTick();
    expect(mask.className).toContain("u-overlay-mask-leave-active");
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(true);
    mask.dispatchEvent(new Event("animationend"));
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
    spy.mockRestore();
  });

  it("removes the mask after the fallback timer if animationend never fires (row 8)", async () => {
    vi.useFakeTimers();
    try {
      const wrapper = mount(UBlockUI, { props: { blocked: true } });
      await wrapper.vm.$nextTick();
      const spy = vi
        .spyOn(window, "getComputedStyle")
        .mockReturnValue({ animationDuration: "0.15s" } as CSSStyleDeclaration);
      await wrapper.setProps({ blocked: false });
      await wrapper.vm.$nextTick();
      expect(wrapper.find(".u-blockui-mask").exists()).toBe(true);
      vi.advanceTimersByTime(300);
      await wrapper.vm.$nextTick();
      expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
      spy.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });

  it("blurs the focused element when fullScreen blocks and restores it after (row 10)", async () => {
    const button = document.createElement("button");
    document.body.appendChild(button);
    try {
      button.focus();
      const wrapper = mount(UBlockUI, { props: { fullScreen: true } });
      await wrapper.setProps({ blocked: true });
      expect(document.activeElement).not.toBe(button);
      await wrapper.setProps({ blocked: false });
      expect(document.activeElement).toBe(button);
    } finally {
      button.remove();
    }
  });

  it("forwards native attributes, class and style to the root (row 12)", () => {
    const wrapper = mount(UBlockUI, {
      attrs: { id: "x", "data-foo": "1", class: "mine", style: "height: 50px" },
    });
    expect(wrapper.attributes("id")).toBe("x");
    expect(wrapper.attributes("data-foo")).toBe("1");
    expect(wrapper.classes()).toContain("mine");
    expect((wrapper.element as HTMLElement).style.height).toBe("50px");
  });

  it("maps pt sections onto the root and the mask (rows 14, 15)", () => {
    const wrapper = mount(UBlockUI, {
      props: { blocked: true, pt: { root: { "data-pt": "r" }, mask: { "data-pt": "m" } } },
    });
    expect(wrapper.attributes("data-pt")).toBe("r");
    expect(wrapper.find(".u-blockui-mask").attributes("data-pt")).toBe("m");
  });

  it("drops Ultimate's classes when unstyled (rows 16, 17)", () => {
    const wrapper = mount(UBlockUI, { props: { blocked: true, unstyled: true } });
    expect(wrapper.find(".u-blockui-container").exists()).toBe(false);
    expect(wrapper.find(".u-blockui-mask").exists()).toBe(false);
  });

  it("hands ptOptions to the pass-through resolver (row 15)", () => {
    const merge = vi.fn((_global: unknown, self: unknown, datasets: unknown) => ({
      ...(self as object),
      ...(datasets as object),
      "data-merged": "yes",
    }));
    const wrapper = mount(UBlockUI, {
      props: { pt: { root: { "data-part": "root" } }, ptOptions: { mergeProps: merge } },
    });
    expect(merge).toHaveBeenCalled();
    expect(wrapper.attributes("data-merged")).toBe("yes");
    expect(wrapper.attributes("data-part")).toBe("root");
  });

  it("scopes a per-instance dt to the root (row 17)", async () => {
    const wrapper = mount(UBlockUI, { props: { dt: { mask: { background: "red" } } } });
    await wrapper.vm.$nextTick();
    const scoped = Array.from((wrapper.element as HTMLElement).attributes).some((a) =>
      /^pc/.test(a.name)
    );
    expect(scoped).toBe(true);
  });
});

describe("UBlockUI unblocked timing (#248)", () => {
  it("emits unblocked after the mask has left the DOM", async () => {
    const seen: boolean[] = [];
    const wrapper = mount(UBlockUI, {
      props: {
        blocked: true,
        onUnblocked: () => seen.push(wrapper.find(".u-blockui-mask").exists()),
      },
    });
    await wrapper.setProps({ blocked: false });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(seen).toEqual([false]);
  });
});

describe("UBlockUI under KeepAlive (#346)", () => {
  it("takes the full-screen mask off body while the view is deactivated", async () => {
    const Host = defineComponent({
      props: { show: Boolean },
      render() {
        return h(KeepAlive, null, {
          default: () => (this.show ? h(UBlockUI, { blocked: true, fullScreen: true }) : null),
        });
      },
    });
    const wrapper = mount(Host, { props: { show: true }, attachTo: document.body });
    await wrapper.vm.$nextTick();
    const onBody = () => document.querySelector("body > .u-blockui-mask");
    expect(onBody()).not.toBeNull();
    await wrapper.setProps({ show: false });
    expect(onBody()).toBeNull();
    await wrapper.setProps({ show: true });
    expect(onBody()).not.toBeNull();
    wrapper.unmount();
  });

  // A cached view holding a full-screen UBlockUI that `blocked` mounts on demand.
  function cachedView() {
    const blocked = ref(false);
    const View = defineComponent({
      render: () =>
        h("div", blocked.value ? [h(UBlockUI, { blocked: true, fullScreen: true })] : []),
    });
    const Host = defineComponent({
      props: { show: Boolean },
      render() {
        return h(KeepAlive, null, { default: () => (this.show ? h(View) : null) });
      },
    });
    const wrapper = mount(Host, { props: { show: true }, attachTo: document.body });
    return { blocked, wrapper };
  }
  const onBody = () => document.querySelector("body > .u-blockui-mask");
  const locked = () => document.body.classList.contains("u-overflow-hidden");

  it("releases the scroll lock while deactivated and takes it again on activation", async () => {
    const { blocked, wrapper } = cachedView();
    blocked.value = true;
    await flushPromises();
    expect(locked()).toBe(true);
    await wrapper.setProps({ show: false });
    expect(locked()).toBe(false);
    await wrapper.setProps({ show: true });
    expect(locked()).toBe(true);
    wrapper.unmount();
    expect(locked()).toBe(false);
  });

  it("neither moves to body, locks nor blurs when first mounted in a deactivated view", async () => {
    const input = document.body.appendChild(document.createElement("input"));
    const { blocked, wrapper } = cachedView();
    await wrapper.setProps({ show: false });
    input.focus();
    blocked.value = true;
    await flushPromises();
    expect(onBody()).toBeNull();
    expect(locked()).toBe(false);
    expect(document.activeElement).toBe(input);
    await wrapper.setProps({ show: true });
    expect(onBody()).not.toBeNull();
    expect(locked()).toBe(true);
    wrapper.unmount();
    input.remove();
  });
});
