import { describe, it, expect, vi } from "vitest";
import { nextTick } from "vue";
import { mount } from "@vue/test-utils";
import { UInplace } from "./index";

describe("UInplace", () => {
  it("renders the display slot when inactive", () => {
    const wrapper = mount(UInplace, {
      slots: { display: "Click to edit", content: '<input class="editor" />' },
    });
    expect(wrapper.find(".u-inplace-display").text()).toBe("Click to edit");
    expect(wrapper.find(".editor").exists()).toBe(false);
  });

  it("activates and shows the content slot on click", async () => {
    const wrapper = mount(UInplace, {
      slots: { display: "Click to edit", content: '<input class="editor" />' },
    });
    await wrapper.find(".u-inplace-display").trigger("click");
    expect(wrapper.find(".editor").exists()).toBe(true);
  });

  it("activates on Enter keydown", async () => {
    const wrapper = mount(UInplace, {
      slots: { display: "Click to edit", content: '<input class="editor" />' },
    });
    await wrapper.find(".u-inplace-display").trigger("keydown.enter");
    expect(wrapper.find(".editor").exists()).toBe(true);
  });

  it("invokes closeCallback from the content slot to deactivate", async () => {
    const wrapper = mount(UInplace, {
      props: { active: true },
      slots: {
        display: "Click to edit",
        content: `<template #content="{ closeCallback }"><button class="close" @click="closeCallback">Close</button></template>`,
      },
    });
    expect(wrapper.find(".close").exists()).toBe(true);
    await wrapper.find(".close").trigger("click");
    expect(wrapper.find(".u-inplace-display").exists()).toBe(true);
  });

  it("does not activate when disabled", async () => {
    const wrapper = mount(UInplace, {
      props: { disabled: true },
      slots: { display: "Click to edit", content: '<input class="editor" />' },
    });
    await wrapper.find(".u-inplace-display").trigger("click");
    expect(wrapper.find(".editor").exists()).toBe(false);
  });

  it("emits open, close, and update:active", async () => {
    const wrapper = mount(UInplace, {
      slots: {
        display: "Click to edit",
        content: `<template #content="{ closeCallback }"><button class="close" @click="closeCallback">Close</button></template>`,
      },
    });
    await wrapper.find(".u-inplace-display").trigger("click");
    expect(wrapper.emitted("open")).toHaveLength(1);
    expect(wrapper.emitted("update:active")?.[0]).toEqual([true]);
    await wrapper.find(".close").trigger("click");
    expect(wrapper.emitted("close")).toHaveLength(1);
    expect(wrapper.emitted("update:active")?.[1]).toEqual([false]);
  });

  it("applies displayProps to the display trigger", () => {
    const wrapper = mount(UInplace, {
      props: { displayProps: { "aria-label": "Edit value", tabindex: -1 } },
      slots: { display: "Click to edit", content: '<input class="editor" />' },
    });
    const display = wrapper.find(".u-inplace-display");
    expect(display.attributes("aria-label")).toBe("Edit value");
    expect(display.attributes("tabindex")).toBe("-1");
  });

  it("returns focus to the display element after close", async () => {
    const wrapper = mount(UInplace, {
      attachTo: document.body,
      props: { active: true },
      slots: {
        display: "Click to edit",
        content: `<template #content="{ closeCallback }"><button class="close" @click="closeCallback">Close</button></template>`,
      },
    });
    await wrapper.find(".close").trigger("click");
    await nextTick();
    const display = wrapper.find(".u-inplace-display").element as HTMLElement;
    expect(document.activeElement).toBe(display);
    wrapper.unmount();
  });

  it("forwards consumer attrs, pt, ptOptions, unstyled and scoped dt", async () => {
    const wrapper = mount(UInplace, {
      attrs: { id: "my-inplace", class: "custom-inplace", style: "color: red", "data-extra": "x" },
      props: {
        pt: {
          root: { "data-test-root": "1" },
          display: { "data-test-display": "2" },
          content: { "data-test-content": "3" },
        },
        ptOptions: { mergeProps: true },
        dt: { padding: "1rem" },
      },
      slots: {
        display: "Click to edit",
        content: `<template #content="{ closeCallback }"><button class="close" @click="closeCallback">Close</button></template>`,
      },
    });
    expect(wrapper.attributes("id")).toBe("my-inplace");
    expect(wrapper.classes()).toContain("u-inplace");
    expect(wrapper.classes()).toContain("custom-inplace");
    expect(wrapper.attributes("style")).toContain("color: red");
    expect(wrapper.attributes("data-extra")).toBe("x");
    expect(wrapper.attributes("data-test-root")).toBe("1");
    expect(wrapper.attributes("data-pc-name")).toBe("inplace");
    expect(
      Array.from((wrapper.element as HTMLElement).attributes).some((attr) =>
        attr.name.startsWith("pc")
      )
    ).toBe(true);

    const display = wrapper.find(".u-inplace-display");
    expect(display.attributes("data-test-display")).toBe("2");
    expect(display.attributes("data-pc-section")).toBe("display");

    await display.trigger("click");
    const content = wrapper.find(".u-inplace-content");
    expect(content.attributes("data-test-content")).toBe("3");
    expect(content.attributes("data-pc-section")).toBe("content");

    await wrapper.setProps({ unstyled: true });
    expect(wrapper.classes()).not.toContain("u-inplace");
    expect(wrapper.find("[data-pc-section='content']").classes()).not.toContain(
      "u-inplace-content"
    );

    vi.restoreAllMocks();
  });
});
