import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { UImageCompare } from "./index";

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

  it("applies the root and slider pt sections using ptOptions", () => {
    const wrapper = mount(UImageCompare, {
      props: {
        pt: { root: { "data-pt": "root" }, slider: { "data-pt": "slider" } },
        ptOptions: { mergeSections: true },
      },
    });
    expect(wrapper.find(".u-image-compare").attributes("data-pt")).toBe("root");
    expect(wrapper.find(".u-image-compare-slider").attributes("data-pt")).toBe("slider");
  });
});
