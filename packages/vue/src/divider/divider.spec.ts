import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { UDivider } from "./index";

describe("UDivider", () => {
  it("renders default slot content", () => {
    const wrapper = mount(UDivider, { slots: { default: "OR" } });
    expect(wrapper.find(".u-divider-content").text()).toBe("OR");
  });

  it("defaults to horizontal layout", () => {
    const wrapper = mount(UDivider);
    const root = wrapper.find(".u-divider");
    expect(root.classes()).toContain("u-divider-horizontal");
    expect(root.attributes("aria-orientation")).toBe("horizontal");
    expect(root.attributes("role")).toBe("separator");
  });

  it("applies vertical layout when specified", () => {
    const wrapper = mount(UDivider, { props: { layout: "vertical" } });
    const root = wrapper.find(".u-divider");
    expect(root.classes()).toContain("u-divider-vertical");
    expect(root.attributes("aria-orientation")).toBe("vertical");
  });

  it("does not render a content wrapper without a default slot", () => {
    const wrapper = mount(UDivider);
    expect(wrapper.find(".u-divider-content").exists()).toBe(false);
  });

  it("row 3: type defaults to solid and renders dashed and dotted variants", () => {
    expect(mount(UDivider).classes()).toContain("u-divider-solid");
    expect(mount(UDivider, { props: { type: "dashed" } }).classes()).toContain("u-divider-dashed");
    expect(mount(UDivider, { props: { type: "dotted" } }).classes()).toContain("u-divider-dotted");
  });

  it("row 4: horizontal and vertical align map to start, center and end", () => {
    const left = mount(UDivider, { props: { align: "left" } });
    expect(left.classes()).toContain("u-divider-left");
    expect((left.element as HTMLElement).style.justifyContent).toBe("flex-start");
    const right = mount(UDivider, { props: { align: "right" } });
    expect((right.element as HTMLElement).style.justifyContent).toBe("flex-end");
    expect((mount(UDivider).element as HTMLElement).style.justifyContent).toBe("center");
    const top = mount(UDivider, { props: { layout: "vertical", align: "top" } });
    expect((top.element as HTMLElement).style.alignItems).toBe("flex-start");
    const bottom = mount(UDivider, { props: { layout: "vertical", align: "bottom" } });
    expect((bottom.element as HTMLElement).style.alignItems).toBe("flex-end");
    const centered = mount(UDivider, { props: { layout: "vertical" } });
    expect((centered.element as HTMLElement).style.alignItems).toBe("center");
    expect(centered.classes()).toContain("u-divider-center");
    expect(centered.attributes("data-p")).toBe("vertical solid");
  });

  it("row 7: class, style and native attributes reach the root", () => {
    const wrapper = mount(UDivider, {
      attrs: { class: "mine", style: "width: 10rem", id: "d1", "aria-label": "Or" },
    });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["mine", "u-divider"]));
    expect((wrapper.element as HTMLElement).style.width).toBe("10rem");
    expect(wrapper.attributes("id")).toBe("d1");
    expect(wrapper.attributes("aria-label")).toBe("Or");
  });

  it("row 10 and 14: pt root and content sections and ptOptions reach the parts", () => {
    const wrapper = mount(UDivider, {
      props: {
        pt: { root: { "data-r": "1" }, content: { "data-c": "1" } },
        ptOptions: { mergeSections: true },
      },
      slots: { default: "OR" },
    });
    expect(wrapper.attributes("data-r")).toBe("1");
    expect(wrapper.find(".u-divider-content").attributes("data-c")).toBe("1");
  });

  it("row 11: unstyled drops the component classes", () => {
    const wrapper = mount(UDivider, { props: { unstyled: true }, slots: { default: "OR" } });
    expect(wrapper.classes()).not.toContain("u-divider");
    expect(wrapper.find(".u-divider-content").exists()).toBe(false);
  });

  it("row 12: a scoped dt prop is accepted", () => {
    const wrapper = mount(UDivider, { props: { dt: { horizontal: { margin: "3rem 0" } } } });
    expect(wrapper.classes()).toContain("u-divider");
  });
});
