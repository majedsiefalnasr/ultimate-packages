import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { UCard } from "./index";

/** Phase 4 gap rows for ticket #250 (Vue). Row numbers follow the frozen card report. */
describe("UCard Phase 4 gap rows (#250)", () => {
  it("row 5: forwards class, style, id and native attributes to the root", () => {
    const wrapper = mount(UCard, {
      attrs: {
        id: "card-1",
        class: "mine",
        style: "width: 10rem",
        "aria-label": "Profile",
        "data-x": "1",
        role: "region",
      },
      slots: { content: "body" },
    });
    const root = wrapper.element as HTMLElement;
    expect(root.id).toBe("card-1");
    expect(root.style.width).toBe("10rem");
    expect(root.getAttribute("aria-label")).toBe("Profile");
    expect(root.getAttribute("data-x")).toBe("1");
    expect(root.getAttribute("role")).toBe("region");
    expect(root.classList.contains("u-card")).toBe(true);
    expect(root.classList.contains("mine")).toBe(true);
    expect(wrapper.findAll("[aria-label]").length).toBe(1);
  });

  it("row 7 and 8: pt sections and ptOptions reach the parts", () => {
    const wrapper = mount(UCard, {
      props: {
        pt: { root: { "data-r": "1" }, title: { "data-t": "1" } },
        ptOptions: { mergeSections: true },
      },
      slots: { title: "T", content: "body" },
    });
    expect(wrapper.attributes("data-r")).toBe("1");
    expect(wrapper.find(".u-card-title").attributes("data-t")).toBe("1");
  });

  it("row 7: every pt section reaches its part", () => {
    const wrapper = mount(UCard, {
      props: {
        pt: {
          header: { "data-s": "header" },
          body: { "data-s": "body" },
          caption: { "data-s": "caption" },
          title: { "data-s": "title" },
          subtitle: { "data-s": "subtitle" },
          content: { "data-s": "content" },
          footer: { "data-s": "footer" },
        },
      },
      slots: { header: "H", title: "T", subtitle: "S", content: "C", footer: "F" },
    });
    for (const name of ["header", "body", "caption", "title", "subtitle", "content", "footer"]) {
      expect(wrapper.find(`.u-card-${name}`).attributes("data-s")).toBe(name);
    }
  });

  it("row 9: unstyled drops the component classes", () => {
    const wrapper = mount(UCard, {
      props: { unstyled: true },
      attrs: { class: "mine" },
      slots: { title: "T", content: "body" },
    });
    expect(wrapper.classes()).toContain("mine");
    expect(wrapper.classes()).not.toContain("u-card");
    expect(wrapper.find(".u-card-title").exists()).toBe(false);
  });

  it("row 10: a per-instance dt is accepted", () => {
    const wrapper = mount(UCard, {
      props: { dt: { body: { padding: "3rem" } } },
      slots: { content: "body" },
    });
    expect(wrapper.vm.$props.dt).toEqual({ body: { padding: "3rem" } });
    expect(wrapper.classes()).toContain("u-card");
  });
});
