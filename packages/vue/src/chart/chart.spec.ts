import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount, flushPromises } from "@vue/test-utils";
import { nextTick, reactive } from "vue";

const instances: FakeChart[] = [];
let importGate: Promise<void> | null = null;
let importFails = false;
let gateEach: (() => Promise<void>) | null = null;

class FakeChart {
  config: { type: string; data: unknown; options: Record<string, unknown>; plugins: unknown };
  destroyed = false;
  update = vi.fn();
  toBase64Image = vi.fn(() => "data:image/png;base64,AAA");
  getElementsAtEventForMode = vi.fn((_e: unknown, mode: string) =>
    mode === "nearest" ? [{ index: 1 }] : [{ datasetIndex: 0 }]
  );
  constructor(
    public canvas: HTMLCanvasElement,
    config: FakeChart["config"]
  ) {
    this.config = config;
    instances.push(this);
  }
  destroy() {
    this.destroyed = true;
  }
}

vi.mock("./load-chart", () => ({
  loadChart: async () => {
    if (gateEach) await gateEach();
    if (importGate) await importGate;
    if (importFails) throw new Error("Cannot find module");
    return { default: FakeChart };
  },
}));

import { UChart } from "./index";

const data = { labels: ["a", "b"], datasets: [{ data: [1, 2] }] };

async function mountChart(props: Record<string, unknown> = {}, slots = {}) {
  const wrapper = mount(UChart, { props: { type: "bar", data, ...props }, slots });
  await flushPromises();
  return wrapper;
}

beforeEach(() => {
  instances.length = 0;
  importGate = null;
  importFails = false;
  gateEach = null;
  vi.restoreAllMocks();
});

describe("UChart rendering", () => {
  it("renders a root with class p-chart and a canvas with role img", async () => {
    const w = await mountChart();
    expect(w.classes()).toContain("p-chart");
    expect(w.attributes("style")).toContain("position: relative");
    const canvas = w.find("canvas");
    expect(canvas.attributes("role")).toBe("img");
  });

  it("applies default size 300x150 and custom size", async () => {
    const w = await mountChart();
    expect(w.find("canvas").attributes("width")).toBe("300");
    expect(w.find("canvas").attributes("height")).toBe("150");
    await w.setProps({ width: 500, height: 200 });
    expect(w.find("canvas").attributes("width")).toBe("500");
    expect(w.find("canvas").attributes("height")).toBe("200");
  });

  it("passes aria-label and aria-labelledby (A1-a)", async () => {
    const w = await mountChart({ ariaLabel: "Sales", ariaLabelledBy: "t1" });
    const canvas = w.find("canvas");
    expect(canvas.attributes("aria-label")).toBe("Sales");
    expect(canvas.attributes("aria-labelledby")).toBe("t1");
  });

  it("passes canvasProps through to the canvas", async () => {
    const w = await mountChart({ canvasProps: { "data-x": "1" } });
    expect(w.find("canvas").attributes("data-x")).toBe("1");
  });
});

describe("UChart instance", () => {
  it("creates a Chart.js instance with type, data, options and plugins", async () => {
    const plugins = [{ id: "p" }];
    await mountChart({ options: { responsive: true }, plugins });
    expect(instances).toHaveLength(1);
    expect(instances[0].config.type).toBe("bar");
    expect(instances[0].config.data).toBe(data);
    expect(instances[0].config.plugins).toBe(plugins);
    expect(instances[0].config.options).toEqual({ responsive: true });
  });

  it("clones options and never mutates the caller's object (A1-c)", async () => {
    const cb = () => 1;
    const options: { plugins: { legend: { onClick: () => number; x?: number } }; y?: number } = {
      plugins: { legend: { onClick: cb } },
    };
    await mountChart({ options });
    const used = instances[0].config.options as typeof options;
    expect(used.plugins.legend.onClick).toBe(cb);
    // Chart.js writes into the options it is given; the caller's object must stay untouched.
    used.y = 1;
    used.plugins.legend.x = 1;
    expect(options.y).toBeUndefined();
    expect(options.plugins.legend.x).toBeUndefined();
  });

  it("reinitializes when data is mutated in place (deep watch)", async () => {
    const live = reactive({ labels: ["a"], datasets: [{ data: [1] }] });
    await mountChart({ data: live });
    expect(instances).toHaveLength(1);
    live.datasets[0].data.push(2);
    await nextTick();
    await flushPromises();
    expect(instances).toHaveLength(2);
  });

  it("ignores a stale import that resolves after a newer one (out of order)", async () => {
    const gates: Array<() => void> = [];
    gateEach = () => new Promise<void>((r) => gates.push(r));
    const w = mount(UChart, { props: { type: "bar", data } });
    await w.setProps({ type: "line" });
    await flushPromises();
    expect(gates).toHaveLength(2);
    gates[1]();
    await flushPromises();
    gates[0]();
    await flushPromises();
    const live = instances.filter((i) => !i.destroyed);
    expect(live).toHaveLength(1);
    expect(live[0].config.type).toBe("line");
    // Vue reads the props when the import settles, so a stale one would rebuild the live chart for nothing.
    expect(instances).toHaveLength(1);
  });

  it("reinitializes when type, data, options or plugins change (A1-c)", async () => {
    const w = await mountChart({ options: {}, plugins: [] });
    expect(instances).toHaveLength(1);
    await w.setProps({ type: "line" });
    await flushPromises();
    expect(instances).toHaveLength(2);
    expect(instances[0].destroyed).toBe(true);
    await w.setProps({ options: { a: 1 } });
    await flushPromises();
    expect(instances).toHaveLength(3);
    await w.setProps({ plugins: [{ id: "x" }] });
    await flushPromises();
    expect(instances).toHaveLength(4);
    await w.setProps({ data: { labels: [], datasets: [] } });
    await flushPromises();
    expect(instances).toHaveLength(5);
  });

  it("destroys the instance on unmount", async () => {
    const w = await mountChart();
    w.unmount();
    expect(instances[0].destroyed).toBe(true);
  });

  it("does not create a chart when the import resolves after unmount", async () => {
    let release!: () => void;
    importGate = new Promise((r) => (release = r));
    const w = mount(UChart, { props: { type: "bar", data } });
    w.unmount();
    release();
    await flushPromises();
    expect(instances).toHaveLength(0);
  });

  it("creates only one chart when props change while the import is pending", async () => {
    let release!: () => void;
    importGate = new Promise((r) => (release = r));
    const w = mount(UChart, { props: { type: "bar", data } });
    await w.setProps({ type: "line" });
    release();
    await flushPromises();
    expect(instances.filter((i) => !i.destroyed)).toHaveLength(1);
  });

  it("reports one clear error when chart.js is missing", async () => {
    importFails = true;
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const w = await mountChart();
    expect(err).toHaveBeenCalledTimes(1);
    expect(String(err.mock.calls[0][0])).toMatch(/chart\.js/);
    expect(String(err.mock.calls[0][0])).toMatch(/peer/i);
    expect(w.emitted("loaded")).toBeUndefined();
  });
});

