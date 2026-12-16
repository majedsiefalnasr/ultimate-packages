import * as React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, act } from "@testing-library/react";

const instances: FakeChart[] = [];
let importGate: Promise<void> | null = null;
let importFails = false;
let gateEach: (() => Promise<void>) | null = null;

class FakeChart {
  destroyed = false;
  update = vi.fn();
  toBase64Image = vi.fn(() => "data:image/png;base64,AAA");
  constructor(
    public canvas: HTMLCanvasElement,
    public config: { type: string; data: unknown; options: unknown; plugins: unknown }
  ) {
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

import { UChart, type UChartHandle } from "./index";

const data = { labels: ["a", "b"], datasets: [{ data: [1, 2] }] };
const flush = () => act(async () => {});

async function renderChart(props: React.ComponentProps<typeof UChart> = {}) {
  const ref = React.createRef<UChartHandle>();
  const utils = render(<UChart ref={ref} type="bar" data={data} {...props} />);
  await flush();
  return { ref, ...utils };
}

beforeEach(() => {
  instances.length = 0;
  importGate = null;
  importFails = false;
  gateEach = null;
  vi.restoreAllMocks();
});

describe("UChart rendering", () => {
  it("renders a p-chart root with a relative position and a canvas with role img", async () => {
    const { container } = await renderChart();
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("p-chart")).toBe(true);
    expect(root.style.position).toBe("relative");
    expect(root.querySelector("canvas")!.getAttribute("role")).toBe("img");
  });

  it("applies width and height to the canvas and the root", async () => {
    const { container } = await renderChart({ width: "400px", height: "200px" });
    const canvas = container.querySelector("canvas")!;
    expect(canvas.getAttribute("width")).toBe("400px");
    expect(canvas.getAttribute("height")).toBe("200px");
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.width).toBe("400px");
    expect(root.style.height).toBe("200px");
  });

  it("uses ariaLabel, falling back to the options title (A1-a)", async () => {
    const a = await renderChart({ ariaLabel: "Sales" });
    expect(a.container.querySelector("canvas")!.getAttribute("aria-label")).toBe("Sales");
    a.unmount();
    const b = await renderChart({ options: { plugins: { title: { text: "Title text" } } } });
    expect(b.container.querySelector("canvas")!.getAttribute("aria-label")).toBe("Title text");
  });

  it("forwards id, className, style and data attributes to the root", async () => {
    const { container } = await renderChart({
      id: "c1",
      className: "mine",
      style: { margin: 4 },
      "data-x": "1",
    } as React.ComponentProps<typeof UChart>);
    const root = container.firstElementChild as HTMLElement;
    expect(root.id).toBe("c1");
    expect(root.classList.contains("mine")).toBe(true);
    expect(root.classList.contains("p-chart")).toBe(true);
    expect(root.style.margin).toBe("4px");
    expect(root.style.position).toBe("relative");
    expect(root.getAttribute("data-x")).toBe("1");
  });

  it("drops the component class when unstyled", async () => {
    const { container } = await renderChart({ unstyled: true });
    expect((container.firstElementChild as HTMLElement).classList.contains("p-chart")).toBe(false);
  });
});

