import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UImageCompare } from "./image-compare";
import { Theme } from "@ultimate/uix-styled";

describe("UImageCompare", () => {
  it("renders left and right projected content", () => {
    @Component({
      standalone: true,
      imports: [UImageCompare],
      template: `
        <u-image-compare>
          <img left src="left.png" alt="left" />
          <img right src="right.png" alt="right" />
        </u-image-compare>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const images = fixture.nativeElement.querySelectorAll("img");
    expect(images.length).toBe(2);
    expect(images[0].getAttribute("alt")).toBe("left");
    expect(images[1].getAttribute("alt")).toBe("right");
  });

  it("renders a range slider defaulting to 50", () => {
    @Component({
      standalone: true,
      imports: [UImageCompare],
      template: `<u-image-compare></u-image-compare>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const slider = fixture.nativeElement.querySelector("input[type='range']") as HTMLInputElement;
    expect(slider).toBeTruthy();
    expect(slider.value).toBe("50");
  });

  it("writes the slider value to the scope property and leaves clipping to the stylesheet", () => {
    @Component({
      standalone: true,
      imports: [UImageCompare],
      template: `
        <u-image-compare>
          <img left src="left.png" />
          <img right src="right.png" />
        </u-image-compare>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const slider = fixture.nativeElement.querySelector("input[type='range']") as HTMLInputElement;
    slider.value = "30";
    slider.dispatchEvent(new Event("input"));
    fixture.detectChanges();
    const rightWrapper = fixture.nativeElement.querySelector("span") as HTMLElement;
    expect(rightWrapper.style.getPropertyValue("--u-imagecompare-scope-x")).toBe("30%");
    // An inline clip-path would override the `:dir(rtl)` rule.
    expect(rightWrapper.style.clipPath).toBe("");
  });

  it("preserves the reveal with a custom prefix and after a mounted theme change", () => {
    const previous = Theme.getTheme()?.options;
    Theme.setOptions({ ...previous, prefix: "x" });
    try {
      const fixture = TestBed.createComponent(UImageCompare);
      fixture.detectChanges();
      const slider = fixture.nativeElement.querySelector("input") as HTMLInputElement;
      slider.value = "30";
      slider.dispatchEvent(new Event("input"));
      const reveal = fixture.nativeElement.querySelector("span") as HTMLElement;
      expect(reveal.style.getPropertyValue("--x-imagecompare-scope-x")).toBe("30%");
      Theme.setOptions({ ...previous, prefix: "y" });
      expect(slider.value).toBe("30");
      expect(reveal.style.getPropertyValue("--y-imagecompare-scope-x")).toBe("30%");
      expect(reveal.style.getPropertyValue("--x-imagecompare-scope-x")).toBe("");
      fixture.destroy();
      Theme.setOptions({ ...previous, prefix: "z" });
      expect(reveal.style.getPropertyValue("--z-imagecompare-scope-x")).toBe("");
    } finally {
      Theme.setOptions({ ...previous, prefix: previous?.prefix ?? "u" });
    }
  }, 15_000);

  it("clips from the current direction on input even when unstyled", () => {
    const fixture = TestBed.createComponent(UImageCompare);
    fixture.componentRef.setInput("unstyled", true);
    const root = fixture.nativeElement as HTMLElement;
    root.setAttribute("dir", "rtl");
    fixture.detectChanges();
    const slider = root.querySelector("input")!;
    slider.value = "30";
    slider.dispatchEvent(new Event("input"));
    expect(root.querySelector("span")!.style.clipPath).toBe(
      "polygon(70% 0, 100% 0, 100% 100%, 70% 100%)"
    );
    root.setAttribute("dir", "ltr");
    slider.value = "40";
    slider.dispatchEvent(new Event("input"));
    expect(root.querySelector("span")!.style.clipPath).toBe(
      "polygon(0 0, 40% 0, 40% 100%, 0 100%)"
    );
    fixture.componentRef.setInput("unstyled", false);
    fixture.detectChanges();
    expect(root.querySelector("span")!.style.clipPath).toBe("");
  });

  it("sets aria attributes from inputs", () => {
    @Component({
      standalone: true,
      imports: [UImageCompare],
      template: `<u-image-compare [ariaLabel]="'Compare'" [tabindex]="0"></u-image-compare>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-image-compare") as HTMLElement;
    expect(root.getAttribute("aria-label")).toBe("Compare");
    expect(root.getAttribute("tabindex")).toBe("0");
  });

  it("applies host, root and slider pt sections", () => {
    const fixture = TestBed.createComponent(UImageCompare);
    fixture.componentRef.setInput("pt", {
      host: { "data-pt-host": "host" },
      root: { "data-pt-root": "root" },
      slider: { "data-pt-slider": "slider" },
    });
    fixture.detectChanges();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const slider = root.querySelector("input[type='range']") as HTMLInputElement;
    expect(root.getAttribute("data-pt-host")).toBe("host");
    expect(root.getAttribute("data-pt-root")).toBe("root");
    expect(slider.getAttribute("data-pt-slider")).toBe("slider");
  });
});
