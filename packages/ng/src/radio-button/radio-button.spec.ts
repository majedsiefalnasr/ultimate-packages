import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { Theme } from "@ultimate/uix-styled";
import { describe, expect, it, vi } from "vitest";
import { URadioButton, type URadioButtonClickEvent } from "./radio-button";

function render(inputs: Record<string, unknown> = {}) {
  const fixture = TestBed.createComponent(URadioButton);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  const host = fixture.nativeElement as HTMLElement;
  const input = host.querySelector("input") as HTMLInputElement;
  const box = host.querySelector(".u-radio-button-box") as HTMLElement;
  return { fixture, component: fixture.componentInstance, host, input, box };
}

describe("URadioButton", () => {
  it("renders a native input[type=radio]", () => {
    const fixture = TestBed.createComponent(URadioButton);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[type="radio"]');
    expect(input).not.toBeNull();
  });

  it("checks the native input on click when value matches", () => {
    const fixture = TestBed.createComponent(URadioButton);
    fixture.componentRef.setInput("value", "option1");
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[type="radio"]');
    input.click();
    fixture.detectChanges();
    expect(input.checked).toBe(true);
    expect(fixture.componentInstance.checked()).toBe(true);
  });

  it("binary mode toggles a boolean value instead of matching against value()", () => {
    const fixture = TestBed.createComponent(URadioButton);
    fixture.componentRef.setInput("binary", true);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[type="radio"]');
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.modelValue()).toBe(true);
  });

  it("respects the disabled input by disabling the native input and ignoring clicks", () => {
    const fixture = TestBed.createComponent(URadioButton);
    fixture.componentRef.setInput("disabled", true);
    fixture.componentRef.setInput("value", "option1");
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[type="radio"]');
    expect(input.disabled).toBe(true);
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.checked()).toBe(false);
  });

  it("respects CVA setDisabledState independent of the disabled input", () => {
    const fixture = TestBed.createComponent(URadioButton);
    fixture.detectChanges();
    fixture.componentInstance.setDisabledState(true);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[type="radio"]');
    expect(input.disabled).toBe(true);
  });

  it("native name grouping: radios sharing a name are mutually exclusive via the browser", () => {
    @Component({
      standalone: true,
      imports: [URadioButton],
      template: `
        <u-radio-button name="group" value="a" />
        <u-radio-button name="group" value="b" />
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const inputs = fixture.nativeElement.querySelectorAll('input[type="radio"]');
    inputs[0].click();
    fixture.detectChanges();
    expect(inputs[0].checked).toBe(true);
    inputs[1].click();
    fixture.detectChanges();
    expect(inputs[1].checked).toBe(true);
    expect(inputs[0].checked).toBe(false);
  });

  it("integrates with FormControl — writeValue reflects into the radio, user interaction propagates back", () => {
    @Component({
      standalone: true,
      imports: [URadioButton, ReactiveFormsModule],
      template: `<u-radio-button [formControl]="control" value="option1" />`,
    })
    class HostComponent {
      control = new FormControl<string | null>(null);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input[type="radio"]');
    input.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.control.value).toBe("option1");
  });

  it("modelValue synchronizes with values written through Angular Forms", () => {
    @Component({
      standalone: true,
      imports: [URadioButton, ReactiveFormsModule],
      template: `<u-radio-button [formControl]="control" value="option1" />`,
    })
    class HostComponent {
      control = new FormControl<string | null>(null);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const radio = fixture.debugElement.query((de) => de.name === "u-radio-button")
      .componentInstance as URadioButton;

    fixture.componentInstance.control.setValue("option1");
    fixture.detectChanges();
    expect(radio.modelValue()).toBe("option1");
    expect(radio.checked()).toBe(true);
  });

  it("writeControlValue is invoked exactly once per real CVA write — no double-write or feedback loop", () => {
    @Component({
      standalone: true,
      imports: [URadioButton, ReactiveFormsModule],
      template: `<u-radio-button [formControl]="control" value="option1" />`,
    })
    class HostComponent {
      control = new FormControl<string | null>(null);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const radio = fixture.debugElement.query((de) => de.name === "u-radio-button")
      .componentInstance as URadioButton;
    const spy = vi.spyOn(radio, "writeControlValue");

    fixture.componentInstance.control.setValue("option1");
    fixture.detectChanges();

    expect(spy).toHaveBeenCalledTimes(1);
  });

  describe("native input attributes", () => {
    it("carries id, required, tabindex and aria-labelledby", () => {
      const { input } = render({
        inputId: "radio-1",
        required: true,
        tabindex: "3",
        ariaLabelledBy: "label-1",
      });
      expect(input.id).toBe("radio-1");
      expect(input.hasAttribute("required")).toBe(true);
      expect(input.getAttribute("tabindex")).toBe("3");
      expect(input.getAttribute("aria-labelledby")).toBe("label-1");
    });

    it("omits the optional attributes when they are not set", () => {
      const { input } = render();
      for (const name of ["id", "required", "tabindex", "aria-labelledby", "aria-invalid"]) {
        expect(input.hasAttribute(name)).toBe(false);
      }
    });

    it("shows the invalid state", () => {
      const { host, input } = render({ invalid: true });
      expect(host.classList.contains("p-invalid")).toBe(true);
      expect(input.getAttribute("aria-invalid")).toBe("true");
    });

    it("applies the size and variant classes", () => {
      const { host } = render({ size: "small", variant: "filled" });
      expect(host.classList.contains("u-radio-button-sm")).toBe(true);
      expect(host.classList.contains("p-variant-filled")).toBe(true);
    });
  });

  describe("events, focus and touched", () => {
    it("emits onClick with the native event and the selected value", () => {
      const { fixture, component, input } = render({ value: "option1" });
      const events: URadioButtonClickEvent[] = [];
      component.onClick.subscribe((event) => events.push(event));
      input.click();
      fixture.detectChanges();
      expect(events).toHaveLength(1);
      expect(events[0].value).toBe("option1");
      expect(events[0].originalEvent.type).toBe("change");
    });

    it("emits onFocus and onBlur and marks the control touched on blur, not on change", () => {
      @Component({
        standalone: true,
        imports: [URadioButton, ReactiveFormsModule],
        template: `<u-radio-button
          [formControl]="control"
          value="a"
          (onFocus)="focused($event)"
          (onBlur)="blurred($event)"
        />`,
      })
      class HostComponent {
        control = new FormControl<string | null>(null);
        focused = vi.fn();
        blurred = vi.fn();
      }
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
      input.dispatchEvent(new FocusEvent("focus"));
      expect(fixture.componentInstance.focused).toHaveBeenCalledTimes(1);
      input.click();
      fixture.detectChanges();
      expect(fixture.componentInstance.control.touched).toBe(false);
      input.dispatchEvent(new FocusEvent("blur"));
      expect(fixture.componentInstance.blurred).toHaveBeenCalledTimes(1);
      expect(fixture.componentInstance.control.touched).toBe(true);
    });

    it("focuses the native input through focus()", () => {
      const { component, host, input } = render();
      document.body.appendChild(host);
      component.focus();
      expect(document.activeElement).toBe(input);
      host.remove();
    });

    it("focuses the input on load with autofocus", async () => {
      const fixture = TestBed.createComponent(URadioButton);
      document.body.appendChild(fixture.nativeElement);
      fixture.componentRef.setInput("autofocus", true);
      fixture.detectChanges();
      await new Promise((resolve) => setTimeout(resolve));
      const input = fixture.nativeElement.querySelector("input");
      expect(document.activeElement).toBe(input);
      fixture.nativeElement.remove();
    });
  });

  describe("pass-through, unstyled and dt", () => {
    it("applies pt sections to the root, input, box and icon", () => {
      const { host, input, box } = render({
        pt: {
          root: { "data-pt": "root" },
          input: { "data-pt": "input" },
          box: { "data-pt": "box" },
          icon: { "data-pt": "icon" },
        },
      });
      expect(host.getAttribute("data-pt")).toBe("root");
      expect(input.getAttribute("data-pt")).toBe("input");
      expect(box.getAttribute("data-pt")).toBe("box");
      expect(box.firstElementChild?.getAttribute("data-pt")).toBe("icon");
    });

    it("renders no Ultimate classes when unstyled", () => {
      const { host } = render({ unstyled: true });
      expect(host.classList.contains("u-radio-button")).toBe(false);
      expect(host.querySelector(".u-radio-button-box")).toBeNull();
      expect(host.querySelector(".u-radio-button-input")).toBeNull();
    });

    it("scopes the dt tokens to the instance", () => {
      Theme.setTheme({
        preset: { components: { radiobutton: { width: "1rem" } } },
        options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
      });
      const { host } = render({ dt: { width: "3rem" } });
      const attr = host.getAttributeNames().find((name) => name.startsWith("pc"));
      expect(attr).toBeDefined();
      const scoped = document.head.querySelector(`style[data-u-ng-style="${attr}-radiobutton"]`);
      expect(scoped?.textContent).toContain("--u-radiobutton-width:3rem");
    });
  });

  describe("sibling checked state", () => {
    @Component({
      standalone: true,
      imports: [URadioButton, ReactiveFormsModule],
      template: `
        <u-radio-button name="g" value="a" [formControl]="control" />
        <u-radio-button name="g" value="b" [formControl]="control" />
      `,
    })
    class SharedControlHost {
      control = new FormControl<string | null>(null);
    }

    @Component({
      standalone: true,
      imports: [URadioButton],
      template: `
        <u-radio-button name="g" value="a" />
        <u-radio-button name="g" value="b" />
      `,
    })
    class NameOnlyHost {}

    @Component({
      standalone: true,
      imports: [URadioButton],
      template: `
        <form><u-radio-button name="g" value="a" /></form>
        <form><u-radio-button name="g" value="b" /></form>
      `,
    })
    class TwoFormsHost {}

    @Component({
      standalone: true,
      imports: [URadioButton],
      template: `
        <u-radio-button name="g1" value="a" />
        <u-radio-button name="g2" value="b" />
      `,
    })
    class TwoNamesHost {}

    async function clickBoth(host: new () => unknown) {
      const fixture = TestBed.createComponent(host);
      const settle = async () => {
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
      };
      await settle();
      const hosts = Array.from(
        fixture.nativeElement.querySelectorAll("u-radio-button")
      ) as HTMLElement[];
      const inputs = Array.from(
        fixture.nativeElement.querySelectorAll("input")
      ) as HTMLInputElement[];
      inputs[0].click();
      await settle();
      inputs[1].click();
      await settle();
      return hosts.map((el) => el.classList.contains("u-radio-button-checked"));
    }

    it("drops the checked state on the sibling that shares one FormControl", async () => {
      expect(await clickBoth(SharedControlHost)).toEqual([false, true]);
    });

    it("drops the checked state on a sibling with the same name and no binding", async () => {
      expect(await clickBoth(NameOnlyHost)).toEqual([false, true]);
    });

    it("leaves radios with the same name in another form alone", async () => {
      expect(await clickBoth(TwoFormsHost)).toEqual([true, true]);
    });

    it("leaves radios with a different name alone", async () => {
      expect(await clickBoth(TwoNamesHost)).toEqual([true, true]);
    });
  });
});
