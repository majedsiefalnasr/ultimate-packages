import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { Router, provideRouter } from "@angular/router";
import { describe, expect, it, vi } from "vitest";
import type { UMenuItem } from "@ultimate/ng-core";
import { USteps, type UStepsItem } from "./steps";

@Component({ standalone: true, template: "" })
class Blank {}

const items: UMenuItem[] = [{ label: "A" }, { label: "B" }, { label: "C" }];

function setup(inputs: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([
        { path: "a", component: Blank },
        { path: "b", component: Blank },
      ]),
    ],
  });
  const fixture = TestBed.createComponent(USteps);
  for (const [name, value] of Object.entries({ model: items, ...inputs })) {
    fixture.componentRef.setInput(name, value);
  }
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  return {
    fixture,
    el,
    lis: () => Array.from(el.querySelectorAll("li")),
    links: () => Array.from(el.querySelectorAll("a")),
    tabIndexes: () => Array.from(el.querySelectorAll("a")).map((a) => a.getAttribute("tabindex")),
  };
}

const press = (target: HTMLElement, code: string) => {
  const event = new KeyboardEvent("keydown", { code, bubbles: true, cancelable: true });
  target.dispatchEvent(event);
  return event;
};

describe("USteps routerLink active state", () => {
  const routed: UStepsItem[] = [
    { label: "A", routerLink: "/a" },
    { label: "B", routerLink: "/b" },
  ];

  it("gives a matching route the only current marker and restores the plain step on exit", async () => {
    const { fixture, lis, tabIndexes } = setup({ model: [{ label: "A" }, routed[1]] });
    const router = TestBed.inject(Router);
    await router.navigateByUrl("/b");
    fixture.detectChanges();
    expect(lis().map((li) => li.getAttribute("aria-current"))).toEqual([null, "step"]);
    expect(tabIndexes()).toEqual(["-1", "0"]);

    await router.navigateByUrl("/a");
    fixture.detectChanges();
    expect(lis().map((li) => li.getAttribute("aria-current"))).toEqual(["step", null]);
    expect(tabIndexes()).toEqual(["0", "-1"]);
  });

  it("marks the step of the current route as active, over activeIndex", async () => {
    const { fixture, lis } = setup({ model: routed, activeIndex: 0, readonly: false });
    await TestBed.inject(Router).navigateByUrl("/b");
    fixture.detectChanges();

    expect(lis()[1].getAttribute("aria-current")).toBe("step");
    expect(lis()[1].classList).toContain("u-steps-item-active");
    expect(lis()[0].getAttribute("aria-current")).toBeNull();
  });

  it("does not preventDefault on routerLink clicks but does for plain items", () => {
    const { links } = setup({
      model: [{ label: "A", routerLink: "/a" }, { label: "Plain" }],
      readonly: false,
    });
    const routedEvent = new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true });
    links()[0].dispatchEvent(routedEvent);
    expect(routedEvent.defaultPrevented).toBe(false);

    const plainEvent = new MouseEvent("click", { bubbles: true, cancelable: true });
    links()[1].dispatchEvent(plainEvent);
    expect(plainEvent.defaultPrevented).toBe(true);
  });
});

describe("USteps Space activation", () => {
  it("activates the focused step on Space and keeps the page from scrolling", () => {
    const command = vi.fn();
    const { links } = setup({
      model: [{ label: "A" }, { label: "B", command }],
      readonly: false,
    });
    links()[1].focus();
    const event = press(links()[1], "Space");

    expect(command).toHaveBeenCalledTimes(1);
    expect(command.mock.calls[0][0]).toMatchObject({ index: 1 });
    expect(event.defaultPrevented).toBe(true);
  });
});

describe("USteps roving tab stop", () => {
  it("keeps one tab stop, on the active step", () => {
    const { tabIndexes } = setup({ activeIndex: 1, readonly: false });
    expect(tabIndexes()).toEqual(["-1", "0", "-1"]);
  });

  it("moves the tab stop with the arrow keys and returns it when focus leaves", () => {
    const { fixture, links, tabIndexes } = setup({ readonly: false });
    links()[0].focus();
    press(links()[0], "ArrowRight");
    fixture.detectChanges();
    expect(tabIndexes()).toEqual(["-1", "0", "-1"]);

    links()[1].blur();
    fixture.detectChanges();
    expect(tabIndexes()).toEqual(["0", "-1", "-1"]);
  });

  it("falls back to the first enabled step when the active one is disabled", () => {
    const { tabIndexes } = setup({
      model: [{ label: "A", disabled: true }, { label: "B" }],
      readonly: false,
    });
    expect(tabIndexes()).toEqual(["-1", "0"]);
  });
});

describe("USteps per-item and root styling", () => {
  it("applies item.style and item.styleClass to the step", () => {
    const { lis } = setup({
      model: [{ label: "A", styleClass: "mine", style: { color: "red" } }],
    });
    expect(lis()[0].classList).toContain("mine");
    expect(lis()[0].style.color).toBe("red");
  });

  it("applies styleClass and style to the root", () => {
    const { el } = setup({ styleClass: "wizard", style: { width: "10px" } });
    const nav = el.querySelector("nav")!;
    expect(nav.classList).toContain("wizard");
    expect(nav.classList).toContain("u-steps");
    expect(nav.style.width).toBe("10px");
  });
});

describe("USteps unstyled and dt", () => {
  it("drops component classes when unstyled, keeping consumer classes", () => {
    const { el, lis } = setup({
      model: [{ label: "A", styleClass: "mine" }],
      unstyled: true,
      styleClass: "wizard",
    });
    expect(el.querySelector("nav")!.getAttribute("class")).toBe("wizard");
    expect(lis()[0].getAttribute("class")).toBe("mine");
    expect(el.querySelector("[class*='u-steps']")).toBeNull();
  });

  it("scopes dt overrides to the instance", () => {
    setup({ dt: { separator: { background: "rgb(1, 2, 3)" } } });
    const css = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent)
      .join("");
    expect(css).toContain("--u-steps-separator-background:rgb(1, 2, 3)");
  });
});
