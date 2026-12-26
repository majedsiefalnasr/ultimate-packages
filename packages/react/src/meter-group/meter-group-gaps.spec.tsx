import * as React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { UMeterGroup, type UMeterItem } from "./meter-group";
import { meterGroupStyleModule } from "./meter-group-style";

describe("UMeterGroup gap rows (#263)", () => {
  it("sets aria-valuenow to the raw sum of item values (row 3)", () => {
    render(<UMeterGroup value={[{ value: 20 }, { value: 30 }]} min={0} max={200} />);
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByRole("meter")).toHaveAttribute("aria-valuemax", "200");
  });

  it("renders every item including zero and negative values (row 21)", () => {
    const value: UMeterItem[] = [
      { label: "A", value: 30, color: "red" },
      { label: "B", value: 0, color: "blue" },
      { label: "C", value: -5, color: "green" },
    ];
    const { container } = render(<UMeterGroup value={value} />);
    expect(container.querySelectorAll(".u-meter-group-meter").length).toBe(3);
  });

  it("uses Aura dt() tokens and column ordering for vertical layout (rows 5, 16)", () => {
    expect(meterGroupStyleModule.css).toContain("dt('metergroup.gap')");
    expect(meterGroupStyleModule.css).toContain("flex-direction: column;");
    expect(meterGroupStyleModule.css).not.toContain("column-reverse");
  });

  it("supports labelPosition=start and independent labelOrientation (rows 6, 7)", () => {
    const { container } = render(
      <UMeterGroup
        value={[{ label: "A", value: 25 }]}
        orientation="vertical"
        labelPosition="start"
        labelOrientation="horizontal"
      />
    );
    const root = screen.getByRole("meter");
    expect(root.className).toContain("u-meter-group-vertical");
    expect(root.children[0].className).toContain("u-meter-group-label-list");
    expect(root.children[0].className).not.toContain("u-meter-group-label-list-vertical");
    expect(container.querySelector(".u-meter-group-meters")).toBe(root.children[1]);
  });

  it("supports labelList, meter, per-item meterTemplate, start and end (rows 9, 10, 11, 13, 14)", () => {
    const value: UMeterItem[] = [
      {
        label: "A",
        value: 20,
        meterTemplate: ({ item, size }) => (
          <span className="item-meter" data-size={size}>
            {item.label}
          </span>
        ),
      },
      { label: "B", value: 30 },
    ];
    const { container } = render(
      <UMeterGroup
        value={value}
        start={({ totalValue, cumulativePercentages }) => (
          <div data-testid="start">
            {totalValue} ({cumulativePercentages.join(",")})
          </div>
        )}
        end={({ totalPercent }) => <div data-testid="end">{totalPercent}%</div>}
        meter={({ item }) => <span className="global-meter">{item.label}</span>}
        labelList={({ values, labelPosition }) => (
          <div data-testid="legend">
            {values.length}:{labelPosition}
          </div>
        )}
      />
    );
    expect(screen.getByTestId("start").textContent).toBe("50 (20,50)");
    expect(screen.getByTestId("end").textContent).toBe("50%");
    expect(screen.getByTestId("legend").textContent).toBe("2:end");
    expect(container.querySelectorAll(".item-meter").length).toBe(1);
    expect(container.querySelectorAll(".global-meter").length).toBe(1);
  });

  it("forwards root native attrs, supports unstyled, pt and ptOptions (rows 15, 17, 18, 22)", () => {
    const { container } = render(
      <UMeterGroup
        id="cpu-meter"
        aria-label="CPU"
        style={{ maxWidth: "24rem" }}
        value={[{ label: "Used", value: 40, icon: "pi pi-bolt" }]}
        unstyled
        pt={{
          root: { "data-pt-root": "yes" },
          metercontainer: { className: "pt-meters" },
          labelicon: { "data-pt-icon": "yes" },
        }}
        ptOptions={{ mergeSections: true, mergeProps: true }}
      />
    );
    const root = screen.getByRole("meter");
    expect(root).toHaveAttribute("id", "cpu-meter");
    expect(root).toHaveAttribute("aria-label", "CPU");
    expect(root).toHaveAttribute("data-pt-root", "yes");
    expect(root.className).not.toContain("u-meter-group");
    expect(root.style.maxWidth).toBe("24rem");
    expect(container.querySelector(".pt-meters")).not.toBeNull();
    const icon = container.querySelector("[data-pt-icon='yes']") as HTMLElement;
    expect(icon.className).toBe("pi pi-bolt");
    expect(icon.className).not.toContain("undefined");
  });
  it("preserves pinned render contexts and meter PT attributes", () => {
    render(
      <UMeterGroup
        max={200}
        value={[
          { label: "A", value: 25 },
          { label: "B", value: 75 },
        ]}
        start={({ totalPercent, percentages }) => (
          <span data-testid="context">
            {totalPercent}:{percentages.join(",")}
          </span>
        )}
        meter={({ label, percentage }, attrs) => (
          <span {...attrs}>
            {label}:{percentage}
          </span>
        )}
        pt={{ meter: { "data-testid": "custom" } }}
      />
    );
    expect(screen.getByTestId("context").textContent).toBe("100:100,75");
    expect(screen.getAllByTestId("custom").map((el) => el.textContent)).toEqual(["A:13", "B:38"]);
  });
});
