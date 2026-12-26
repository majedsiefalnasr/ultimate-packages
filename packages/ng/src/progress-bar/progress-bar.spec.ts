import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UProgressBar } from "./progress-bar";

describe("UProgressBar", () => {
  it("renders a determinate bar with the value width and label text", () => {
    @Component({
      standalone: true,
      imports: [UProgressBar],
      template: `<u-progress-bar [value]="42"></u-progress-bar>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const value = fixture.nativeElement.querySelector(".u-progress-bar-value") as HTMLElement;
    expect(value.style.width).toBe("42%");
    expect(fixture.nativeElement.querySelector(".u-progress-bar-label")?.textContent?.trim()).toBe(
      "42%"
    );
  });

  it("hides the label when showValue is false", () => {
    @Component({
      standalone: true,
      imports: [UProgressBar],
      template: `<u-progress-bar [value]="50" [showValue]="false"></u-progress-bar>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-progress-bar-label")).toBeFalsy();
  });

  it("renders indeterminate mode without a value/label", () => {
    @Component({
      standalone: true,
      imports: [UProgressBar],
      template: `<u-progress-bar mode="indeterminate"></u-progress-bar>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-progress-bar-label")).toBeFalsy();
    expect(
      fixture.nativeElement
        .querySelector(".u-progress-bar")
        ?.classList.contains("u-progress-bar-indeterminate")
    ).toBe(true);
  });

  it("sets role=progressbar and aria-valuenow in determinate mode", () => {
    @Component({
      standalone: true,
      imports: [UProgressBar],
      template: `<u-progress-bar [value]="75"></u-progress-bar>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-progress-bar");
    expect(root?.getAttribute("role")).toBe("progressbar");
    expect(root?.getAttribute("aria-valuenow")).toBe("75");
  });

  it("appends a custom unit to the value label", () => {
    @Component({
      standalone: true,
      imports: [UProgressBar],
      template: `<u-progress-bar [value]="3" unit=" MB"></u-progress-bar>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-progress-bar-label")?.textContent?.trim()).toBe(
      "3 MB"
    );
  });
});

@Component({
  standalone: true,
  imports: [UProgressBar],
  template: `<u-progress-bar [showValue]="false">
    <ng-template #content let-value>custom {{ value ?? "none" }}</ng-template>
  </u-progress-bar>`,
})
class ContentHost {}

@Component({
  standalone: true,
  imports: [UProgressBar],
  template: `<u-progress-bar
    id="upload"
    class="mine"
    style="height: 4px"
    aria-label="Upload"
  ></u-progress-bar>`,
})
class AttributesHost {}

describe("UProgressBar Prime parity", () => {
  function render(inputs: Record<string, unknown> = {}) {
    const fixture = TestBed.createComponent(UProgressBar);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const part = (name: string) => root.querySelector<HTMLElement>(`.u-progress-bar-${name}`);
    return { fixture, root, part };
  }

  it("has no default value: no label text and no aria-valuenow", () => {
    const { root, part } = render();
    expect(part("label")?.textContent?.trim()).toBe("");
    expect(part("value")?.style.width).toBe("");
    expect(root.hasAttribute("aria-valuenow")).toBe(false);
  });

  it.each([0, null])("hides the label text for value %s", (value) => {
    const { part } = render({ value });
    expect(part("label")?.textContent?.trim()).toBe("");
  });

  it("keeps aria-valuenow in indeterminate mode when a value is given", () => {
    const { root } = render({ mode: "indeterminate", value: 30 });
    expect(root.getAttribute("aria-valuenow")).toBe("30");
    expect(root.getAttribute("aria-valuemin")).toBe("0");
    expect(root.getAttribute("aria-valuemax")).toBe("100");
    expect(root.hasAttribute("aria-level")).toBe(false);
  });

  it("replaces the label with the content template, even without a value", () => {
    const fixture = TestBed.createComponent(ContentHost);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-progress-bar-label")?.textContent?.trim()).toBe(
      "custom none"
    );
  });

  it.each(["determinate", "indeterminate"])("applies color and valueStyleClass (%s)", (mode) => {
    const { part } = render({ mode, color: "rgb(255, 0, 0)", valueStyleClass: "a b" });
    expect(part("value")?.style.background).toBe("rgb(255, 0, 0)");
    expect(part("value")?.classList.contains("a")).toBe(true);
    expect(part("value")?.classList.contains("b")).toBe(true);
  });

  it("keeps class, style, id and native attributes on the root", () => {
    const fixture = TestBed.createComponent(AttributesHost);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("u-progress-bar") as HTMLElement;
    expect(root.id).toBe("upload");
    expect(root.classList.contains("mine")).toBe(true);
    expect(root.classList.contains("u-progress-bar")).toBe(true);
    expect(root.style.height).toBe("4px");
    expect(root.getAttribute("aria-label")).toBe("Upload");
  });

  it("applies pt sections, also with ptOptions set", () => {
    const { root, part } = render({
      value: 50,
      pt: { root: { "data-r": "1" }, value: { "data-v": "1" }, label: { class: "lbl" } },
    });
    expect(root.getAttribute("data-r")).toBe("1");
    expect(part("value")?.getAttribute("data-v")).toBe("1");
    expect(part("label")?.classList.contains("lbl")).toBe(true);

    const replaced = render({
      value: 50,
      pt: { value: { class: "only" } },
      ptOptions: { mergeProps: false },
    });
    expect(replaced.root.querySelector(".only")).not.toBeNull();
  });

  it("drops its classes when unstyled", () => {
    const { root } = render({ value: 50, unstyled: true, valueStyleClass: "mine" });
    expect(root.getAttribute("class") || "").toBe("");
    expect(root.firstElementChild?.getAttribute("class")).toBe("mine");
  });

  it("applies a per-instance dt as a scoped style and removes it with the component", () => {
    const { root, fixture } = render({ dt: { value: { background: "rgb(1, 2, 3)" } } });
    const attr = Array.from(root.attributes).find((a) => a.name.startsWith("pc"));
    expect(attr).toBeDefined();
    const scoped = () =>
      Array.from(document.head.querySelectorAll("style")).some((s) =>
        s.textContent?.includes("rgb(1, 2, 3)")
      );
    expect(scoped()).toBe(true);
    fixture.destroy();
    expect(scoped()).toBe(false);
  });
});
