import * as React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Theme } from "@ultimate/uix-styled";
import { UProgressSpinner, type UProgressSpinnerRef } from "./progress-spinner";
import { progressSpinnerStyleModule } from "./progress-spinner-style";

describe("UProgressSpinner", () => {
  it("renders an svg with role=progressbar and aria-busy", () => {
    const { container } = render(<UProgressSpinner />);
    const root = screen.getByRole("progressbar");
    expect(root).toHaveAttribute("aria-busy", "true");
    expect(container.querySelector("svg.u-progress-spinner-spin")).toBeInTheDocument();
  });

  it("applies a custom stroke width and fill to the circle", () => {
    const { container } = render(<UProgressSpinner strokeWidth="4" fill="red" />);
    const circle = container.querySelector("circle");
    expect(circle).toHaveAttribute("stroke-width", "4");
    expect(circle).toHaveAttribute("fill", "red");
  });

  it("applies a custom animation duration to the svg style", () => {
    const { container } = render(<UProgressSpinner animationDuration="4s" />);
    const svg = container.querySelector("svg") as SVGElement;
    expect(svg.style.animationDuration).toBe("4s");
  });

  it("row 5: sets aria-label from ariaLabel or native aria-label with ariaLabel taking precedence", () => {
    const { rerender } = render(<UProgressSpinner ariaLabel="Loading" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-label", "Loading");

    rerender(<UProgressSpinner aria-label="Native loading" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-label", "Native loading");

    rerender(<UProgressSpinner ariaLabel="Explicit" aria-label="Native loading" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-label", "Explicit");
  });

  it("row 6: forwards id, className, style and rest attributes to the root", () => {
    render(
      <UProgressSpinner
        id="ps-1"
        className="custom-spinner"
        style={{ width: "4rem" }}
        data-testid="spinner"
        aria-describedby="spinner-help"
      />
    );
    const root = screen.getByRole("progressbar");
    expect(root).toHaveAttribute("id", "ps-1");
    expect(root).toHaveClass("u-progress-spinner", "u-component", "custom-spinner");
    expect(root.style.width).toBe("4rem");
    expect(root).toHaveAttribute("data-testid", "spinner");
    expect(root).toHaveAttribute("aria-describedby", "spinner-help");
  });

  it("row 7: exposes props and getElement through the imperative ref handle", () => {
    const ref = React.createRef<UProgressSpinnerRef>();
    render(<UProgressSpinner ref={ref} strokeWidth="5" ariaLabel="Working" />);
    const root = screen.getByRole("progressbar");
    expect(ref.current).not.toBeNull();
    expect(ref.current?.getElement()).toBe(root);
    expect(ref.current?.props.strokeWidth).toBe("5");
    expect(ref.current?.props.ariaLabel).toBe("Working");
  });

  it("rows 8-10: defines 100px structural geometry and wires all four Aura tokens", () => {
    expect(progressSpinnerStyleModule.css).toContain("width: 100px;height: 100px;");
    expect(progressSpinnerStyleModule.css).toContain("dt('progressspinner.colorOne')");
    expect(progressSpinnerStyleModule.css).toContain("dt('progressspinner.colorTwo')");
    expect(progressSpinnerStyleModule.css).toContain("dt('progressspinner.colorThree')");
    expect(progressSpinnerStyleModule.css).toContain("dt('progressspinner.colorFour')");
    expect(progressSpinnerStyleModule.css).not.toContain("#3b82f6");

    const previous = Theme.getTheme();
    try {
      Theme.setTheme({
        preset: {
          components: {
            progressspinner: {
              colorOne: "#d62d20",
              colorTwo: "#0057e7",
              colorThree: "#008744",
              colorFour: "#ffa700",
            },
          },
        },
      });
      render(<UProgressSpinner />);
      const styles = Array.from(document.head.querySelectorAll("style"))
        .map((el) => el.textContent ?? "")
        .join("\n");
      expect(styles).toContain("--u-progressspinner-color-one:#d62d20");
      expect(styles).toContain("--u-progressspinner-color-two:#0057e7");
      expect(styles).toContain("--u-progressspinner-color-three:#008744");
      expect(styles).toContain("--u-progressspinner-color-four:#ffa700");
    } finally {
      if (previous) Theme.setTheme(previous);
    }
  });

  it("rows 11-12: applies pt to root, spin and circle and honors ptOptions", () => {
    const { container } = render(
      <UProgressSpinner
        className="consumer"
        animationDuration="4s"
        style={{ width: "4rem" }}
        pt={{
          root: { className: "pt-root", "data-r": "1", style: { opacity: 0.5 } },
          spin: { className: "pt-spin", "data-s": "1", style: { display: "block" } },
          circle: { className: "pt-circle", "data-c": "1" },
        }}
        ptOptions={{ mergeProps: true }}
      />
    );
    const root = screen.getByRole("progressbar");
    const spin = container.querySelector("svg") as SVGElement;
    const circle = container.querySelector("circle") as SVGCircleElement;
    expect(root).toHaveClass("u-progress-spinner", "consumer", "pt-root");
    expect(root).toHaveAttribute("data-r", "1");
    expect(root.style.width).toBe("4rem");
    expect(root.style.opacity).toBe("0.5");
    expect(spin).toHaveClass("u-progress-spinner-spin", "pt-spin");
    expect(spin).toHaveAttribute("data-s", "1");
    expect(spin.style.animationDuration).toBe("4s");
    expect(spin.style.display).toBe("block");
    expect(circle).toHaveClass("u-progress-spinner-circle", "pt-circle");
    expect(circle).toHaveAttribute("data-c", "1");
  });

  it("row 13: unstyled drops component classes while preserving role and consumer className", () => {
    const { container } = render(<UProgressSpinner unstyled className="mine" />);
    const root = screen.getByRole("progressbar");
    const spin = container.querySelector("svg") as SVGElement;
    const circle = container.querySelector("circle") as SVGCircleElement;
    expect(root).not.toHaveClass("u-progress-spinner", "u-component");
    expect(root).toHaveClass("mine");
    expect(spin.classList.length).toBe(0);
    expect(circle.classList.length).toBe(0);
  });
});
