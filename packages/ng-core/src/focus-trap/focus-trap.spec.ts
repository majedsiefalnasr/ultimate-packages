import { Component, PLATFORM_ID, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UFocusTrap } from "./focus-trap";

@Component({
  standalone: true,
  imports: [UFocusTrap],
  template: `
    <div uFocusTrap>
      <button id="first">First</button>
      <button id="last">Last</button>
    </div>
  `,
})
class TestHostComponent {}

@Component({
  standalone: true,
  imports: [UFocusTrap],
  template: `
    <button id="outside">Outside</button>
    <div uFocusTrap [uFocusTrapDisabled]="disabled()">
      <button id="first">First</button>
      <button id="last">Last</button>
    </div>
  `,
})
class DisabledHostComponent {
  disabled = signal(false);
}

@Component({
  standalone: true,
  imports: [UFocusTrap],
  template: `
    <button id="outside">Outside</button>
    <div uFocusTrap>
      <button id="first">First</button>
      <button id="last">Last</button>
    </div>
  `,
})
class TrapHostComponent {}

describe("UFocusTrap", () => {
  it("wraps focus from the last focusable element back to the first on Tab", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const last = fixture.nativeElement.querySelector("#last") as HTMLElement;
    const first = fixture.nativeElement.querySelector("#first") as HTMLElement;
    last.focus();
    const event = new KeyboardEvent("keydown", { key: "Tab", bubbles: true });
    last.dispatchEvent(event);
    expect(document.activeElement).toBe(first);
  });

  it("does nothing when uFocusTrapDisabled is true", () => {
    const fixture = TestBed.createComponent(DisabledHostComponent);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    const trap = fixture.nativeElement.querySelector("[uFocusTrap]");
    expect(trap.querySelectorAll('[data-u-hidden-focusable="true"]').length).toBe(0);
    const last = fixture.nativeElement.querySelector("#last") as HTMLElement;
    last.focus();
    last.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    expect(document.activeElement).toBe(last);
  });

  it("wraps Shift+Tab from the first focusable descendant to the last", () => {
    const fixture = TestBed.createComponent(TrapHostComponent);
    fixture.detectChanges();
    const first = fixture.nativeElement.querySelector("#first") as HTMLElement;
    const last = fixture.nativeElement.querySelector("#last") as HTMLElement;
    first.focus();
    first.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true })
    );
    expect(document.activeElement).toBe(last);
  });

  it("redirects focus entering from outside into the first focusable descendant", () => {
    const fixture = TestBed.createComponent(TrapHostComponent);
    fixture.detectChanges();
    const outside = fixture.nativeElement.querySelector("#outside") as HTMLElement;
    const first = fixture.nativeElement.querySelector("#first") as HTMLElement;
    const firstSentinel = fixture.nativeElement.querySelector(
      "[uFocusTrap] [data-u-hidden-focusable='true']"
    ) as HTMLElement;
    outside.focus();
    firstSentinel.focus();
    expect(document.activeElement).toBe(first);
  });

  it("does not redirect outside focus when disabled", () => {
    const fixture = TestBed.createComponent(DisabledHostComponent);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    const trap = fixture.nativeElement.querySelector("[uFocusTrap]");
    expect(trap.querySelectorAll('[data-u-hidden-focusable="true"]').length).toBe(0);

    const outside = fixture.nativeElement.querySelector("#outside") as HTMLElement;
    outside.focus();
    expect(document.activeElement).toBe(outside);
  });

  it("creates only one sentinel pair when the initial input change precedes ngOnInit", () => {
    const fixture = TestBed.createComponent(DisabledHostComponent);
    fixture.detectChanges();
    const trap = fixture.nativeElement.querySelector("[uFocusTrap]");
    expect(trap.querySelectorAll('[data-u-hidden-focusable="true"]')).toHaveLength(2);

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();
    expect(trap.querySelectorAll('[data-u-hidden-focusable="true"]')).toHaveLength(0);
  });

  it("does not create DOM sentinels on the server", () => {
    TestBed.overrideProvider(PLATFORM_ID, { useValue: "server" });
    const fixture = TestBed.createComponent(TrapHostComponent);
    expect(() => fixture.detectChanges()).not.toThrow();
    expect(fixture.nativeElement.querySelectorAll('[data-u-hidden-focusable="true"]')).toHaveLength(
      0
    );
  });
});
