import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { UTag } from "./tag";
import { tagStyleModule } from "./tag-style";

describe("UTag", () => {
  it("renders children", () => {
    render(<UTag>New</UTag>);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("falls back to the value prop when no children are provided", () => {
    render(<UTag value="Hot" />);
    expect(screen.getByText("Hot")).toBeInTheDocument();
  });

  it("applies severity class", () => {
    const { container } = render(<UTag severity="danger">Alert</UTag>);
    expect(container.querySelector(".u-tag")?.className).toContain("u-tag-danger");
  });

  it("applies rounded class", () => {
    const { container } = render(<UTag rounded>Round</UTag>);
    expect(container.querySelector(".u-tag")?.className).toContain("u-tag-rounded");
  });

  it("renders an icon when provided", () => {
    render(<UTag icon={<i className="pi pi-check" />}>Done</UTag>);
    expect(document.querySelector(".pi-check")).toBeTruthy();
  });
});

// Row 05: `warning` is PrimeReact's severity name; it maps to the warn variant.
describe("UTag — warning severity alias (row 05)", () => {
  it("maps severity warning to the warn variant", () => {
    const { container } = render(<UTag severity="warning">Careful</UTag>);
    const root = container.querySelector(".u-tag") as HTMLElement;
    expect(root.classList.contains("u-tag-warn")).toBe(true);
    expect(root.classList.contains("u-tag-warning")).toBe(false);
  });
});

// Rows 07 and 09: root attributes and inline style reach the root element.
describe("UTag — root attributes and style (rows 07 and 09)", () => {
  it("passes data attributes, style and className to the root", () => {
    const { container } = render(
      <UTag data-testid="tag" style={{ color: "red" }} className="mine">
        X
      </UTag>
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-testid")).toBe("tag");
    expect(root.style.color).toBe("red");
    expect(root.className).toContain("mine");
    expect(root.className).toContain("u-tag");
  });
});

// Row 10: the style reads the Aura `tag` tokens from the shared module (ADR-082).
describe("UTag — shared style (row 10)", () => {
  it("reads the Aura tag tokens, with no hard-coded colours or --u-tag fallbacks", () => {
    expect(tagStyleModule.css).toContain("dt('tag.primary.background')");
    expect(tagStyleModule.css).toContain("dt('tag.warn.background')");
    expect(tagStyleModule.css).not.toMatch(/#[0-9a-f]{3,8}\b/i);
    expect(tagStyleModule.css).not.toContain("--u-tag");
  });
});

// Row 11: `pt` reaches the root, icon and label sections.
describe("UTag — pt sections (row 11)", () => {
  it("applies pt classes to the root, icon and label sections", () => {
    const { container } = render(
      <UTag
        icon={<i className="pi pi-check" />}
        pt={{
          root: { className: "root-x" },
          icon: { className: "ico-x" },
          label: { className: "lbl-x" },
        }}
      >
        Done
      </UTag>
    );
    expect(container.querySelector(".u-tag")?.classList.contains("root-x")).toBe(true);
    expect(container.querySelector(".u-tag-icon")?.classList.contains("ico-x")).toBe(true);
    expect(container.querySelector(".u-tag-label")?.classList.contains("lbl-x")).toBe(true);
  });
});

// Row 02: children replace the value, as in Angular and Vue (ADR-108 I row).
describe("UTag — children replace value (row 02)", () => {
  it("shows the children and not the value when both are given", () => {
    render(<UTag value="Hot">New</UTag>);
    expect(screen.getByText("New")).toBeInTheDocument();
    expect(screen.queryByText("Hot")).toBeNull();
  });
});

// F15 pilot: per-instance `unstyled` (PrimeReact 10.9.9 `isUnstyled`/`cx`).
// PrimeReact has no per-instance `dt`, so UTag has none.
describe("UTag — per-instance unstyled (F15 pilot)", () => {
  it("renders no Ultimate classes when unstyled", () => {
    const { container } = render(
      <UTag unstyled severity="danger" rounded icon={<i className="pi pi-check" />}>
        Plain
      </UTag>
    );
    expect(screen.getByText("Plain")).toBeInTheDocument();
    expect(container.querySelector("[class*='u-tag']")).toBeNull();
    expect(container.firstElementChild?.getAttribute("class") ?? "").toBe("");
  });

  it("still passes className through when unstyled", () => {
    const { container } = render(
      <UTag unstyled className="mine">
        Plain
      </UTag>
    );
    expect(container.firstElementChild?.className).toBe("mine");
  });

  it("keeps the classes when unstyled is false", () => {
    const { container } = render(<UTag unstyled={false}>Styled</UTag>);
    expect(container.querySelector(".u-tag")).not.toBeNull();
  });
});
