import { TestBed } from "@angular/core/testing";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { UChart, U_CHART_LOADER } from "./chart";

class FakeChart {
  destroy = vi.fn();
  update = vi.fn();
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

async function create(inputs: Record<string, unknown> = {}) {
  const fixture = TestBed.createComponent(UChart);
  fixture.componentRef.setInput("type", "bar");
  fixture.componentRef.setInput("data", { labels: ["a"], datasets: [{ data: [1] }] });
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  await flush();
  fixture.detectChanges();
  fixture.detectChanges();
  return fixture;
}

/** Phase 4 gap rows 19 to 22 for ticket #251 (Angular). Row numbers follow the frozen chart report. */
describe("UChart Phase 4 gap rows (#251)", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: U_CHART_LOADER, useValue: async () => ({ default: FakeChart }) }],
    });
  });

  it("row 19: pt sections reach the host, the root and the canvas", async () => {
    const fixture = await create({
      pt: {
        host: { "data-s": "host" },
        root: { "data-s": "root" },
        canvas: { "data-s": "canvas" },
      },
    });
    const el = fixture.nativeElement as HTMLElement;
    // The host and root sections are both applied to the host element, so the last one wins.
    expect(el.getAttribute("data-s")).toBe("root");
    expect(el.querySelector("canvas")?.getAttribute("data-s")).toBe("canvas");
  });

  it("row 20: ptOptions merges a pt section with the component classes", async () => {
    const fixture = await create({
      pt: { root: { class: "from-pt" } },
      ptOptions: { mergeSections: true },
    });
    const el = fixture.nativeElement as HTMLElement;
    expect(el.classList.contains("from-pt")).toBe(true);
    expect(el.classList.contains("u-chart")).toBe(true);
  });

  it("row 21: unstyled drops the component class", async () => {
    const fixture = await create({ unstyled: true });
    const el = fixture.nativeElement as HTMLElement;
    expect(el.classList.contains("u-chart")).toBe(false);
    expect(el.querySelector("canvas")).not.toBeNull();
  });

  it("row 22: a per-instance dt is accepted", async () => {
    const fixture = await create({ dt: { chart: { x: "1" } } });
    expect(fixture.componentInstance.dt()).toEqual({ chart: { x: "1" } });
    expect((fixture.nativeElement as HTMLElement).classList.contains("u-chart")).toBe(true);
  });
});
