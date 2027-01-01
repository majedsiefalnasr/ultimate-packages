import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { h } from "vue";
import { UTimeline } from "./index";

describe("UTimeline", () => {
  it("renders one event row per value entry", () => {
    const wrapper = mount(UTimeline, {
      props: { value: ["Ordered", "Shipped", "Delivered"] },
      slots: { content: (slotProps: { item: string }) => h("span", slotProps.item) },
    });
    const rows = wrapper.findAll(".u-timeline-event");
    expect(rows.length).toBe(3);
    expect(rows[0].text()).toContain("Ordered");
    expect(rows[2].text()).toContain("Delivered");
  });

  it("renders a connector between events but not after the last one", () => {
    const wrapper = mount(UTimeline, { props: { value: ["A", "B"] } });
    expect(wrapper.findAll(".u-timeline-event-connector").length).toBe(1);
  });

  it("applies horizontal layout class", () => {
    const wrapper = mount(UTimeline, { props: { value: ["A"], layout: "horizontal" } });
    expect(wrapper.find(".u-timeline").classes()).toContain("u-timeline-horizontal");
  });

  it("renders a default marker when no marker slot is provided", () => {
    const wrapper = mount(UTimeline, { props: { value: ["A"] } });
    expect(wrapper.find(".u-timeline-event-marker").exists()).toBe(true);
  });

  it("renders a custom marker slot when provided", () => {
    const wrapper = mount(UTimeline, {
      props: { value: ["A"] },
      slots: {
        marker: (slotProps: { item: string }) =>
          h("span", { class: "custom-marker" }, slotProps.item),
      },
    });
    expect(wrapper.find(".custom-marker").text()).toBe("A");
    expect(wrapper.find(".u-timeline-event-marker").exists()).toBe(false);
  });

  it("row 2: applies align class and data-p", () => {
    const wrapper = mount(UTimeline, {
      props: { value: ["A", "B"], align: "alternate", layout: "horizontal" },
    });
    const root = wrapper.find("ol");
    expect(root.classes()).toContain("u-timeline-alternate");
    expect(root.classes()).toContain("u-timeline-horizontal");
    expect(root.attributes("data-p")).toBe("horizontal alternate");
  });

  it("row 4: resolves stable keys via dataKey", () => {
    const wrapper = mount(UTimeline, {
      props: {
        value: [
          { meta: { id: "ev-1" }, label: "One" },
          { meta: { id: "ev-2" }, label: "Two" },
        ],
        dataKey: "meta.id",
      },
      slots: { content: ({ item }: { item: { label: string } }) => item.label },
    });
    const items = wrapper.findAll("li");
    expect(items.length).toBe(2);
    expect(items[0].text()).toBe("One");
    expect(items[1].text()).toBe("Two");
  });

  it("rows 5-6: passes index to slots and supports custom connector slot", () => {
    const wrapper = mount(UTimeline, {
      props: { value: ["First", "Second"] },
      slots: {
        opposite: ({ item, index }: { item: string; index: number }) => `${index}:${item}`,
        marker: ({ index }: { index: number }) => h("span", { class: "mk" }, String(index)),
        connector: ({ index }: { index: number }) =>
          h("span", { class: "custom-conn" }, `c${index}`),
        content: ({ item, index }: { item: string; index: number }) => `${item}#${index}`,
      },
    });
    expect(wrapper.findAll(".u-timeline-event-opposite")[0].text()).toBe("0:First");
    expect(wrapper.findAll(".mk")[1].text()).toBe("1");
    expect(wrapper.findAll(".custom-conn").length).toBe(1);
    expect(wrapper.find(".custom-conn").text()).toBe("c0");
    expect(wrapper.findAll(".u-timeline-event-content")[1].text()).toBe("Second#1");
  });

  it("rows 8-9: renders semantic ol/li markup and forwards root attrs", () => {
    const wrapper = mount(UTimeline, {
      props: { value: ["A", "B"] },
      attrs: {
        id: "vue-tl",
        class: "custom-vue-tl",
        style: { gap: "6px" },
        "aria-label": "Events",
      },
    });
    const root = wrapper.find("ol#vue-tl");
    expect(root.exists()).toBe(true);
    expect(root.findAll("li.u-timeline-event").length).toBe(2);
    expect(root.classes()).toContain("custom-vue-tl");
    expect(root.attributes("aria-label")).toBe("Events");
    expect(root.attributes("style")).toContain("gap: 6px");
  });

  it("rows 11-14: forwards pt, ptOptions, unstyled, and dt", () => {
    const wrapper = mount(UTimeline, {
      props: {
        value: ["A", "B"],
        pt: {
          root: { "data-pt-root": "yes" },
          event: ({ context }: { context: { index: number; count: number } }) => ({
            "data-idx": String(context.index),
            "data-count": String(context.count),
          }),
          eventOpposite: { "data-pt-opp": "yes" },
          eventSeparator: { "data-pt-sep": "yes" },
          eventMarker: { "data-pt-marker": "yes" },
          eventConnector: { "data-pt-conn": "yes" },
          eventContent: { "data-pt-content": "yes" },
        },
        ptOptions: { mergeProps: true },
        dt: { event: { minHeight: "8rem" } },
      },
    });
    const root = wrapper.find("ol");
    expect(root.attributes("data-pt-root")).toBe("yes");
    expect(root.attributes("data-pc-name")).toBe("timeline");
    const items = wrapper.findAll("li");
    expect(items[0].attributes("data-idx")).toBe("0");
    expect(items[1].attributes("data-count")).toBe("2");
    expect(wrapper.find("[data-pt-opp='yes']").exists()).toBe(true);
    expect(wrapper.find("[data-pt-sep='yes']").exists()).toBe(true);
    expect(wrapper.find("[data-pt-marker='yes']").exists()).toBe(true);
    expect(wrapper.find("[data-pt-conn='yes']").exists()).toBe(true);
    expect(wrapper.find("[data-pt-content='yes']").exists()).toBe(true);

    const unstyledWrapper = mount(UTimeline, {
      props: { value: ["A"], unstyled: true, pt: { root: { "data-pt-root": "yes" } } },
    });
    expect(unstyledWrapper.find("ol").classes()).not.toContain("u-timeline");
    expect(unstyledWrapper.find("ol").attributes("data-pt-root")).toBe("yes");
  });
});
