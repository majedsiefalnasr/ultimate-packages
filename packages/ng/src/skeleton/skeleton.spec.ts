import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { USkeleton } from "./skeleton";

describe("USkeleton", () => {
  it("renders with default rectangle shape and wave animation classes", () => {
    @Component({ standalone: true, imports: [USkeleton], template: `<u-skeleton></u-skeleton>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton");
    expect(root).toBeTruthy();
    expect(root.classList.contains("u-skeleton-circle")).toBe(false);
    expect(root.classList.contains("u-skeleton-wave")).toBe(true);
  });

  it("applies circle shape class", () => {
    @Component({
      standalone: true,
      imports: [USkeleton],
      template: `<u-skeleton shape="circle"></u-skeleton>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton");
    expect(root.classList.contains("u-skeleton-circle")).toBe(true);
  });

  it("defaults to 100% width and 1rem height", () => {
    @Component({ standalone: true, imports: [USkeleton], template: `<u-skeleton></u-skeleton>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton") as HTMLElement;
    expect(root.style.width).toBe("100%");
    expect(root.style.height).toBe("1rem");
  });

  it("applies custom width/height", () => {
    @Component({
      standalone: true,
      imports: [USkeleton],
      template: `<u-skeleton width="10rem" height="2rem"></u-skeleton>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton") as HTMLElement;
    expect(root.style.width).toBe("10rem");
    expect(root.style.height).toBe("2rem");
  });

  it("size overrides width/height for a square/circle skeleton", () => {
    @Component({
      standalone: true,
      imports: [USkeleton],
      template: `<u-skeleton shape="circle" size="4rem"></u-skeleton>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton") as HTMLElement;
    expect(root.style.width).toBe("4rem");
    expect(root.style.height).toBe("4rem");
  });

  it("has no animation class when animation is none", () => {
    @Component({
      standalone: true,
      imports: [USkeleton],
      template: `<u-skeleton animation="none"></u-skeleton>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton");
    expect(root.classList.contains("u-skeleton-wave")).toBe(false);
  });

  it("is aria-hidden", () => {
    @Component({ standalone: true, imports: [USkeleton], template: `<u-skeleton></u-skeleton>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-skeleton");
    expect(root.getAttribute("aria-hidden")).toBe("true");
  });

  function make(inputs: Record<string, unknown>) {
    const fixture = TestBed.createComponent(USkeleton);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it("row 11: pt host and root sections reach the host", () => {
    const el = make({
      pt: { host: { "data-h": "1" }, root: { "data-r": "1", class: "from-pt" } },
    });
    expect(el.getAttribute("data-h")).toBe("1");
    expect(el.getAttribute("data-r")).toBe("1");
    expect(el.classList).toContain("from-pt");
    expect(el.classList).toContain("u-skeleton");
  });

  it("row 12: uses the custom ptOptions.mergeProps result instead of pt.root", () => {
    const el = make({
      pt: { root: { "data-r": "1" } },
      ptOptions: { mergeProps: () => ({ "data-merged": "1" }) },
    });
    expect(el.getAttribute("data-merged")).toBe("1");
    expect(el.hasAttribute("data-r")).toBe(false);
  });

  it("row 13: unstyled drops the component classes and, like PrimeNG, the sizing", () => {
    const el = make({ unstyled: true });
    expect(el.classList.contains("u-skeleton")).toBe(false);
    expect(el.style.height).toBe("");
  });

  it("row 14: a per-instance dt scopes its tokens to the host", () => {
    const el = make({ dt: { border: { radius: "9px" } } });
    const attr = el.getAttributeNames().find((name) => name.startsWith("pc"));
    const scoped = document.head.querySelector(`style[data-u-ng-style="${attr}-skeleton"]`);
    expect(scoped?.textContent).toContain(`[${attr}]{--u-skeleton-border-radius:9px;}`);
  });
});
