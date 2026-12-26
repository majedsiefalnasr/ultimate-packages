import * as React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { reactCoreStyleSheet } from "@ultimate/react-core";
import { UProgressBar } from "./progress-bar";

describe("UProgressBar", () => {
  it("renders a determinate bar with the value width and label text", () => {
    render(<UProgressBar value={42} />);
    const root = screen.getByRole("progressbar");
    const value = root.querySelector(".u-progress-bar-value") as HTMLElement;
    expect(value.style.width).toBe("42%");
    expect(root.querySelector(".u-progress-bar-label")?.textContent).toBe("42%");
  });

  it("hides the label when showValue is false", () => {
    render(<UProgressBar value={50} showValue={false} />);
    expect(screen.getByRole("progressbar").querySelector(".u-progress-bar-label")).toBeNull();
  });

  it("renders indeterminate mode without a value/label", () => {
    render(<UProgressBar mode="indeterminate" />);
    const root = screen.getByRole("progressbar");
    expect(root.querySelector(".u-progress-bar-label")).toBeNull();
    expect(root.className).toContain("u-progress-bar-indeterminate");
  });

  it("sets aria-valuenow in determinate mode", () => {
    render(<UProgressBar value={75} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "75");
  });

  it("appends a custom unit to the value label", () => {
    render(<UProgressBar value={3} unit=" MB" />);
    expect(
      screen.getByRole("progressbar").querySelector(".u-progress-bar-label")?.textContent
    ).toBe("3 MB");
  });
});

describe("UProgressBar Prime parity", () => {
  const root = () => screen.getByRole("progressbar");
  const part = (name: string) => root().querySelector<HTMLElement>(`.u-progress-bar-${name}`);

  it("has no default value: no label and no aria-valuenow", () => {
    render(<UProgressBar />);
    expect(part("label")).toBeNull();
    expect(root().hasAttribute("aria-valuenow")).toBe(false);
  });

  it("shows the label for zero, as PrimeReact does", () => {
    render(<UProgressBar value={0} />);
    expect(part("label")?.textContent).toBe("0%");
  });

  it.each([
    [undefined, "2%", "transparent"],
    [0, "2%", "transparent"],
    [1, "2%", "rgb(255, 0, 0)"],
    [40, "40%", "rgb(255, 0, 0)"],
  ])("keeps a minimum fill width for value %s", (value, width, background) => {
    render(<UProgressBar value={value} color="rgb(255, 0, 0)" />);
    expect(part("value")?.style.width).toBe(width);
    expect(part("value")?.style.backgroundColor).toBe(background);
  });

  it("renders the indeterminate container and applies color", () => {
    render(<UProgressBar mode="indeterminate" color="rgb(255, 0, 0)" />);
    const value = part("value")!;
    expect(value.parentElement?.className).toBe("u-progress-bar-indeterminate-container");
    expect(value.style.backgroundColor).toBe("rgb(255, 0, 0)");
  });

  it("keeps aria-valuenow in indeterminate mode when a value is given", () => {
    render(<UProgressBar mode="indeterminate" value={30} />);
    expect(root().getAttribute("aria-valuenow")).toBe("30");
    expect(root().getAttribute("aria-valuemin")).toBe("0");
    expect(root().getAttribute("aria-valuemax")).toBe("100");
  });

  it("replaces the label through displayValueTemplate", () => {
    const template = (value: number) => <span>{value} of 100</span>;
    const { rerender } = render(<UProgressBar value={7} displayValueTemplate={template} />);
    expect(part("label")?.textContent).toBe("7 of 100");
    rerender(<UProgressBar value={7} showValue={false} displayValueTemplate={template} />);
    expect(part("label")).toBeNull();
  });

  it("forwards native attributes, style and className to the root", () => {
    render(
      <UProgressBar id="upload" className="mine" style={{ height: "4px" }} aria-label="Upload" />
    );
    expect(root().id).toBe("upload");
    expect(root().classList.contains("mine")).toBe(true);
    expect(root().classList.contains("u-progress-bar")).toBe(true);
    expect(root().style.height).toBe("4px");
    expect(root().getAttribute("aria-label")).toBe("Upload");
  });

  it("merges pt sections and honours ptOptions", () => {
    render(
      <UProgressBar
        value={50}
        pt={{ root: { "data-r": "1" }, value: { "data-v": "1" }, label: { className: "lbl" } }}
      />
    );
    expect(root().getAttribute("data-r")).toBe("1");
    expect(part("value")?.getAttribute("data-v")).toBe("1");
    expect(part("label")?.classList.contains("lbl")).toBe(true);
  });

  it("merges pt on the indeterminate container", () => {
    render(<UProgressBar mode="indeterminate" pt={{ container: { "data-c": "1" } }} />);
    expect(root().querySelector("[data-c]")?.firstElementChild?.className).toBe(
      "u-progress-bar-value"
    );
  });

  it("lets ptOptions replace instead of merge classes", () => {
    render(
      <UProgressBar
        value={50}
        pt={{ value: { className: "only" } }}
        ptOptions={{ mergeProps: false }}
      />
    );
    expect(root().querySelector(".only")).not.toBeNull();
  });

  it("drops its classes when unstyled", () => {
    render(<UProgressBar value={50} unstyled />);
    expect(root().getAttribute("class") || "").toBe("");
    expect(root().firstElementChild?.getAttribute("class") || "").toBe("");
  });

  it("registers its styles under the progressbar preset key", () => {
    render(<UProgressBar value={50} />);
    expect(reactCoreStyleSheet.has("progressbar")).toBe(true);
  });
});
