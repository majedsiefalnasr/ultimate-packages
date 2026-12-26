import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UltimateConfig } from "@ultimate/ng-core";
import { Theme } from "@ultimate/uix-styled";
import { UProgressSpinner } from "./progress-spinner";

describe("UProgressSpinner", () => {
  it("renders an svg with role=progressbar and aria-busy", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("u-progress-spinner");
    expect(root?.getAttribute("role")).toBe("progressbar");
    expect(root?.getAttribute("aria-busy")).toBe("true");
    expect(fixture.nativeElement.querySelector("svg.u-progress-spinner-spin")).toBeTruthy();
  });

  it("applies a custom stroke width and fill to the circle", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner strokeWidth="4" fill="red"></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const circle = fixture.nativeElement.querySelector("circle");
    expect(circle?.getAttribute("stroke-width")).toBe("4");
    expect(circle?.getAttribute("fill")).toBe("red");
  });

  it("applies a custom animation duration to the svg style", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner animationDuration="4s"></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const svg = fixture.nativeElement.querySelector("svg") as SVGElement;
    expect(svg.style.animationDuration).toBe("4s");
  });

  it("sets aria-label when ariaLabel is provided", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner ariaLabel="Loading"></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector("u-progress-spinner")?.getAttribute("aria-label")
    ).toBe("Loading");
  });
});

describe("UProgressSpinner — pt, ptOptions, unstyled and dt (rows 11–14)", () => {
  it("applies pt classes and attributes to host, root, spin and circle sections (row 11)", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner
        [pt]="{
          host: { class: 'host-x', 'data-host': 'yes' },
          root: { class: 'root-x' },
          spin: { class: 'spin-x', 'data-spin': 'yes' },
          circle: { class: 'circle-x', 'data-circle': 'yes' },
        }"
      ></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-progress-spinner");
    const svg = host.querySelector("svg") as SVGElement;
    const circle = host.querySelector("circle") as SVGCircleElement;

    expect(host.classList.contains("u-progress-spinner")).toBe(true);
    expect(host.classList.contains("host-x")).toBe(true);
    expect(host.classList.contains("root-x")).toBe(true);
    expect(host.getAttribute("data-host")).toBe("yes");
    expect(svg.classList.contains("u-progress-spinner-spin")).toBe(true);
    expect(svg.classList.contains("spin-x")).toBe(true);
    expect(svg.getAttribute("data-spin")).toBe("yes");
    expect(circle.classList.contains("u-progress-spinner-circle")).toBe(true);
    expect(circle.classList.contains("circle-x")).toBe(true);
    expect(circle.getAttribute("data-circle")).toBe("yes");
  });

  it("accepts ptOptions without breaking instance pt (row 12, ADR-080)", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner
        [pt]="{ root: { class: 'opt-root' } }"
        [ptOptions]="{ mergeSections: false, mergeProps: true }"
      ></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-progress-spinner");
    expect(host.classList.contains("opt-root")).toBe(true);
  });

  it("renders no Ultimate classes when unstyled (row 13, ADR-085)", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner [unstyled]="true"></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-progress-spinner");
    expect(host.className).toBe("");
    expect(host.querySelector("[class*='u-progress-spinner']")).toBeNull();
  });

  it("follows the global UltimateConfig.unstyled (row 13, ADR-085)", () => {
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner></u-progress-spinner>`,
    })
    class HostComponent {}
    const config = TestBed.inject(UltimateConfig);
    const previous = config.unstyled();
    config.unstyled.set(true);
    try {
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector("u-progress-spinner").className).toBe("");
    } finally {
      config.unstyled.set(previous);
    }
  });

  it("scopes dt variables to the instance and removes them on destroy (row 14, ADR-085)", () => {
    Theme.setTheme({
      preset: { components: { progressspinner: { colorOne: "#111111" } } },
      options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
    });
    @Component({
      standalone: true,
      imports: [UProgressSpinner],
      template: `<u-progress-spinner [dt]="{ colorOne: '#222222' }"></u-progress-spinner>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host: HTMLElement = fixture.nativeElement.querySelector("u-progress-spinner");
    const [attr] = host.getAttributeNames().filter((name) => name.startsWith("pc"));
    const scoped = document.head.querySelector(`style[data-u-ng-style="${attr}-progressspinner"]`);
    expect(scoped?.textContent).toContain(`[${attr}]{--u-progressspinner-color-one:#222222;}`);

    fixture.destroy();
    expect(
      document.head.querySelector(`style[data-u-ng-style="${attr}-progressspinner"]`)
    ).toBeNull();
  });
});
