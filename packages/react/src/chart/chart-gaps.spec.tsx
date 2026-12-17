import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";

class FakeChart {
  destroy() {}
  update() {}
}

vi.mock("./load-chart", () => ({ loadChart: async () => ({ default: FakeChart }) }));

import { UChart } from "./index";

const data = { labels: ["a"], datasets: [{ data: [1] }] };

async function renderChart(props: React.ComponentProps<typeof UChart> = {}) {
  const utils = render(<UChart type="bar" data={data} {...props} />);
  await act(async () => {});
  return utils;
}

/** Phase 4 gap rows 19 to 21 for ticket #251 (React; row 22 `dt` is not provided). */
describe("UChart Phase 4 gap rows (#251)", () => {
  it("row 19: pt sections reach the root and the canvas", async () => {
    const { container } = await renderChart({
      pt: { root: { "data-s": "root" }, canvas: { "data-s": "canvas" } },
    });
    expect(container.firstElementChild?.getAttribute("data-s")).toBe("root");
    expect(container.querySelector("canvas")?.getAttribute("data-s")).toBe("canvas");
  });

  it("row 20: ptOptions merges a pt section with the component attributes", async () => {
    const { container } = await renderChart({
      pt: { root: { className: "from-pt" } },
      ptOptions: { mergeSections: true },
    });
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("from-pt")).toBe(true);
    expect(root.classList.contains("u-chart")).toBe(true);
  });

  it("row 21: unstyled drops the component class and keeps the caller's", async () => {
    const { container } = await renderChart({ unstyled: true, className: "mine" });
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("u-chart")).toBe(false);
    expect(root.classList.contains("mine")).toBe(true);
  });
});
