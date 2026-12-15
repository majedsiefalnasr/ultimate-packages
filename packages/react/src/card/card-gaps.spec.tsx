import * as React from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { UCard } from "./card";
import { cardStyleModule } from "./card-style";

/** Phase 4 gap rows for ticket #250 (React). Row numbers follow the frozen card report. */
describe("UCard Phase 4 gap rows (#250)", () => {
  it("row 1: header and footer accept render callbacks that receive the props", () => {
    const { container } = render(
      <UCard
        id="c"
        header={(props) => <i className="h">{props.id}</i>}
        footer={() => <i className="f">foot</i>}
      >
        body
      </UCard>
    );
    expect(container.querySelector(".u-card-header .h")?.textContent).toBe("c");
    expect(container.querySelector(".u-card-footer .f")?.textContent).toBe("foot");
  });

  it("row 2: title and subTitle accept render callbacks", () => {
    const { container } = render(<UCard title={() => <b>T</b>} subTitle={() => <b>S</b>} />);
    expect(container.querySelector(".u-card-title b")?.textContent).toBe("T");
    expect(container.querySelector(".u-card-subtitle b")?.textContent).toBe("S");
  });

  it("row 5: forwards id, style, aria and data attributes and merges className", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <UCard
        ref={ref}
        id="card-1"
        className="mine"
        style={{ width: "10rem" }}
        aria-label="Profile"
        data-x="1"
        role="region"
      />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(ref.current).toBe(root);
    expect(root.id).toBe("card-1");
    expect(root.style.width).toBe("10rem");
    expect(root.getAttribute("aria-label")).toBe("Profile");
    expect(root.getAttribute("data-x")).toBe("1");
    expect(root.getAttribute("role")).toBe("region");
    expect(root.classList.contains("u-card")).toBe(true);
    expect(root.classList.contains("mine")).toBe(true);
  });

  it("row 5: a title attribute is not swallowed by the title prop", () => {
    const { container } = render(<UCard title="Heading" />);
    expect((container.firstElementChild as HTMLElement).hasAttribute("title")).toBe(false);
    expect(container.querySelector(".u-card-title")?.textContent).toBe("Heading");
  });

  it("row 6: a header image fills the header width", () => {
    expect(cardStyleModule.css).toMatch(/\.u-card-header\s+img\s*\{[^}]*width:\s*100%/);
  });

  it("row 7 and 8: pt sections and ptOptions reach the parts", () => {
    const { container } = render(
      <UCard
        title="T"
        pt={{ root: { "data-r": "1" }, title: { "data-t": "1" } }}
        ptOptions={{ mergeSections: true }}
      />
    );
    expect(container.firstElementChild?.getAttribute("data-r")).toBe("1");
    expect(container.querySelector(".u-card-title")?.getAttribute("data-t")).toBe("1");
  });

  it("row 7: every pt section reaches its part and a function receives the props", () => {
    const { container } = render(
      <UCard
        id="c"
        header="H"
        title="T"
        subTitle="S"
        footer="F"
        pt={{
          root: ({ props }: { props: { id?: string } }) => ({ "data-id": props.id }),
          header: { "data-s": "header" },
          body: { "data-s": "body" },
          title: { "data-s": "title" },
          subTitle: { "data-s": "subtitle" },
          content: { "data-s": "content" },
          footer: { "data-s": "footer" },
        }}
      >
        body
      </UCard>
    );
    expect(container.firstElementChild?.getAttribute("data-id")).toBe("c");
    for (const name of ["header", "body", "title", "subtitle", "content", "footer"]) {
      expect(container.querySelector(`.u-card-${name}`)?.getAttribute("data-s")).toBe(name);
    }
  });

  it("row 9: unstyled drops the component classes", () => {
    const { container } = render(<UCard unstyled title="T" className="mine" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("u-card")).toBe(false);
    expect(root.classList.contains("mine")).toBe(true);
    expect(container.querySelector(".u-card-title")).toBeNull();
  });

  it("row 11: the styles read the Aura card tokens", () => {
    expect(cardStyleModule.css).toContain("dt('card.background')");
    expect(cardStyleModule.css).toContain("dt('card.body.padding')");
    expect(cardStyleModule.css).toContain("dt('card.title.font.size')");
    expect(cardStyleModule.css).not.toContain("var(--u-card-");
  });
});
