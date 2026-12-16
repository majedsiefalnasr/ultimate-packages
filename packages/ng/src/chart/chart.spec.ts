import { Component, PLATFORM_ID } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UChart, U_CHART_LOADER } from "./chart";

interface FakeInstance {
  config: { type: string; data: unknown; options: Record<string, unknown>; plugins: unknown };
  destroy: ReturnType<typeof vi.fn>;
  update: ReturnType<typeof vi.fn>;
  toBase64Image: ReturnType<typeof vi.fn>;
  getElementsAtEventForMode: ReturnType<typeof vi.fn>;
}

const instances: FakeInstance[] = [];

class FakeChart {
  constructor(
    public canvas: HTMLCanvasElement,
    config: FakeInstance["config"]
  ) {
    Object.assign(this, {
      config,
      destroy: vi.fn(),
      update: vi.fn(),
      toBase64Image: vi.fn(() => "data:image/png;base64,x"),
      getElementsAtEventForMode: vi.fn((_e: Event, mode: string) =>
        mode === "nearest" ? [{ index: 2 }] : [{ datasetIndex: 0 }]
      ),
    });
    instances.push(this as unknown as FakeInstance);
  }
}

const mockedLoad = vi.fn();
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

@Component({
  standalone: true,
  imports: [UChart],
  template: `<u-chart
    #chart
    [type]="type"
    [data]="data"
    [options]="options"
    [plugins]="plugins"
    [width]="width"
    [height]="height"
    [responsive]="responsive"
    [ariaLabel]="ariaLabel"
    [ariaLabelledBy]="ariaLabelledBy"
    [pt]="pt"
    (onDataSelect)="selected = $event"
  />`,
})
class HostComponent {
  type = "line";
  data: unknown = { labels: ["a"], datasets: [{ data: [1] }] };
  options: unknown = { animation: false, plugins: { title: { text: "t" } } };
  plugins: unknown[] = [];
  width: string | undefined = undefined;
  height: string | undefined = undefined;
  responsive = true;
  ariaLabel: string | undefined = "Sales chart";
  ariaLabelledBy: string | undefined = undefined;
  pt: Record<string, unknown> = {};
  selected: unknown;
}

async function render(setup?: (host: HostComponent) => void) {
  const fixture = TestBed.createComponent(HostComponent);
  setup?.(fixture.componentInstance);
  fixture.detectChanges();
  await flush();
  fixture.detectChanges();
  return fixture;
}

