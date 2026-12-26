import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UltimateConfig, ngCoreStyleSheetFor } from "@ultimate/ng-core";
import { URipple } from "./ripple";

@Component({
  standalone: true,
  imports: [URipple],
  template: `<button uRipple>Click</button>`,
})
class TestHostComponent {}

beforeEach(() => {
  TestBed.inject(UltimateConfig).ripple.set(true);
});

afterEach(() => {
  vi.useRealTimers();
  ngCoreStyleSheetFor(document).clear();
  TestBed.inject(UltimateConfig).unstyled.set(false);
});

describe("URipple", () => {
  it("creates an idle ink span with semantics and registers structural CSS and theme variables", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button: HTMLElement = fixture.nativeElement.querySelector("button");
    const ink = button.querySelector(".u-ink") as HTMLElement;

    expect(ink).not.toBeNull();
    expect(ink.getAttribute("data-u-ink")).toBe("true");
    expect(ink.getAttribute("data-u-ink-active")).toBe("false");
    expect(ink.getAttribute("aria-hidden")).toBe("true");
    expect(ink.getAttribute("role")).toBe("presentation");

    const sheet = ngCoreStyleSheetFor(document);
    expect(sheet.has("ripple")).toBe(true);
    expect(sheet.getStyles().get("ripple")?.css).toContain(".u-ink");
  });

  it("activates on mousedown and clears on animationend", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button: HTMLElement = fixture.nativeElement.querySelector("button");
    const ink = button.querySelector(".u-ink") as HTMLElement;

    button.dispatchEvent(new MouseEvent("mousedown", { clientX: 5, clientY: 5, bubbles: true }));
    expect(ink.classList.contains("u-ink-active")).toBe(true);
    expect(ink.getAttribute("data-u-ink-active")).toBe("true");

    ink.dispatchEvent(new Event("animationend"));
    expect(ink.classList.contains("u-ink-active")).toBe(false);
    expect(ink.getAttribute("data-u-ink-active")).toBe("false");
  });

  it("clears active ink after 401ms timeout fallback", () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button: HTMLElement = fixture.nativeElement.querySelector("button");
    const ink = button.querySelector(".u-ink") as HTMLElement;

    button.dispatchEvent(new MouseEvent("mousedown", { clientX: 5, clientY: 5, bubbles: true }));
    expect(ink.classList.contains("u-ink-active")).toBe(true);

    vi.advanceTimersByTime(401);
    expect(ink.classList.contains("u-ink-active")).toBe(false);
    expect(ink.getAttribute("data-u-ink-active")).toBe("false");
  });

  it("removes and restores the ink when UltimateConfig.ripple toggles", () => {
    const config = TestBed.inject(UltimateConfig);
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button: HTMLElement = fixture.nativeElement.querySelector("button");

    expect(button.querySelector(".u-ink")).not.toBeNull();

    config.ripple.set(false);
    fixture.detectChanges();
    expect(button.querySelector(".u-ink")).toBeNull();

    config.ripple.set(true);
    fixture.detectChanges();
    expect(button.querySelector(".u-ink")).not.toBeNull();
  });

  it("registers no component CSS when UltimateConfig.unstyled is true", () => {
    TestBed.inject(UltimateConfig).unstyled.set(true);
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector(".u-ink")).not.toBeNull();
    expect(ngCoreStyleSheetFor(document).has("ripple")).toBe(false);
  });
});
