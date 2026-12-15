import * as React from "react";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { UBreadcrumb, type UBreadcrumbHandle, type UBreadcrumbItem } from "./breadcrumb";

/** Phase 4 gap rows for ticket #249 (React). Row numbers follow the frozen breadcrumb report. */
describe("UBreadcrumb Phase 4 gap rows (#249)", () => {
  const items: UBreadcrumbItem[] = [
    { label: "Category", url: "/category" },
    { label: "Details", url: "/category/details" },
  ];

  it("row 4: forwards target to item and home links", () => {
    const { container } = render(
      <UBreadcrumb
        home={{ icon: "pi pi-home", url: "/", target: "_self" }}
        model={[{ label: "A", url: "/a", target: "_blank" }]}
      />
    );
    const links = container.querySelectorAll("a");
    expect(links[0].getAttribute("target")).toBe("_self");
    expect(links[1].getAttribute("target")).toBe("_blank");
  });

  it("row 5: a string icon becomes a class-icon span", () => {
    const { container } = render(<UBreadcrumb home={{ icon: "pi pi-home", url: "/" }} />);
    const icon = container.querySelector("a span.pi-home");
    expect(icon).not.toBeNull();
    expect(icon?.textContent).toBe("");
  });

  it("row 7: the home item is marked current when its url matches the location", () => {
    const { container } = render(<UBreadcrumb home={{ icon: "pi pi-home", url: "/" }} />);
    expect(container.querySelector("a")?.getAttribute("aria-current")).toBe("page");
  });

  it("row 9: the separator glyph is hidden from assistive tech", () => {
    const { container } = render(<UBreadcrumb model={items} />);
    const sep = container.querySelector('[role="separator"]') as HTMLElement;
    expect(sep.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it("row 10: separatorIcon replaces the default glyph", () => {
    const { container } = render(
      <UBreadcrumb model={items} separatorIcon={<b className="slash">/</b>} />
    );
    expect(container.querySelectorAll('[role="separator"] b.slash').length).toBe(1);
  });

  it("row 11: item.template renders custom content for items and home", () => {
    const { container } = render(
      <UBreadcrumb
        home={{
          label: "Home",
          url: "/",
          template: (item) => <i className="custom">{item.label}</i>,
        }}
        model={[
          {
            label: "One",
            template: (item, options) => (
              <button className={`custom ${options.className}`} onClick={options.onClick}>
                {item.label}
              </button>
            ),
          },
        ]}
      />
    );
    const custom = container.querySelectorAll(".custom");
    expect(Array.from(custom).map((e) => e.textContent)).toEqual(["Home", "One"]);
    expect(container.querySelectorAll("a").length).toBe(0);
  });

  it("row 17: className and style land on the item li", () => {
    const { container } = render(
      <UBreadcrumb
        model={[{ label: "A", url: "/a", className: "mine", style: { color: "red" } }]}
      />
    );
    const li = container.querySelector("li") as HTMLElement;
    expect(li.classList.contains("mine")).toBe(true);
    expect(li.style.color).toBe("red");
  });

  it("row 18: id, style and rest props reach the root", () => {
    const { container } = render(
      <UBreadcrumb model={items} id="crumbs" style={{ color: "blue" }} data-x="1" />
    );
    const nav = container.querySelector("nav") as HTMLElement;
    expect(nav.id).toBe("crumbs");
    expect(nav.style.color).toBe("blue");
    expect(nav.getAttribute("data-x")).toBe("1");
  });

  it("row 19: pt maps sections to rendered elements", () => {
    const { container } = render(
      <UBreadcrumb
        home={{ icon: "pi pi-home", url: "/" }}
        model={items}
        pt={{
          root: { "data-t": "root" },
          menu: { "data-t": "menu" },
          home: { "data-t": "home" },
          menuitem: { "data-t": "item" },
          action: { "data-t": "action" },
          icon: { "data-t": "icon" },
          label: { "data-t": "label" },
          separator: { "data-t": "sep" },
        }}
      />
    );
    const tag = (v: string) => container.querySelectorAll(`[data-t="${v}"]`);
    expect(tag("root")[0]?.tagName).toBe("NAV");
    expect(tag("menu")[0]?.tagName).toBe("OL");
    expect(tag("home").length).toBe(1);
    expect(tag("item").length).toBe(2);
    expect(tag("action").length).toBe(3);
    expect(tag("icon").length).toBe(1);
    expect(tag("label").length).toBe(2);
    expect(tag("sep").length).toBe(2);
  });

  it("row 20: unstyled drops the component classes", () => {
    const { container } = render(<UBreadcrumb model={items} unstyled />);
    expect(container.querySelector("nav")?.className ?? "").not.toContain("u-breadcrumb");
  });

  it("row 22: the ref exposes getElement()", () => {
    const ref = React.createRef<UBreadcrumbHandle>();
    const { container } = render(<UBreadcrumb ref={ref} model={items} />);
    expect(ref.current?.getElement()).toBe(container.querySelector("nav"));
  });

  it("row 25: ptOptions.mergeSections false lets the instance pt replace the global one", () => {
    const { container } = render(
      <UBreadcrumb
        model={items}
        pt={{ root: { className: "mine" } }}
        ptOptions={{ mergeSections: false }}
      />
    );
    expect(container.querySelector("nav")?.classList.contains("mine")).toBe(true);
  });
});