describe("UChart", () => {
  beforeEach(() => {
    instances.length = 0;
    mockedLoad.mockReset();
    mockedLoad.mockResolvedValue({ default: FakeChart });
    TestBed.configureTestingModule({
      providers: [{ provide: U_CHART_LOADER, useValue: mockedLoad }],
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it("creates a chart on the canvas with a cloned options object", async () => {
    const fixture = await render();
    expect(instances).toHaveLength(1);
    const { config } = instances[0];
    expect(config.type).toBe("line");
    const host = fixture.componentInstance;
    expect(config.options).not.toBe(host.options);
    expect((host.options as Record<string, unknown>)["responsive"]).toBeUndefined();
    expect(config.options["responsive"]).toBe(true);
  });

  it("renders a role=img canvas with aria attributes and the root class and style", async () => {
    const fixture = await render((h) => {
      h.width = "30rem";
      h.height = "10rem";
    });
    const root = fixture.nativeElement.querySelector("u-chart") as HTMLElement;
    const canvas = root.querySelector("canvas") as HTMLCanvasElement;
    expect(canvas.getAttribute("role")).toBe("img");
    expect(canvas.getAttribute("aria-label")).toBe("Sales chart");
    expect(root.classList.contains("u-chart")).toBe(true);
    expect(root.style.position).toBe("relative");
    expect(root.style.display).toBe("block");
    expect(root.style.width).toBe("30rem");
    expect(root.style.height).toBe("10rem");
    expect(instances[0].config.options["maintainAspectRatio"]).toBe(false);
  });

  it("supports aria-labelledby", async () => {
    const fixture = await render((h) => {
      h.ariaLabel = undefined;
      h.ariaLabelledBy = "caption";
    });
    const canvas = fixture.nativeElement.querySelector("canvas") as HTMLCanvasElement;
    expect(canvas.hasAttribute("aria-label")).toBe(false);
    expect(canvas.getAttribute("aria-labelledby")).toBe("caption");
  });

  it("sets canvas size attributes only when not responsive", async () => {
    const fixture = await render((h) => {
      h.responsive = false;
      h.width = "300px";
      h.height = "150px";
    });
    const canvas = fixture.nativeElement.querySelector("canvas") as HTMLCanvasElement;
    expect(canvas.getAttribute("width")).toBe("300");
    expect(canvas.getAttribute("height")).toBe("150");
    expect(instances[0].config.options["responsive"]).toBe(false);
  });

  it.each([
    ["type", (h: HostComponent) => (h.type = "bar")],
    ["data", (h: HostComponent) => (h.data = { labels: ["b"], datasets: [] })],
    ["options", (h: HostComponent) => (h.options = { animation: true })],
    ["plugins", (h: HostComponent) => (h.plugins = [{ id: "p" }])],
  ])("reinitializes when %s changes", async (_name, change) => {
    const fixture = await render();
    change(fixture.componentInstance);
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    await flush();
    expect(instances).toHaveLength(2);
    expect(instances[0].destroy).toHaveBeenCalledTimes(1);
  });

  it("ignores a stale import that resolves after a newer one", async () => {
    const resolvers: Array<(m: { default: unknown }) => void> = [];
    mockedLoad.mockImplementation(
      () => new Promise((resolve) => resolvers.push(resolve as (m: { default: unknown }) => void))
    );
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    fixture.componentInstance.type = "bar";
    fixture.componentRef.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(resolvers).toHaveLength(2);
    resolvers[1]({ default: FakeChart });
    await flush();
    resolvers[0]({ default: FakeChart });
    await flush();
    expect(instances).toHaveLength(1);
    expect(instances[0].config.type).toBe("bar");
  });

  it("does not create a chart when destroyed before the import resolves", async () => {
    let resolve!: (m: { default: unknown }) => void;
    mockedLoad.mockImplementation(() => new Promise((r) => (resolve = r)));
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    fixture.destroy();
    resolve({ default: FakeChart });
    await flush();
    expect(instances).toHaveLength(0);
  });

  it("destroys the chart with the component", async () => {
    const fixture = await render();
    fixture.destroy();
    expect(instances[0].destroy).toHaveBeenCalledTimes(1);
  });

  it("logs one clear error when chart.js is missing", async () => {
    mockedLoad.mockRejectedValue(new Error("nope"));
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    await render();
    expect(error).toHaveBeenCalledTimes(1);
    expect(String(error.mock.calls[0][0])).toContain('optional peer dependency "chart.js"');
  });

  it("does not log when the failed import settles after destroy", async () => {
    let reject!: (e: unknown) => void;
    mockedLoad.mockImplementation(() => new Promise((_r, rej) => (reject = rej)));
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    fixture.destroy();
    reject(new Error("nope"));
    await flush();
    expect(error).not.toHaveBeenCalled();
  });

  it("does not load chart.js on the server", async () => {
    TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: "server" }] });
    await render();
    expect(mockedLoad).not.toHaveBeenCalled();
  });

  it("emits onDataSelect with the element and dataset", async () => {
    const fixture = await render();
    const canvas = fixture.nativeElement.querySelector("canvas") as HTMLCanvasElement;
    canvas.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    const selected = fixture.componentInstance.selected as {
      element: unknown;
      dataset: unknown;
      originalEvent: Event;
    };
    expect(selected.element).toEqual({ index: 2 });
    expect(selected.dataset).toEqual([{ datasetIndex: 0 }]);
    expect(selected.originalEvent.type).toBe("click");
    expect(instances[0].getElementsAtEventForMode).toHaveBeenCalledWith(
      expect.any(Event),
      "nearest",
      { intersect: true },
      false
    );
  });

  it("does not emit when the click hits nothing", async () => {
    const fixture = await render();
    instances[0].getElementsAtEventForMode.mockReturnValue([]);
    fixture.nativeElement.querySelector("canvas").click();
    expect(fixture.componentInstance.selected).toBeUndefined();
  });

  it("exposes chart, getCanvas, getBase64Image, refresh and reinit", async () => {
    const fixture = await render();
    const chart = fixture.debugElement.children[0].componentInstance as UChart;
    expect(chart.chart).toBe(instances[0]);
    expect(chart.getCanvas()).toBe(fixture.nativeElement.querySelector("canvas"));
    expect(chart.getBase64Image()).toBe("data:image/png;base64,x");
    chart.refresh();
    expect(instances[0].update).toHaveBeenCalled();
    chart.reinit();
    await flush();
    expect(instances).toHaveLength(2);
    expect("generateLegend" in chart).toBe(false);
  });

  it("applies pt attributes to the host and the canvas", async () => {
    const fixture = await render((h) => {
      h.pt = {
        root: { id: "chart-root", "data-test": "root" },
        canvas: { "data-test": "canvas" },
      };
    });
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("u-chart") as HTMLElement;
    expect(root.id).toBe("chart-root");
    expect(root.getAttribute("data-pc-name")).toBe("chart");
    expect(root.style.position).toBe("relative");
    const canvas = root.querySelector("canvas") as HTMLElement;
    expect(canvas.getAttribute("data-test")).toBe("canvas");
    expect(canvas.getAttribute("data-pc-section")).toBe("canvas");
    expect(canvas.getAttribute("role")).toBe("img");
  });
});