describe("UChart instance", () => {
  it("creates a Chart.js instance with type, data, options and plugins", async () => {
    const plugins = [{ id: "p" }];
    await renderChart({ options: { responsive: true }, plugins });
    expect(instances).toHaveLength(1);
    expect(instances[0].config.type).toBe("bar");
    expect(instances[0].config.data).toBe(data);
    expect(instances[0].config.plugins).toBe(plugins);
    expect(instances[0].config.options).toEqual({ responsive: true });
  });

  it("clones options and never mutates the caller's object (A1-c)", async () => {
    const cb = () => 1;
    const options = { plugins: { legend: { onClick: cb } } };
    await renderChart({ options });
    const used = instances[0].config.options as typeof options;
    expect(used).not.toBe(options);
    expect(used.plugins).not.toBe(options.plugins);
    expect(used.plugins.legend.onClick).toBe(cb);
  });

  it("reinitializes when type, data, options or plugins change, one at a time (A1-c)", async () => {
    let current: Partial<React.ComponentProps<typeof UChart>> = {
      type: "bar",
      data,
      options: {},
      plugins: [],
    };
    const { rerender } = await renderChart({ ...current });
    expect(instances).toHaveLength(1);
    // Each step changes exactly one prop, so a dropped dependency is detected.
    const change = async (
      patch: Partial<React.ComponentProps<typeof UChart>>,
      expected: number
    ) => {
      current = { ...current, ...patch };
      rerender(<UChart {...current} />);
      await flush();
      expect(instances).toHaveLength(expected);
    };
    await change({ type: "line" }, 2);
    expect(instances[0].destroyed).toBe(true);
    await change({ options: { a: 1 } }, 3);
    await change({ plugins: [{ id: "x" }] }, 4);
    await change({ data: { labels: [], datasets: [] } }, 5);
  });

  it("does not reinitialize on a re-render with the same props", async () => {
    const options = {};
    const { rerender } = await renderChart({ options });
    rerender(<UChart type="bar" data={data} options={options} className="x" />);
    await flush();
    expect(instances).toHaveLength(1);
  });

  it("destroys the instance on unmount", async () => {
    const { unmount } = await renderChart();
    unmount();
    expect(instances[0].destroyed).toBe(true);
  });

  it("does not create a chart when the import resolves after unmount", async () => {
    let release!: () => void;
    importGate = new Promise((r) => (release = r));
    const { unmount } = render(<UChart type="bar" data={data} />);
    unmount();
    release();
    await flush();
    expect(instances).toHaveLength(0);
  });

  it("creates only one chart when props change while the import is pending", async () => {
    let release!: () => void;
    importGate = new Promise((r) => (release = r));
    const { rerender } = render(<UChart type="bar" data={data} />);
    rerender(<UChart type="line" data={data} />);
    release();
    await flush();
    expect(instances.filter((i) => !i.destroyed)).toHaveLength(1);
  });

  it("ignores a stale import that resolves after a newer one (out of order)", async () => {
    const gates: Array<() => void> = [];
    gateEach = () => new Promise<void>((r) => gates.push(r));
    const { rerender } = render(<UChart type="bar" data={data} />);
    rerender(<UChart type="line" data={data} />);
    await flush();
    expect(gates).toHaveLength(2);
    gates[1]();
    await flush();
    gates[0]();
    await flush();
    const live = instances.filter((i) => !i.destroyed);
    expect(live).toHaveLength(1);
    expect(live[0].config.type).toBe("line");
  });

  it("reports one clear error when chart.js is missing", async () => {
    importFails = true;
    const err = vi.spyOn(console, "error").mockImplementation(() => {});
    await renderChart();
    expect(err).toHaveBeenCalledTimes(1);
    expect(String(err.mock.calls[0][0])).toMatch(/chart\.js/);
    expect(String(err.mock.calls[0][0])).toMatch(/peer/i);
  });
});

describe("UChart ref handle", () => {
  it("exposes getChart, getCanvas, getElement, getBase64Image and refresh", async () => {
    const { ref, container } = await renderChart();
    expect(ref.current!.getChart()).toBe(instances[0]);
    expect(ref.current!.getCanvas()).toBe(container.querySelector("canvas"));
    expect(ref.current!.getElement()).toBe(container.firstElementChild);
    expect(ref.current!.getBase64Image()).toBe("data:image/png;base64,AAA");
    ref.current!.refresh();
    expect(instances[0].update).toHaveBeenCalled();
  });

  it("does not expose generateLegend (D-1, Chart.js 4 has none)", async () => {
    const { ref } = await renderChart();
    expect((ref.current as unknown as Record<string, unknown>).generateLegend).toBeUndefined();
  });

  it("getBase64Image is undefined and refresh a no-op before the chart exists", () => {
    importGate = new Promise(() => {});
    const ref = React.createRef<UChartHandle>();
    render(<UChart ref={ref} type="bar" data={data} />);
    expect(ref.current!.getBase64Image()).toBeUndefined();
    expect(() => ref.current!.refresh()).not.toThrow();
  });
});

describe("UChart pt", () => {
  it("applies pt to root and canvas and keeps the root class", async () => {
    const { container } = await renderChart({
      pt: { root: { id: "r", className: "extra" }, canvas: { "data-test": "c" } },
    });
    const root = container.firstElementChild as HTMLElement;
    expect(root.id).toBe("r");
    expect(root.classList.contains("extra")).toBe(true);
    expect(root.classList.contains("p-chart")).toBe(true);
    expect(container.querySelector("canvas")!.getAttribute("data-test")).toBe("c");
  });
});
