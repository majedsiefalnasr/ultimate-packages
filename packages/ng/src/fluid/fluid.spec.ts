import { Component, Directive } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { Theme } from "@ultimate/uix-styled";
import { UBaseInput, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { UFluid } from "./fluid";

@Directive({ selector: "[fluidProbe]", standalone: true })
class FluidProbe extends UBaseInput {
  override readonly componentName = "fluid-probe";
  override readonly styleModule = { css: "", classes: {} };
}

@Component({
  standalone: true,
  imports: [UFluid, FluidProbe],
  template: `
    <u-fluid><span fluidProbe id="inside"></span></u-fluid>
    <span fluidProbe id="outside"></span>
  `,
})
class FluidHost {}

describe("UFluid", () => {
  it("applies the u-fluid class to its host", () => {
    const fixture = TestBed.createComponent(UFluid);
    fixture.detectChanges();
    expect(fixture.nativeElement.classList.contains("u-fluid")).toBe(true);
  });

  it("projects content via ng-content", () => {
    const fixture = TestBed.createComponent(UFluid);
    const div = document.createElement("div");
    div.textContent = "projected";
    fixture.nativeElement.appendChild(div);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain("projected");
  });

  it("row 2: ambient fluid applies within the wrapper's injection scope", () => {
    const host = TestBed.createComponent(FluidHost);
    host.detectChanges();
    const probes = host.debugElement.queryAll((node) => node.providerTokens.includes(FluidProbe));
    const inside = probes.find((node) => node.nativeElement.id === "inside");
    const outside = probes.find((node) => node.nativeElement.id === "outside");
    expect(inside).toBeDefined();
    expect(outside).toBeDefined();
    expect((inside!.injector.get(FluidProbe) as FluidProbe).hasFluid).toBe(true);
    expect((outside!.injector.get(FluidProbe) as FluidProbe).hasFluid).toBe(false);
  });

  it("row 4: exposes its parent-instance provider on the host", () => {
    const fixture = TestBed.createComponent(FluidHost);
    fixture.detectChanges();
    const provider = fixture.debugElement.query((node) => node.componentInstance instanceof UFluid);
    expect(provider.injector.get(U_PARENT_INSTANCE, null)).toBe(provider.componentInstance);
  });

  it.each([false, true])("rows 4 and 6: pt reaches the host with unstyled=%s", (unstyled) => {
    const fixture = TestBed.createComponent(UFluid);
    fixture.componentRef.setInput("pt", { root: { "data-r": "1", class: "extra" } });
    fixture.componentRef.setInput("unstyled", unstyled);
    fixture.detectChanges();
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.dataset.r).toBe("1");
    expect(host.classList.contains("u-fluid")).toBe(!unstyled);
    expect(host.classList.contains("extra")).toBe(true);
    expect(host.dataset.pcName).toBe("fluid");
    expect(host.dataset.pcSection).toBe("root");
  });

  it("row 5: a custom ptOptions merger changes the rendered root attributes", () => {
    const fixture = TestBed.createComponent(UFluid);
    fixture.componentRef.setInput("pt", { root: { "data-part": "root" } });
    fixture.detectChanges();
    expect(fixture.nativeElement.getAttribute("data-merged")).toBeNull();

    fixture.componentRef.setInput("ptOptions", {
      mergeProps: (_global: unknown, self: unknown, datasets: unknown) => ({
        ...(self as object),
        ...(datasets as object),
        "data-merged": "yes",
      }),
    });
    fixture.detectChanges();
    expect(fixture.nativeElement.getAttribute("data-merged")).toBe("yes");
    expect(fixture.nativeElement.getAttribute("data-part")).toBe("root");
  });

  it("row 7: dt variables are scoped to the instance and follow changes", () => {
    Theme.setTheme({
      preset: {},
      options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
    });
    const fixture = TestBed.createComponent(UFluid);
    fixture.componentRef.setInput("dt", { gap: "1rem" });
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const [attr] = host.getAttributeNames().filter((name) => /^pc\d*/.test(name));
    expect(attr).toBeDefined();
    const scoped = () => document.head.querySelector(`style[data-u-ng-style="${attr}-fluid"]`);
    expect(scoped()?.textContent).toContain(`[${attr}]{--u-fluid-gap:1rem;}`);

    fixture.componentRef.setInput("dt", { gap: "2rem" });
    fixture.detectChanges();
    expect(scoped()?.textContent).toContain(`[${attr}]{--u-fluid-gap:2rem;}`);

    fixture.componentRef.setInput("dt", undefined);
    fixture.detectChanges();
    expect(host.hasAttribute(attr)).toBe(false);
  });
});
