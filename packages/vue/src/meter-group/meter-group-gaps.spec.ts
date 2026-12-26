import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { UMeterGroup } from "./index";

describe("UMeterGroup gap rows (#263)", () => {
  it("retains fractional segment width precision while rounding label text (row 2)", () => {
    const wrapper = mount(UMeterGroup, {
      props: { value: [{ label: "A", value: 12.6, color: "red" }] },
    });
    const meter = wrapper.find(".u-meter-group-meter");
    expect(meter.attributes("style")).toContain("width: 12.6%");
    expect(wrapper.find(".u-meter-group-label-text").text()).toBe("A (13%)");
  });

  it("filters segments by rounded percent (row 21)", () => {
    const wrapper = mount(UMeterGroup, {
      props: {
        min: 10,
        max: 100,
        value: [
          { label: "Below", value: 5, color: "red" },
          { label: "Tiny", value: 10.2, color: "blue" },
          { label: "Visible", value: 20, color: "green" },
        ],
      },
    });
    expect(wrapper.findAll(".u-meter-group-meter").length).toBe(1);
  });

  it("supports labelPosition=start and independent labelOrientation (rows 6, 7)", () => {
    const wrapper = mount(UMeterGroup, {
      props: {
        value: [{ label: "A", value: 25 }],
        orientation: "vertical",
        labelPosition: "start",
        labelOrientation: "horizontal",
      },
    });
    const root = wrapper.find(".u-meter-group");
    expect(root.classes()).toContain("u-meter-group-vertical");
    expect(root.element.children[0].classList.contains("u-meter-group-label-list")).toBe(true);
    expect(root.element.children[0].classList.contains("u-meter-group-label-list-vertical")).toBe(
      false
    );
    expect(root.element.children[1].classList.contains("u-meter-group-meters")).toBe(true);
  });

  it("supports label, meter, start and end slots (rows 9, 10, 13, 14)", () => {
    const wrapper = mount(UMeterGroup, {
      props: {
        value: [
          { label: "A", value: 20 },
          { label: "B", value: 30 },
        ],
      },
      slots: {
        start: `<template #start="{ totalPercent, cumulativePercentages }"><div class="s">{{ totalPercent }}:{{ cumulativePercentages.join(',') }}</div></template>`,
        meter: `<template #meter="{ value, size }"><span class="m" :data-size="size">{{ value.label }}</span></template>`,
        label: `<template #label="{ totalPercent }"><div class="l">L:{{ totalPercent }}</div></template>`,
        end: `<template #end="{ totalPercent }"><div class="e">E:{{ totalPercent }}</div></template>`,
      },
    });
    expect(wrapper.find(".s").text()).toBe("50:20,50");
    expect(wrapper.findAll(".m").length).toBe(2);
    expect(wrapper.find(".m").attributes("data-size")).toBe("20%");
    expect(wrapper.find(".u-meter-group-label-list").exists()).toBe(false);
    expect(wrapper.find(".l").text()).toBe("L:50");
    expect(wrapper.find(".e").text()).toBe("E:50");
  });

  it("forwards root attrs and supports pt, ptOptions, unstyled and dt (rows 15, 17, 18, 19, 22)", () => {
    const wrapper = mount(UMeterGroup, {
      attrs: { id: "mem-meter", "aria-label": "Memory" },
      props: {
        value: [{ label: "A", value: 25, icon: "pi pi-cog" }],
        unstyled: true,
        dt: { gap: "2rem" },
        pt: {
          root: { "data-pt-root": "yes" },
          meters: { class: "pt-meters" },
        },
        ptOptions: { mergeSections: true, mergeProps: true },
      },
    });
    const root = wrapper.find("[role='meter']");
    expect(root.attributes("id")).toBe("mem-meter");
    expect(root.attributes("aria-label")).toBe("Memory");
    expect(root.attributes("data-pt-root")).toBe("yes");
    expect(root.classes()).not.toContain("u-meter-group");
    expect(wrapper.find(".pt-meters").exists()).toBe(true);
    expect(
      root.attributes() && Object.keys(root.attributes()).some((k) => k.startsWith("pc"))
    ).toBe(true);
  });

  it("passes cumulative raw sums as percentages, matching PrimeVue (rows 9, 13, 14)", () => {
    const wrapper = mount(UMeterGroup, {
      props: { max: 200, value: [{ value: 30 }, { value: 50 }, { value: 40 }] },
      slots: {
        start: `<template #start="{ percentages }"><span class="p">{{ percentages.join(',') }}</span></template>`,
      },
    });
    expect(wrapper.find(".p").text()).toBe("30,80,120");
  });

  it("invokes the meter slot for every item, including zero values (row 10)", () => {
    const wrapper = mount(UMeterGroup, {
      props: { value: [{ value: 30 }, { value: 0 }] },
      slots: { meter: `<template #meter><span class="m"></span></template>` },
    });
    expect(wrapper.findAll(".m")).toHaveLength(2);
  });
});
