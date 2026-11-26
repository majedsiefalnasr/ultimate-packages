import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { Theme } from "@ultimate/uix-styled";
import { describe, expect, it, vi } from "vitest";
import { UCheckbox, type UCheckboxChangeEvent } from "./checkbox";
import { checkboxStyleModule } from "./checkbox-style";

function render(inputs: Record<string, unknown> = {}) {
  const fixture = TestBed.createComponent(UCheckbox);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  const host = fixture.nativeElement as HTMLElement;
  const input = host.querySelector("input") as HTMLInputElement;
  const box = host.querySelector(".u-checkbox-box") as HTMLElement;
  return { fixture, component: fixture.componentInstance, host, input, box };
}

function click(fixture: { detectChanges(): void }, input: HTMLInputElement): void {
  input.click();
  fixture.detectChanges();
}

describe("UCheckbox", () => {
  it("renders a native input[type=checkbox] and a box", () => {
    const { host, input, box } = render();
    expect(input.type).toBe("checkbox");
    expect(box).not.toBeNull();
    expect(host.classList.contains("u-checkbox")).toBe(true);
    expect(host.classList.contains("u-component")).toBe(true);
    expect(input.classList.contains("u-checkbox-input")).toBe(true);
  });

  it("leaves Space to the native input", () => {
    const { input } = render({ binary: true });
    const event = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
    expect(input.checked).toBe(false);
  });

  describe("binary mode", () => {
    it("writes true and false by default", () => {
      const { fixture, component, input, host } = render({ binary: true });
      click(fixture, input);
      expect(component.modelValue()).toBe(true);
      expect(component.checked()).toBe(true);
      expect(input.checked).toBe(true);
      expect(host.classList.contains("u-checkbox-checked")).toBe(true);
      expect(host.classList.contains("p-highlight")).toBe(true);
      click(fixture, input);
      expect(component.modelValue()).toBe(false);
      expect(component.checked()).toBe(false);
      expect(input.checked).toBe(false);
    });

    it("compares with and writes trueValue and falseValue", () => {
      const { fixture, component, input } = render({
        binary: true,
        trueValue: "yes",
        falseValue: "no",
      });
      click(fixture, input);
      expect(component.modelValue()).toBe("yes");
      expect(input.checked).toBe(true);
      click(fixture, input);
      expect(component.modelValue()).toBe("no");
      expect(input.checked).toBe(false);
    });

    it("integrates with a FormControl in both directions", () => {
      @Component({
        standalone: true,
        imports: [UCheckbox, ReactiveFormsModule],
        template: `<u-checkbox [formControl]="control" binary />`,
      })
      class HostComponent {
        control = new FormControl(false);
      }
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
      fixture.componentInstance.control.setValue(true);
      fixture.detectChanges();
      expect(input.checked).toBe(true);
      click(fixture, input);
      expect(fixture.componentInstance.control.value).toBe(false);
    });
  });

  describe("array mode", () => {
    @Component({
      standalone: true,
      imports: [UCheckbox, ReactiveFormsModule],
      template: `
        <u-checkbox [formControl]="control" [value]="first" />
        <u-checkbox [formControl]="control" [value]="second" />
      `,
    })
    class GroupHostComponent {
      first = { id: 1 };
      second = { id: 2 };
      control = new FormControl<Array<{ id: number }> | null>(null);
    }

    function renderGroup() {
      const fixture = TestBed.createComponent(GroupHostComponent);
      fixture.detectChanges();
      const inputs = Array.from(
        fixture.nativeElement.querySelectorAll("input") as NodeListOf<HTMLInputElement>
      );
      return { fixture, control: fixture.componentInstance.control, inputs };
    }

    it("adds and removes the item from one shared array", () => {
      const { fixture, control, inputs } = renderGroup();
      click(fixture, inputs[0]);
      expect(control.value).toEqual([{ id: 1 }]);
      click(fixture, inputs[1]);
      expect(control.value).toEqual([{ id: 1 }, { id: 2 }]);
      click(fixture, inputs[0]);
      expect(control.value).toEqual([{ id: 2 }]);
    });

    it("matches items by value, not by reference", () => {
      const { fixture, control, inputs } = renderGroup();
      control.setValue([{ id: 2 }]);
      fixture.detectChanges();
      expect(inputs.map((input) => input.checked)).toEqual([false, true]);
      click(fixture, inputs[1]);
      expect(control.value).toEqual([]);
    });

    it("starts a new array when there is no value", () => {
      const { fixture, component, input } = render({ value: "a" });
      click(fixture, input);
      expect(component.modelValue()).toEqual(["a"]);
    });
  });

  describe("indeterminate", () => {
    it("shows the minus icon, the native mixed state and an unchecked checkbox", () => {
      const { fixture, component, input, host } = render({ binary: true, indeterminate: true });
      component.writeValue(true);
      fixture.detectChanges();
      expect(input.indeterminate).toBe(true);
      expect(input.checked).toBe(false);
      expect(component.checked()).toBe(false);
      expect(host.querySelector("u-minus-icon")).not.toBeNull();
      expect(host.querySelector("u-check-icon")).toBeNull();
    });

    it("is cleared by the first change, which writes trueValue", () => {
      const { fixture, component, input, host } = render({ binary: true, indeterminate: true });
      component.writeValue(true);
      fixture.detectChanges();
      click(fixture, input);
      expect(component.modelValue()).toBe(true);
      expect(input.indeterminate).toBe(false);
      expect(input.checked).toBe(true);
      expect(host.querySelector("u-minus-icon")).toBeNull();
      expect(host.querySelector("u-check-icon")).not.toBeNull();
    });

    it("removes the item in array mode and keeps the input in step", () => {
      const { fixture, component, input } = render({ value: "a", indeterminate: true });
      component.writeValue(["a", "b"]);
      fixture.detectChanges();
      click(fixture, input);
      expect(component.modelValue()).toEqual(["b"]);
      expect(input.checked).toBe(false);
      expect(input.indeterminate).toBe(false);
    });

    it("follows a later change of the indeterminate input", () => {
      const { fixture, input } = render({ binary: true });
      fixture.componentRef.setInput("indeterminate", true);
      fixture.detectChanges();
      expect(input.indeterminate).toBe(true);
      fixture.componentRef.setInput("indeterminate", false);
      fixture.detectChanges();
      expect(input.indeterminate).toBe(false);
    });
  });

  describe("disabled and readonly", () => {
    it("disables the native input and ignores clicks", () => {
      const { fixture, component, input, host } = render({ binary: true, disabled: true });
      expect(input.disabled).toBe(true);
      expect(host.classList.contains("p-disabled")).toBe(true);
      click(fixture, input);
      expect(component.checked()).toBe(false);
    });

    it("respects CVA setDisabledState independent of the disabled input", () => {
      const { fixture, component, input } = render();
      component.setDisabledState(true);
      fixture.detectChanges();
      expect(input.disabled).toBe(true);
    });

    it("blocks a readonly change and restores the native checked state", () => {
      const { fixture, component, input } = render({ binary: true, readonly: true });
      const changed = vi.fn();
      component.onChange.subscribe(changed);
      click(fixture, input);
      expect(component.checked()).toBe(false);
      expect(input.checked).toBe(false);
      expect(input.hasAttribute("readonly")).toBe(true);
      expect(changed).not.toHaveBeenCalled();
    });

    it("keeps the mixed state when a readonly change is blocked", () => {
      const { fixture, input } = render({ binary: true, readonly: true, indeterminate: true });
      click(fixture, input);
      expect(input.indeterminate).toBe(true);
      expect(input.checked).toBe(false);
    });
  });

  describe("events, focus and touched", () => {
    it("emits onChange with the native event and the new value", () => {
      const { fixture, component, input } = render({ binary: true });
      const events: UCheckboxChangeEvent[] = [];
      component.onChange.subscribe((event) => events.push(event));
      click(fixture, input);
      expect(events).toHaveLength(1);
      expect(events[0].checked).toBe(true);
      expect(events[0].originalEvent.type).toBe("change");
    });

    it("emits onFocus and onBlur and marks the control touched on blur, not on change", () => {
      @Component({
        standalone: true,
        imports: [UCheckbox, ReactiveFormsModule],
        template: `<u-checkbox
          [formControl]="control"
          binary
          (onFocus)="focused($event)"
          (onBlur)="blurred($event)"
        />`,
      })
      class HostComponent {
        control = new FormControl(false);
        focused = vi.fn();
        blurred = vi.fn();
      }
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
      input.dispatchEvent(new FocusEvent("focus"));
      expect(fixture.componentInstance.focused).toHaveBeenCalledTimes(1);
      click(fixture, input);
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
      const fixture = TestBed.createComponent(UCheckbox);
      document.body.appendChild(fixture.nativeElement);
      fixture.componentRef.setInput("autofocus", true);
      fixture.detectChanges();
      await new Promise((resolve) => setTimeout(resolve));
      const input = fixture.nativeElement.querySelector("input");
      expect(input.hasAttribute("autofocus")).toBe(true);
      expect(document.activeElement).toBe(input);
      fixture.nativeElement.remove();
    });
  });

  describe("native input attributes", () => {
    it("forwards the attributes to the input", () => {
      const { input } = render({
        inputId: "agree",
        name: "terms",
        value: "yes",
        required: true,
        tabindex: 3,
        ariaLabel: "Agree",
        ariaLabelledBy: "agree-label",
        inputClass: "custom-input",
        inputStyle: { outline: "1px solid red" },
        invalid: true,
      });
      expect(input.id).toBe("agree");
      expect(input.name).toBe("terms");
      expect(input.getAttribute("value")).toBe("yes");
      expect(input.required).toBe(true);
      expect(input.getAttribute("tabindex")).toBe("3");
      expect(input.getAttribute("aria-label")).toBe("Agree");
      expect(input.getAttribute("aria-labelledby")).toBe("agree-label");
      expect(input.classList.contains("u-checkbox-input")).toBe(true);
      expect(input.classList.contains("custom-input")).toBe(true);
      expect(input.style.outline).toBe("1px solid red");
      expect(input.getAttribute("aria-invalid")).toBe("true");
    });

    it("omits the optional attributes when they are not set", () => {
      const { input } = render();
      for (const name of [
        "id",
        "name",
        "value",
        "required",
        "readonly",
        "tabindex",
        "aria-label",
        "aria-labelledby",
        "aria-invalid",
      ]) {
        expect(input.hasAttribute(name), name).toBe(false);
      }
    });

    it("takes its accessible name from an external label through inputId", () => {
      @Component({
        standalone: true,
        imports: [UCheckbox],
        template: `<label for="terms">Accept terms</label><u-checkbox inputId="terms" binary />`,
      })
      class HostComponent {}
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const input = fixture.nativeElement.querySelector("input") as HTMLInputElement;
      expect(input.labels?.[0]?.textContent).toBe("Accept terms");
    });
  });

  describe("state classes and data hooks", () => {
    it("adds the invalid, filled and size classes", () => {
      const { fixture, host } = render({ invalid: true, variant: "filled", size: "small" });
      for (const name of ["p-invalid", "p-variant-filled", "u-checkbox-sm", "u-inputfield-sm"]) {
        expect(host.classList.contains(name), name).toBe(true);
      }
      fixture.componentRef.setInput("size", "large");
      fixture.detectChanges();
      expect(host.classList.contains("u-checkbox-lg")).toBe(true);
      expect(host.classList.contains("u-inputfield-lg")).toBe(true);
      expect(host.classList.contains("u-checkbox-sm")).toBe(false);
    });

    it("keeps PrimeNG's rule for a dirty invalid form control", () => {
      expect(checkboxStyleModule.css).toContain(".u-checkbox.ng-invalid.ng-dirty .u-checkbox-box");
    });

    it("sets the data-p attributes on the root, box and icon", () => {
      const { fixture, component, host, box } = render({
        binary: true,
        disabled: true,
        size: "small",
      });
      component.writeValue(true);
      fixture.detectChanges();
      expect(host.getAttribute("data-p-highlight")).toBe("true");
      expect(host.getAttribute("data-p-checked")).toBe("true");
      expect(host.getAttribute("data-p-disabled")).toBe("true");
      expect(host.getAttribute("data-p")).toBe("checked disabled small");
      expect(box.getAttribute("data-p")).toBe("checked disabled small");
      expect(box.querySelector("u-check-icon")?.getAttribute("data-p")).toBe(
        "checked disabled small"
      );
    });
  });

  describe("icons", () => {
    it("renders the check icon only when checked, hidden from assistive technology", () => {
      const { fixture, input, box } = render({ binary: true });
      expect(box.children).toHaveLength(0);
      click(fixture, input);
      const icon = box.querySelector("u-check-icon") as HTMLElement;
      expect(icon.classList.contains("u-checkbox-icon")).toBe(true);
      expect(icon.getAttribute("aria-hidden")).toBe("true");
      expect(icon.querySelector("svg")).not.toBeNull();
    });

    it("renders a span with checkboxIcon instead of the default icon", () => {
      const { fixture, input, box } = render({ binary: true, checkboxIcon: "pi pi-star" });
      click(fixture, input);
      const icon = box.querySelector("span") as HTMLElement;
      expect(icon.className.split(" ").sort()).toEqual(["pi", "pi-star", "u-checkbox-icon"]);
      expect(box.querySelector("u-check-icon")).toBeNull();
    });

    it("lets an #icon template replace the icons", () => {
      @Component({
        standalone: true,
        imports: [UCheckbox],
        template: `
          <u-checkbox binary>
            <ng-template #icon let-checked="checked" let-class="class">
              <b [class]="class">{{ checked ? "on" : "off" }}</b>
            </ng-template>
          </u-checkbox>
        `,
      })
      class HostComponent {}
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      const icon = () => fixture.nativeElement.querySelector(".u-checkbox-box b") as HTMLElement;
      expect(icon().textContent).toBe("off");
      expect(icon().className).toBe("u-checkbox-icon");
      click(fixture, fixture.nativeElement.querySelector("input"));
      expect(icon().textContent).toBe("on");
      expect(fixture.nativeElement.querySelector("u-check-icon")).toBeNull();
    });
  });

  describe("pass-through, unstyled and dt", () => {
    it("applies pt sections to the root, input, box and icon", () => {
      const { fixture, input, host, box } = render({
        binary: true,
        pt: {
          root: { "data-pt": "root" },
          input: { "data-pt": "input" },
          box: { "data-pt": "box" },
          icon: { "data-pt": "icon" },
        },
      });
      click(fixture, input);
      expect(host.getAttribute("data-pt")).toBe("root");
      expect(input.getAttribute("data-pt")).toBe("input");
      expect(box.getAttribute("data-pt")).toBe("box");
      expect(box.querySelector("u-check-icon")?.getAttribute("data-pt")).toBe("icon");
    });

    it("passes the instance to a pt function", () => {
      let seen: unknown;
      const { component } = render({
        pt: {
          box: ({ instance }: { instance: unknown }) => {
            seen = instance;
            return {};
          },
        },
      });
      expect(seen).toBe(component);
    });

    it("renders no Ultimate classes when unstyled", () => {
      const { host } = render({ unstyled: true });
      expect(host.classList.contains("u-checkbox")).toBe(false);
      expect(host.querySelector(".u-checkbox-box")).toBeNull();
      expect(host.querySelector(".u-checkbox-input")).toBeNull();
    });

    it("scopes the dt tokens to the instance", () => {
      Theme.setTheme({
        preset: { components: { checkbox: { width: "1rem" } } },
        options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
      });
      const { host } = render({ dt: { width: "3rem" } });
      const attr = host.getAttributeNames().find((name) => name.startsWith("pc"));
      expect(attr).toBeDefined();
      const scoped = document.head.querySelector(`style[data-u-ng-style="${attr}-checkbox"]`);
      expect(scoped?.textContent).toContain("--u-checkbox-width:3rem");
    });
  });

  it("modelValue and $filled follow values written through Angular Forms", () => {
    const { component } = render({ binary: true });
    expect(component.$filled()).toBe(false);
    component.writeValue(true);
    expect(component.modelValue()).toBe(true);
    expect(component.$filled()).toBe(true);
  });

  it("re-renders when the same array is written again after a change in place", () => {
    const { fixture, component, input } = render({ value: "a" });
    const list: string[] = [];
    component.writeValue(list);
    fixture.detectChanges();
    list.push("a");
    component.writeValue(list);
    fixture.detectChanges();
    expect(input.checked).toBe(true);
  });

  it("invokes writeControlValue exactly once per CVA write", () => {
    @Component({
      standalone: true,
      imports: [UCheckbox, ReactiveFormsModule],
      template: `<u-checkbox [formControl]="control" binary />`,
    })
    class HostComponent {
      control = new FormControl(false);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const checkbox = fixture.debugElement.query((de) => de.name === "u-checkbox")
      .componentInstance as UCheckbox;
    const spy = vi.spyOn(checkbox, "writeControlValue");
    fixture.componentInstance.control.setValue(true);
    fixture.detectChanges();
    expect(spy).toHaveBeenCalledTimes(1);
  });
});
