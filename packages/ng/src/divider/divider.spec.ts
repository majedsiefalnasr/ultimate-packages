import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UDivider } from "./divider";
import { dividerStyleModule } from "./divider-style";

describe("UDivider", () => {
  it("renders projected content", () => {
    @Component({
      standalone: true,
      imports: [UDivider],
      template: `<u-divider><span class="label">OR</span></u-divider>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".label")?.textContent).toBe("OR");
  });

  it("defaults to horizontal layout", () => {
    @Component({
      standalone: true,
      imports: [UDivider],
      template: `<u-divider></u-divider>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-divider") as HTMLElement;
    expect(root.classList.contains("u-divider-horizontal")).toBe(true);
    expect(root.getAttribute("aria-orientation")).toBe("horizontal");
    expect(root.getAttribute("role")).toBe("separator");
  });

  it("applies vertical layout when specified", () => {
    @Component({
      standalone: true,
      imports: [UDivider],
      template: `<u-divider [layout]="'vertical'"></u-divider>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-divider") as HTMLElement;
    expect(root.classList.contains("u-divider-vertical")).toBe(true);
    expect(root.getAttribute("aria-orientation")).toBe("vertical");
  });

  const make = (inputs: Record<string, unknown> = {}, content = "OR") => {
    const fixture = TestBed.createComponent(UDivider);
    for (const [k, v] of Object.entries(inputs)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement, content };
  };

  it("row 3: type defaults to solid and renders dashed and dotted variants", () => {
    expect(make().el.classList.contains("u-divider-solid")).toBe(true);
    expect(make({ type: "dashed" }).el.classList.contains("u-divider-dashed")).toBe(true);
    expect(make({ type: "dotted" }).el.classList.contains("u-divider-dotted")).toBe(true);
    expect(dividerStyleModule.css).toContain(".u-divider-dashed.u-divider-horizontal:before");
    expect(dividerStyleModule.css).toContain("border-inline-start-style: dotted");
  });

  it("row 4: horizontal align maps to start, center and end", () => {
    const left = make({ align: "left" }).el;
    expect(left.classList.contains("u-divider-left")).toBe(true);
    expect(left.style.justifyContent).toBe("flex-start");
    expect(make({ align: "right" }).el.style.justifyContent).toBe("flex-end");
    const centered = make({ align: "center" }).el;
    expect(centered.classList.contains("u-divider-center")).toBe(true);
    expect(centered.style.justifyContent).toBe("center");
    expect(make().el.style.justifyContent).toBe("center");
  });

  it("row 4: vertical align maps to top, center and bottom", () => {
    expect(make({ layout: "vertical", align: "top" }).el.style.alignItems).toBe("flex-start");
    expect(make({ layout: "vertical", align: "bottom" }).el.style.alignItems).toBe("flex-end");
    const centered = make({ layout: "vertical" }).el;
    expect(centered.style.alignItems).toBe("center");
    expect(centered.classList.contains("u-divider-center")).toBe(true);
    expect(centered.getAttribute("data-p")).toBe("vertical solid");
  });

  it("row 10 and 14: pt root and content sections and ptOptions reach the parts", () => {
    const { el } = make({
      pt: { root: { "data-r": "1" }, content: { "data-c": "1" } },
      ptOptions: { mergeSections: true },
    });
    expect(el.getAttribute("data-r")).toBe("1");
    expect(el.querySelector(".u-divider-content")?.getAttribute("data-c")).toBe("1");
  });

  it("row 11: unstyled drops the component classes", () => {
    const { el } = make({ unstyled: true });
    expect(el.classList.contains("u-divider")).toBe(false);
    expect(el.querySelector(".u-divider-content")).toBeNull();
  });

  it("row 12: a per-instance dt is accepted", () => {
    const { fixture, el } = make({ dt: { horizontal: { margin: "3rem 0" } } });
    expect(fixture.componentInstance.dt()).toEqual({ horizontal: { margin: "3rem 0" } });
    expect(el.classList.contains("u-divider")).toBe(true);
  });
});
