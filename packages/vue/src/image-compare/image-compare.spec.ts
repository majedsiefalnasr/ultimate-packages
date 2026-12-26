import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { UImageCompare } from "./index";
import { Theme } from "@ultimate/uix-styled";

describe("UImageCompare", () => {
  it("renders left and right slot content", () => {
    const wrapper = mount(UImageCompare, {
      slots: {
        left: '<img alt="left" src="left.png" />',
        right: '<img alt="right" src="right.png" />',
      },
    });
    const images = wrapper.findAll("img");
    expect(images).toHaveLength(2);
    expect(images[0].attributes("alt")).toBe("left");
    expect(images[1].attributes("alt")).toBe("right");
  });

  it("renders a range slider defaulting to 50", () => {
    const wrapper = mount(UImageCompare);
    const slider = wrapper.find("input[type='range']");
    expect(slider.exists()).toBe(true);
    expect((slider.element as HTMLInputElement).value).toBe("50");
  });

  it("writes the slider value to the scope property and leaves clipping to the stylesheet", async () => {
    const wrapper = mount(UImageCompare, {
      slots: {
        left: '<img src="left.png" />',
        right: '<img src="right.png" />',
      },
    });
    const slider = wrapper.find("input[type='range']");
    (slider.element as HTMLInputElement).value = "30";
    await slider.trigger("input");
    const rightWrapper = wrapper.find("span");
    expect(
      (rightWrapper.element as HTMLElement).style.getPropertyValue("--u-imagecompare-scope-x")
    ).toBe("30%");
    // An inline clip-path would override the `:dir(rtl)` rule.
    expect((rightWrapper.element as HTMLElement).style.clipPath).toBe("");
  });

  it("preserves the reveal with a custom prefix and after a mounted theme change", async () => {
    const previous = Theme.getTheme()?.options;
    Theme.setOptions({ ...previous, prefix: "x" });
    try {
      const wrapper = mount(UImageCompare);
      await wrapper.find("input").setValue("30");
      const reveal = wrapper.find("span").element;
      expect(reveal.style.getPropertyValue("--x-imagecompare-scope-x")).toBe("30%");
      Theme.setOptions({ ...previous, prefix: "y" });
      expect(wrapper.find("input").element.value).toBe("30");
      expect(reveal.style.getPropertyValue("--y-imagecompare-scope-x")).toBe("30%");
      expect(reveal.style.getPropertyValue("--x-imagecompare-scope-x")).toBe("");
      wrapper.unmount();
      Theme.setOptions({ ...previous, prefix: "z" });
      expect(reveal.style.getPropertyValue("--z-imagecompare-scope-x")).toBe("");
    } finally {
      Theme.setOptions({ ...previous, prefix: previous?.prefix ?? "u" });
    }
  });

  it("keeps the slider and reveal aligned when root attributes change", async () => {
    const wrapper = mount(UImageCompare, { attrs: { dir: "ltr" } });
    const slider = wrapper.find("input");
    await slider.setValue("30");
    await wrapper.setProps({ dir: "rtl", ariaLabel: "Updated comparison" });
    expect(wrapper.attributes("dir")).toBe("rtl");
    expect(slider.element.value).toBe("30");
    expect(wrapper.find("span").element.style.getPropertyValue("--u-imagecompare-scope-x")).toBe(
      "30%"
    );
    wrapper.unmount();
  });

  it("sets aria attributes from props", () => {
    const wrapper = mount(UImageCompare, { props: { ariaLabel: "Compare", tabindex: 0 } });
    const root = wrapper.find(".u-image-compare");
    expect(root.attributes("aria-label")).toBe("Compare");
    expect(root.attributes("tabindex")).toBe("0");
  });

  it("forwards consumer attributes to the root element", () => {
    const wrapper = mount(UImageCompare, {
      attrs: { id: "comparison", title: "Image comparison" },
    });
    const root = wrapper.find(".u-image-compare");
    expect(root.attributes("id")).toBe("comparison");
    expect(root.attributes("title")).toBe("Image comparison");
  });

  it("applies the root and slider pt sections", () => {
    const wrapper = mount(UImageCompare, {
      props: {
        pt: { root: { "data-pt": "root" }, slider: { "data-pt": "slider" } },
      },
    });
    expect(wrapper.find(".u-image-compare").attributes("data-pt")).toBe("root");
    expect(wrapper.find(".u-image-compare-slider").attributes("data-pt")).toBe("slider");
  });
});
