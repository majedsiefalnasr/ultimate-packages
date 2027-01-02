import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormsModule, NgModel } from "@angular/forms";
import { afterEach, describe, expect, it, vi } from "vitest";
import { UKeyFilter, type UKeyFilterPattern } from "./key-filter";

@Component({
  standalone: true,
  imports: [UKeyFilter],
  template: `<input type="text" [uKeyFilter]="pattern" />`,
})
class TestHostComponent {
  pattern: RegExp | UKeyFilterPattern | undefined = "int";
}

function keypress(input: HTMLInputElement, key: string): boolean {
  const event = new KeyboardEvent("keypress", { key, cancelable: true });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

describe("UKeyFilter", () => {
  it("blocks a non-matching keypress for the 'int' preset", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    const prevented = keypress(input, "a");
    expect(prevented).toBe(true);
  });

  it("allows a matching keypress for the 'int' preset", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    const prevented = keypress(input, "5");
    expect(prevented).toBe(false);
  });

  it("allows the leading '-' for the 'int' preset (negative numbers)", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    const prevented = keypress(input, "-");
    expect(prevented).toBe(false);
  });

  it("blocks a non-numeric character for the 'pint' preset", () => {
    @Component({
      standalone: true,
      imports: [UKeyFilter],
      template: `<input type="text" uKeyFilter="pint" />`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    expect(keypress(input, "-")).toBe(true);
    expect(keypress(input, "3")).toBe(false);
  });

  it("accepts a custom RegExp pattern", () => {
    @Component({
      standalone: true,
      imports: [UKeyFilter],
      template: `<input type="text" [uKeyFilter]="pattern" />`,
    })
    class HostComponent {
      pattern = /^[a-c]*$/;
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    expect(keypress(input, "a")).toBe(false);
    expect(keypress(input, "z")).toBe(true);
  });

  it("blocks pasting text containing an invalid character", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    expect(paste(input, "12a3")).toBe(true);
  });

  it("allows pasting text that fully matches the pattern", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    expect(paste(input, "123")).toBe(false);
  });

  it("does not block keys when validateOnly is enabled", () => {
    @Component({
      standalone: true,
      imports: [UKeyFilter],
      template: `<input type="text" uKeyFilter="int" [validateOnly]="true" />`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
    expect(keypress(input, "a")).toBe(false);
  });
});

function paste(input: HTMLInputElement, text: string): boolean {
  const event = new Event("paste", { cancelable: true }) as ClipboardEvent;
  Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

function type(input: HTMLInputElement, value: string): void {
  input.value = value;
  input.dispatchEvent(new Event("input"));
}

@Component({
  standalone: true,
  imports: [UKeyFilter, FormsModule],
  template: `<input
    type="text"
    [uKeyFilter]="pattern"
    [validateOnly]="validateOnly"
    [(ngModel)]="value"
    #model="ngModel"
    (ngModelChange)="changes.push($event)"
  />`,
})
class ModelHostComponent {
  pattern: RegExp | UKeyFilterPattern = "int";
  validateOnly = false;
  value = "";
  changes: (string | number)[] = [];
}

async function renderModel(setup: Partial<ModelHostComponent> = {}) {
  const fixture = TestBed.createComponent(ModelHostComponent);
  Object.assign(fixture.componentInstance, setup);
  fixture.detectChanges();
  await fixture.whenStable();
  const input: HTMLInputElement = fixture.nativeElement.querySelector("input");
  const model = fixture.debugElement.children[0]!.injector.get(NgModel);
  return { fixture, input, model, host: fixture.componentInstance };
}

describe("UKeyFilter pinned behavior", () => {
  afterEach(() => vi.restoreAllMocks());

  it("validates pasted text as a whole when the pattern has a quantifier", async () => {
    const { input } = await renderModel({ pattern: /^\d{3}$/ });
    expect(paste(input, "123")).toBe(false);
    expect(paste(input, "12")).toBe(true);
  });

  it("reports validatePattern when validateOnly and the value does not match", async () => {
    const { input, model } = await renderModel({ validateOnly: true });
    type(input, "abc");
    expect(model.errors).toEqual({ validatePattern: false });
    type(input, "12");
    expect(model.errors).toBeNull();
    type(input, "");
    expect(model.errors).toBeNull();
  });

  it("re-runs form validation when validateOnly or the pattern changes (#346)", async () => {
    @Component({
      standalone: true,
      imports: [UKeyFilter, FormsModule],
      template: `<input
        type="text"
        [uKeyFilter]="pattern()"
        [validateOnly]="validateOnly()"
        ngModel="abc"
      />`,
    })
    class HostComponent {
      pattern = signal<RegExp | UKeyFilterPattern>("int");
      validateOnly = signal(false);
    }
    const fixture = TestBed.createComponent(HostComponent);
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    await settle();
    await settle();
    const model = fixture.debugElement.children[0]!.injector.get(NgModel);
    const { pattern, validateOnly } = fixture.componentInstance;
    expect(model.errors).toBeNull();
    validateOnly.set(true);
    await settle();
    expect(model.errors).toEqual({ validatePattern: false });
    pattern.set(/^[a-c]+$/);
    await settle();
    expect(model.errors).toBeNull();
    pattern.set("int");
    await settle();
    expect(model.errors).toEqual({ validatePattern: false });
    validateOnly.set(false);
    await settle();
    expect(model.errors).toBeNull();
  });

  it("does not report validatePattern without validateOnly", async () => {
    const { input, model } = await renderModel();
    type(input, "abc");
    expect(model.errors).toBeNull();
  });

  it("on Android skips keypress and reverts an invalid insertion, updating the model", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Linux; Android 14)");
    const { input, host } = await renderModel();
    expect(keypress(input, "a")).toBe(false);
    type(input, "1");
    host.changes.length = 0;
    type(input, "1a");
    expect(input.value).toBe("1");
    expect(host.value).toBe("1");
    // One emission from the revert and one from DefaultValueAccessor, as the pin does.
    expect(host.changes).toEqual(["1", "1"]);
  });

  it("on Android reverts an invalid multi-character insertion", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Linux; Android 14)");
    const { input, host } = await renderModel();
    type(input, "1");
    type(input, "1abc");
    expect(input.value).toBe("1");
    expect(host.value).toBe("1");
  });

  it("on Android keeps a pre-filled value when the first insertion is invalid", async () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Linux; Android 14)");
    const { input, host } = await renderModel({ value: "123" });
    input.dispatchEvent(new InputEvent("beforeinput", { data: "a" }));
    type(input, "123a");
    expect(input.value).toBe("123");
    expect(host.value).toBe("123");
  });

  it("does not block control keys reported by key code", async () => {
    const { input } = await renderModel();
    for (const keyCode of [9, 16, 17, 18, 19, 20, 27]) {
      const event = new KeyboardEvent("keypress", { key: "a", keyCode, cancelable: true });
      input.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
    }
  });
});
