import * as React from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { UDivider } from "./divider";

describe("UDivider", () => {
  it("renders projected content", () => {
    render(
      <UDivider>
        <span>OR</span>
      </UDivider>
    );
    expect(screen.getByText("OR")).toBeInTheDocument();
  });

  it("defaults to horizontal layout", () => {
    const { container } = render(<UDivider />);
    const root = container.querySelector(".u-divider") as HTMLElement;
    expect(root).toHaveClass("u-divider-horizontal");
    expect(root.getAttribute("aria-orientation")).toBe("horizontal");
    expect(root.getAttribute("role")).toBe("separator");
  });

  it("applies vertical layout when specified", () => {
    const { container } = render(<UDivider layout="vertical" />);
    const root = container.querySelector(".u-divider") as HTMLElement;
    expect(root).toHaveClass("u-divider-vertical");
    expect(root.getAttribute("aria-orientation")).toBe("vertical");
  });

  it("row 5: renders the content wrapper even when empty", () => {
    const { container } = render(<UDivider />);
    expect(container.querySelector(".u-divider-content")).toBeInTheDocument();
  });

  it("row 3: type defaults to solid and renders dashed and dotted variants", () => {
    expect(render(<UDivider />).container.firstChild).toHaveClass("u-divider-solid");
    expect(render(<UDivider type="dashed" />).container.firstChild).toHaveClass("u-divider-dashed");
    expect(render(<UDivider type="dotted" />).container.firstChild).toHaveClass("u-divider-dotted");
  });

  it("row 4: horizontal and vertical align map to start, center and end", () => {
    const root = (el: React.ReactElement) => render(el).container.firstChild as HTMLElement;
    const left = root(<UDivider align="left" />);
    expect(left).toHaveClass("u-divider-left");
    expect(left.style.justifyContent).toBe("flex-start");
    expect(root(<UDivider align="right" />).style.justifyContent).toBe("flex-end");
    expect(root(<UDivider />).style.justifyContent).toBe("center");
    expect(root(<UDivider layout="vertical" align="top" />).style.alignItems).toBe("flex-start");
    expect(root(<UDivider layout="vertical" align="bottom" />).style.alignItems).toBe("flex-end");
    const centered = root(<UDivider layout="vertical" />);
    expect(centered.style.alignItems).toBe("center");
    expect(centered).toHaveClass("u-divider-center");
    expect(centered.getAttribute("data-p")).toBe("vertical solid");
  });

  it("row 7: forwards class, style and native attributes to the root", () => {
    const { container } = render(
      <UDivider className="mine" style={{ width: "10rem" }} id="d1" aria-label="Or" />
    );
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("mine", "u-divider");
    expect(root.style.width).toBe("10rem");
    expect(root.id).toBe("d1");
    expect(root.getAttribute("aria-label")).toBe("Or");
  });

  it("row 10 and 14: pt root and content sections and ptOptions reach the parts", () => {
    const { container } = render(
      <UDivider
        pt={{ root: { "data-r": "1" }, content: { "data-c": "1" } }}
        ptOptions={{ mergeSections: true }}
      >
        OR
      </UDivider>
    );
    expect((container.firstChild as HTMLElement).getAttribute("data-r")).toBe("1");
    expect(container.querySelector(".u-divider-content")?.getAttribute("data-c")).toBe("1");
  });

  it("row 11: unstyled drops the component classes", () => {
    const { container } = render(<UDivider unstyled>OR</UDivider>);
    expect(container.firstChild).not.toHaveClass("u-divider");
    expect(container.querySelector(".u-divider-content")).not.toBeInTheDocument();
  });
});
