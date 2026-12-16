import { describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";

class FakeChart {
  destroy() {}
  update() {}
}

vi.mock("./load-chart", () => ({ loadChart: async () => ({ default: FakeChart }) }));

import { UChart } from "./index";

const data = { labels: ["a"], datasets: [{ data: [1] }] };

async function mountChart(props: Record<string, unknown> = {}) {
  const wrapper = mount(UChart, { props: { type: "bar", data, ...props } });
  await flushPromises();
  return wrapper;
}

/** Phase 4 gap rows 19 to 22 for ticket #251 (Vue). Row numbers follow the frozen chart report. */
describe("UChart Phase 4 gap rows (#251)", () => {
  it("row 19: pt sections reach the root and the canvas", async () => {
    const wrapper = await mountChart({
      pt: { root: { "data-s": "root" }, canvas: { "data-s": "canvas" } },
    });
    expect(wrapper.attributes("data-s")).toBe("root");
    expect(wrapper.find("canvas").attributes("data-s")).toBe("canvas");
  });

  it("row 20: ptOptions merges a pt section with the component attributes", async () => {
    const wrapper = await mountChart({
      pt: { root: { class: "from-pt" } },
      ptOptions: { mergeSections: true },
    });
    expect(wrapper.classes()).toContain("from-pt");
    expect(wrapper.classes()).toContain("u-chart");
  });

  it("row 21: unstyled drops the component class", async () => {
    const wrapper = await mountChart({ unstyled: true });
    expect(wrapper.classes()).not.toContain("u-chart");
    expect(wrapper.find("canvas").exists()).toBe(true);
  });

  it("row 22: a per-instance dt is accepted", async () => {
    const wrapper = await mountChart({ dt: { chart: { x: "1" } } });
    expect(wrapper.vm.$props.dt).toEqual({ chart: { x: "1" } });
    expect(wrapper.classes()).toContain("u-chart");
  });
});