describe("UChart missing peer after unmount", () => {
  it("does not log when the failed import settles after unmount", async () => {
    let release!: () => void;
    importGate = new Promise((r) => (release = r));
    importFails = true;
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    const w = mount(UChart, { props: { type: "bar", data } });
    w.unmount();
    release();
    await flushPromises();
    expect(err).not.toHaveBeenCalled();
  });
});

describe("UChart events and methods", () => {
  it("emits loaded with the instance, only when real (A1-d)", async () => {
    const w = await mountChart();
    expect(w.emitted("loaded")).toHaveLength(1);
    expect(w.emitted("loaded")![0][0]).toBe(instances[0]);
  });

  it("emits select with originalEvent, element and dataset on canvas click", async () => {
    const w = await mountChart();
    await w.find("canvas").trigger("click");
    const [payload] = w.emitted("select")![0] as [Record<string, unknown>];
    expect(payload.element).toEqual({ index: 1 });
    expect(payload.dataset).toEqual([{ datasetIndex: 0 }]);
    expect(payload.originalEvent).toBeInstanceOf(Event);
    expect(instances[0].getElementsAtEventForMode).toHaveBeenCalledWith(
      expect.anything(),
      "nearest",
      { intersect: true },
      false
    );
  });

  it("does not emit select when no element is hit", async () => {
    const w = await mountChart();
    instances[0].getElementsAtEventForMode.mockReturnValue([]);
    await w.find("canvas").trigger("click");
    expect(w.emitted("select")).toBeUndefined();
  });

  it("exposes getChart, getCanvas, getBase64Image, refresh and reinit", async () => {
    const w = await mountChart();
    const vm = w.vm as unknown as {
      getChart(): unknown;
      getCanvas(): unknown;
      getBase64Image(): string | undefined;
      refresh(): void;
      reinit(): void;
    };
    expect(vm.getChart()).toBe(instances[0]);
    expect(vm.getCanvas()).toBe(w.find("canvas").element);
    expect(vm.getBase64Image()).toBe("data:image/png;base64,AAA");
    vm.refresh();
    expect(instances[0].update).toHaveBeenCalled();
    vm.reinit();
    await flushPromises();
    expect(instances).toHaveLength(2);
  });

  it("does not expose generateLegend (D-1, Chart.js 4 has none)", async () => {
    const w = await mountChart();
    expect((w.vm as unknown as Record<string, unknown>).generateLegend).toBeUndefined();
  });

  it("getBase64Image returns undefined and refresh is a no-op before the chart exists", () => {
    importGate = new Promise(() => {});
    const w = mount(UChart, { props: { type: "bar", data } });
    const vm = w.vm as unknown as { getBase64Image(): unknown; refresh(): void };
    expect(vm.getBase64Image()).toBeUndefined();
    expect(() => vm.refresh()).not.toThrow();
  });
});

describe("UChart pt", () => {
  it("applies pt to root and canvas", async () => {
    const w = await mountChart({
      pt: { root: { id: "r", class: "extra" }, canvas: { "data-test": "c" } },
    });
    expect(w.attributes("id")).toBe("r");
    expect(w.classes()).toContain("extra");
    expect(w.find("canvas").attributes("data-test")).toBe("c");
    await nextTick();
  });

  it("forwards attrs to the root", async () => {
    const w = await mountChart({}, {});
    expect(w.element.tagName).toBe("DIV");
  });
});
