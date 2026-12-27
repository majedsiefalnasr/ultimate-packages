import * as React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { USkeleton } from "./skeleton";

describe("USkeleton", () => {
  it("renders with default rectangle shape and wave animation classes", () => {
    const { container } = render(<USkeleton />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.className).not.toContain("u-skeleton-circle");
    expect(root.className).toContain("u-skeleton-wave");
  });

  it("applies circle shape class", () => {
    const { container } = render(<USkeleton shape="circle" />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root.className).toContain("u-skeleton-circle");
  });

  it("defaults to 100% width and 1rem height", () => {
    const { container } = render(<USkeleton />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root.style.width).toBe("100%");
    expect(root.style.height).toBe("1rem");
  });

  it("applies custom width/height", () => {
    const { container } = render(<USkeleton width="10rem" height="2rem" />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root.style.width).toBe("10rem");
    expect(root.style.height).toBe("2rem");
  });

  it("size overrides width/height for a square/circle skeleton", () => {
    const { container } = render(<USkeleton shape="circle" size="4rem" />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root.style.width).toBe("4rem");
    expect(root.style.height).toBe("4rem");
  });

  it("has no animation class when animation is none", () => {
    const { container } = render(<USkeleton animation="none" />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root.className).not.toContain("u-skeleton-wave");
  });

  it("is aria-hidden", () => {
    const { container } = render(<USkeleton />);
    const root = container.querySelector(".u-skeleton") as HTMLElement;
    expect(root.getAttribute("aria-hidden")).toBe("true");
  });

  const root = (container: HTMLElement) => container.firstElementChild as HTMLDivElement;

  it("row 8: id, style, data and aria attributes reach the root and className appends", () => {
    const { container } = render(
      <USkeleton id="sk" data-x="1" style={{ margin: "1px", width: "5rem" }} className="mine" />
    );
    const el = root(container);
    expect(el.id).toBe("sk");
    expect(el.dataset.x).toBe("1");
    expect(el.style.margin).toBe("1px");
    expect(el.style.width).toBe("5rem");
    expect(el.style.height).toBe("1rem");
    expect(el.classList).toContain("u-skeleton");
    expect(el.classList).toContain("mine");
  });

  it("row 11: pt reaches the root", () => {
    const { container } = render(
      <USkeleton className="mine" pt={{ root: { "data-r": "1", className: "from-pt" } }} />
    );
    const el = root(container);
    expect(el.getAttribute("data-r")).toBe("1");
    expect(el.classList).toContain("from-pt");
    expect(el.classList).toContain("u-skeleton");
    expect(el.classList).toContain("mine");
  });

  it("row 11: a pt style merges with the sizing and the consumer style", () => {
    const { container } = render(
      <USkeleton style={{ width: "5rem" }} pt={{ root: { style: { margin: "1px" } } }} />
    );
    const el = root(container);
    expect(el.style.margin).toBe("1px");
    expect(el.style.width).toBe("5rem");
    expect(el.style.height).toBe("1rem");
  });

  it("row 12: uses the custom ptOptions.mergeProps result instead of pt.root", () => {
    const { container } = render(
      <USkeleton
        pt={{ root: { "data-r": "1" } }}
        ptOptions={{ mergeProps: () => ({ "data-merged": "1" }) }}
      />
    );
    const el = root(container);
    expect(el.getAttribute("data-merged")).toBe("1");
    expect(el.hasAttribute("data-r")).toBe(false);
  });

  it("row 12: keeps sizing and consumer styles when the root merger returns undefined", () => {
    const { container } = render(
      <USkeleton
        size="3rem"
        style={{ margin: "1px" }}
        ptOptions={{ mergeProps: () => undefined }}
      />
    );
    const el = root(container);
    expect(el.style.width).toBe("3rem");
    expect(el.style.height).toBe("3rem");
    expect(el.style.margin).toBe("1px");
  });

  it("renders no children, even untyped ones", () => {
    const { container } = render(<USkeleton {...({ children: "text" } as object)} />);
    expect(root(container).childNodes).toHaveLength(0);
  });

  it("row 13: unstyled drops the component classes and keeps sizing", () => {
    const { container } = render(<USkeleton unstyled className="mine" />);
    const el = root(container);
    expect(el.className).toBe("mine");
    expect(el.style.height).toBe("1rem");
  });
});
