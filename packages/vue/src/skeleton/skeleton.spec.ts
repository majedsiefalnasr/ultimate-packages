import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { USkeleton } from "./index";

describe("USkeleton", () => {
  it("renders with default rectangle shape and wave animation classes", () => {
    const wrapper = mount(USkeleton);
    const root = wrapper.find(".u-skeleton");
    expect(root.exists()).toBe(true);
    expect(root.classes()).not.toContain("u-skeleton-circle");
    expect(root.classes()).toContain("u-skeleton-wave");
  });

  it("applies circle shape class", () => {
    const wrapper = mount(USkeleton, { props: { shape: "circle" } });
    expect(wrapper.find(".u-skeleton").classes()).toContain("u-skeleton-circle");
  });

  it("defaults to 100% width and 1rem height", () => {
    const wrapper = mount(USkeleton);
    const root = wrapper.find(".u-skeleton");
    expect((root.element as HTMLElement).style.width).toBe("100%");
    expect((root.element as HTMLElement).style.height).toBe("1rem");
  });

  it("applies custom width/height", () => {
    const wrapper = mount(USkeleton, { props: { width: "10rem", height: "2rem" } });
    const root = wrapper.find(".u-skeleton");
    expect((root.element as HTMLElement).style.width).toBe("10rem");
    expect((root.element as HTMLElement).style.height).toBe("2rem");
  });

  it("size overrides width/height for a square/circle skeleton", () => {
    const wrapper = mount(USkeleton, { props: { shape: "circle", size: "4rem" } });
    const root = wrapper.find(".u-skeleton");
    expect((root.element as HTMLElement).style.width).toBe("4rem");
    expect((root.element as HTMLElement).style.height).toBe("4rem");
  });

  it("has no animation class when animation is none", () => {
    const wrapper = mount(USkeleton, { props: { animation: "none" } });
    expect(wrapper.find(".u-skeleton").classes()).not.toContain("u-skeleton-wave");
  });

  it("is aria-hidden", () => {
    const wrapper = mount(USkeleton);
    expect(wrapper.find(".u-skeleton").attributes("aria-hidden")).toBe("true");
  });

  it("row 8: id, class, style and data attributes reach the root", () => {
    const el = mount(USkeleton, {
      attrs: { id: "sk", class: "mine", style: "margin: 1px", "data-x": "1" },
    }).element as HTMLElement;
    expect(el.id).toBe("sk");
    expect(el.classList).toContain("mine");
    expect(el.classList).toContain("u-skeleton");
    expect(el.style.margin).toBe("1px");
    expect(el.style.height).toBe("1rem");
    expect(el.dataset.x).toBe("1");
  });

  it("row 11: pt reaches the root", () => {
    const el = mount(USkeleton, {
      props: {
        pt: { root: { "data-r": "1", class: "from-pt" } },
      },
    }).element as HTMLElement;
    expect(el.getAttribute("data-r")).toBe("1");
    expect(el.classList).toContain("from-pt");
    expect(el.classList).toContain("u-skeleton");
  });

  it("row 12: uses the custom ptOptions.mergeProps result instead of pt.root", () => {
    const el = mount(USkeleton, {
      props: {
        pt: { root: { "data-r": "1" } },
        ptOptions: { mergeProps: () => ({ "data-merged": "1" }) },
      },
    }).element as HTMLElement;
    expect(el.getAttribute("data-merged")).toBe("1");
    expect(el.hasAttribute("data-r")).toBe(false);
  });

  it("row 13: unstyled drops the component classes and keeps sizing", () => {
    const el = mount(USkeleton, { props: { unstyled: true } }).element as HTMLElement;
    expect(el.getAttribute("class") || "").toBe("");
    expect(el.style.height).toBe("1rem");
  });

  it("row 14: a per-instance dt scopes its tokens to the root", () => {
    const el = mount(USkeleton, { props: { dt: { border: { radius: "9px" } } } })
      .element as HTMLElement;
    const attr = el.getAttributeNames().find((name) => name.startsWith("pc"));
    const scoped = document.head.querySelector(`style[data-u-style="${attr}-skeleton"]`);
    expect(scoped?.textContent).toContain(`[${attr}]{--u-skeleton-border-radius:9px;}`);
  });
});
