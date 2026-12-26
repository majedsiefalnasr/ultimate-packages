import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { Theme } from "@ultimate/uix-styled";
import { UProgressSpinner } from "./index";

describe("UProgressSpinner", () => {
  it("renders an svg with role=progressbar and aria-busy", () => {
    const wrapper = mount(UProgressSpinner);
    const root = wrapper.find(".u-progress-spinner");
    expect(root.attributes("role")).toBe("progressbar");
    expect(root.attributes("aria-busy")).toBe("true");
    expect(wrapper.find("svg.u-progress-spinner-spin").exists()).toBe(true);
  });

  it("applies a custom stroke width and fill to the circle", () => {
    const wrapper = mount(UProgressSpinner, { props: { strokeWidth: "4", fill: "red" } });
    const circle = wrapper.find("circle");
    expect(circle.attributes("stroke-width")).toBe("4");
    expect(circle.attributes("fill")).toBe("red");
  });

  it("applies a custom animation duration to the svg style", () => {
    const wrapper = mount(UProgressSpinner, { props: { animationDuration: "4s" } });
    expect(wrapper.find("svg").attributes("style")).toContain("animation-duration: 4s");
  });

  it("sets aria-label when ariaLabel is provided", () => {
    const wrapper = mount(UProgressSpinner, { props: { ariaLabel: "Loading" } });
    expect(wrapper.find(".u-progress-spinner").attributes("aria-label")).toBe("Loading");
  });

  it("forwards accessible naming attributes to the root (row 5)", () => {
    const labelled = mount(UProgressSpinner, { attrs: { "aria-label": "Saving" } });
    expect(labelled.attributes("aria-label")).toBe("Saving");

    const labelledBy = mount(UProgressSpinner, { attrs: { "aria-labelledby": "status-id" } });
    expect(labelledBy.attributes("aria-labelledby")).toBe("status-id");

    const viaPt = mount(UProgressSpinner, {
      props: { pt: { root: { "aria-label": "Loading via pt" } } },
    });
    expect(viaPt.attributes("aria-label")).toBe("Loading via pt");
  });

  it("passes root id, class, style, and rest attributes through to the root (row 6)", () => {
    const wrapper = mount(UProgressSpinner, {
      attrs: { id: "spinner-1", class: "mine", style: "width: 48px;", "data-testid": "ps" },
    });
    expect(wrapper.element.tagName).toBe("DIV");
    expect(wrapper.attributes("id")).toBe("spinner-1");
    expect(wrapper.classes()).toContain("u-progress-spinner");
    expect(wrapper.classes()).toContain("mine");
    expect((wrapper.element as HTMLElement).style.width).toBe("48px");
    expect(wrapper.attributes("data-testid")).toBe("ps");
  });

  it("binds pt sections for root, spin, and circle (row 11)", () => {
    const wrapper = mount(UProgressSpinner, {
      props: {
        pt: {
          root: { "data-part": "root", class: "pt-root" },
          spin: { "data-part": "spin", class: "pt-spin" },
          circle: { "data-part": "circle", class: "pt-circle" },
        },
      },
    });
    expect(wrapper.attributes("data-part")).toBe("root");
    expect(wrapper.classes()).toContain("pt-root");
    expect(wrapper.classes()).toContain("u-progress-spinner");
    const svg = wrapper.find("svg");
    expect(svg.attributes("data-part")).toBe("spin");
    expect(svg.classes()).toContain("pt-spin");
    expect(svg.classes()).toContain("u-progress-spinner-spin");
    const circle = wrapper.find("circle");
    expect(circle.attributes("data-part")).toBe("circle");
    expect(circle.classes()).toContain("pt-circle");
    expect(circle.classes()).toContain("u-progress-spinner-circle");
  });

  it("passes ptOptions to the pass-through resolver (row 12)", () => {
    let called = false;
    const merge = (...objs: Record<string, unknown>[]) => {
      called = true;
      return Object.assign({}, ...objs, { "data-merged": "yes" });
    };
    const wrapper = mount(UProgressSpinner, {
      props: {
        pt: { root: { "data-part": "root" } },
        ptOptions: { mergeProps: merge },
      },
      attrs: { "data-extra": "1" },
    });
    expect(called).toBe(true);
    expect(wrapper.attributes("data-part")).toBe("root");
    expect(wrapper.attributes("data-extra")).toBe("1");
    expect(wrapper.attributes("data-merged")).toBe("yes");
  });

  it("drops Ultimate classes in unstyled mode (row 13)", () => {
    const wrapper = mount(UProgressSpinner, { props: { unstyled: true } });
    expect(wrapper.classes()).not.toContain("u-progress-spinner");
    expect(wrapper.find("svg").classes()).not.toContain("u-progress-spinner-spin");
    expect(wrapper.find("circle").classes()).not.toContain("u-progress-spinner-circle");
  });

  it("scopes dt design tokens to the instance (row 14)", () => {
    Theme.setTheme({
      preset: { components: { progressspinner: { colorOne: "#d62d20" } } },
      options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
    });
    const wrapper = mount(UProgressSpinner, {
      props: { dt: { colorOne: "rebeccapurple" } },
    });
    const [attr] = wrapper.element
      .getAttributeNames()
      .filter((name: string) => name.startsWith("pc"));
    expect(attr).toBeTruthy();
    const scoped = document.head.querySelector(`style[data-u-style="${attr}-progressspinner"]`);
    expect(scoped?.textContent).toContain(
      `[${attr}]{--u-progressspinner-color-one:rebeccapurple;}`
    );
    wrapper.unmount();
    expect(document.head.querySelector(`style[data-u-style="${attr}-progressspinner"]`)).toBeNull();
  });
});
