import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { ComponentIdGenerator } from "@ultimate/ng-core";
import { ZIndex } from "@ultimate/uix-utils/zindex";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UTooltip } from "./tooltip";

@Component({
  standalone: true,
  imports: [UTooltip],
  template: `<button [uTooltip]="'Save changes'">Save</button>`,
})
class TestHostComponent {}

describe("UTooltip", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ComponentIdGenerator] });
  });

  it("does not render a tooltip element before hover/focus", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it('shows a tooltip element with role="tooltip" and the bound text on mouseenter', () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const tooltip = document.querySelector('[role="tooltip"]');
    expect(tooltip).not.toBeNull();
    expect(tooltip!.textContent).toContain("Save changes");
  });

  it("forces the tooltip container visible with an inline display (GAP-066)", () => {
    // The shared `.u-tooltip` stylesheet rule is `display: none`, so the
    // container needs an inline display override to ever be visible in a
    // real browser. jsdom does not apply the stylesheet, so the inline style
    // itself is what can be asserted here.
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const tooltip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tooltip.style.display).toBe("inline-block");
  });

  it("hides the tooltip on mouseleave", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    button.dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    fixture.detectChanges();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it("sets numeric left/top pixel styles on the tooltip container after positioning", () => {
    // Regression guard for align(): jsdom returns zeroed
    // getBoundingClientRect()/offsetWidth/offsetHeight, so this can't assert
    // exact coordinates, but it does prove align() actually ran and applied
    // real numeric styles rather than silently no-oping or throwing (which
    // would leave these unset).
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const tooltip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tooltip.style.left).toMatch(/^-?\d+(\.\d+)?px$/);
    expect(tooltip.style.top).toMatch(/^-?\d+(\.\d+)?px$/);
  });

  it("applies a position-specific class matching uTooltipPosition", () => {
    TestBed.overrideComponent(TestHostComponent, {
      set: {
        template: `<button [uTooltip]="'Save changes'" uTooltipPosition="right">Save</button>`,
      },
    });
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const tooltip = document.querySelector('[role="tooltip"]') as HTMLElement;
    expect(tooltip.classList.contains("u-tooltip-right")).toBe(true);
  });

  it("does not show a tooltip when uTooltipDisabled is true", () => {
    TestBed.overrideComponent(TestHostComponent, {
      set: {
        template: `<button [uTooltip]="'Save changes'" [uTooltipDisabled]="true">Save</button>`,
      },
    });
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    expect(document.querySelector('[role="tooltip"]')).toBeNull();
  });

  it("wires aria-describedby from the trigger to the tooltip's own id while visible", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const tooltip = document.querySelector('[role="tooltip"]') as HTMLElement;
    const describedBy = button.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(tooltip.id).toBe(describedBy);
  });

  it("clears aria-describedby from the trigger on hide", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    button.dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    fixture.detectChanges();
    expect(button.hasAttribute("aria-describedby")).toBe(false);
  });

  it("preserves a pre-existing aria-describedby token on the trigger and restores it on hide", () => {
    TestBed.overrideComponent(TestHostComponent, {
      set: {
        template: `<button aria-describedby="other-id" [uTooltip]="'Save changes'">Save</button>`,
      },
    });
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");

    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const describedBy = button.getAttribute("aria-describedby")!;
    expect(describedBy.split(" ")).toContain("other-id");

    button.dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    fixture.detectChanges();
    expect(button.getAttribute("aria-describedby")).toBe("other-id");
  });

  it("gives two tooltip instances distinct ids from one shared ComponentIdGenerator", () => {
    @Component({
      standalone: true,
      imports: [UTooltip],
      template: `
        <button [uTooltip]="'First'">A</button>
        <button [uTooltip]="'Second'">B</button>
      `,
    })
    class TwoTooltipHostComponent {}

    const fixture = TestBed.createComponent(TwoTooltipHostComponent);
    fixture.detectChanges();
    const buttons = fixture.nativeElement.querySelectorAll("button");

    buttons[0].dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const firstId = document.querySelector('[role="tooltip"]')!.id;
    buttons[0].dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    fixture.detectChanges();

    buttons[1].dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    const secondId = document.querySelector('[role="tooltip"]')!.id;

    expect(firstId).not.toBe(secondId);
  });

  it("clears its owned aria-describedby token from the trigger on destroy while still visible", () => {
    // Mirrors dialog.ts's own destroy-cleanup requirement (Task 3): a
    // tooltip torn down while its floating panel is still shown (e.g. its
    // host element is removed from an *ngIf-gated template without a prior
    // mouseleave/blur) must not leave a stale aria-describedby token
    // pointing at a tooltip id that no longer exists in the DOM.
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button");
    button.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    fixture.detectChanges();
    expect(button.getAttribute("aria-describedby")).toBeTruthy();

    fixture.destroy();

    expect(button.getAttribute("aria-describedby")).toBeNull();
  });
});

@Component({
  standalone: true,
  imports: [UTooltip],
  template: `
    <button
      [uTooltip]="content() === 'template' ? tpl : content()"
      [uTooltipEvent]="event()"
      [uTooltipShowDelay]="showDelay()"
      [uTooltipHideDelay]="hideDelay()"
      [uTooltipEscape]="escape()"
      [uTooltipAutoHide]="autoHide()"
      [uTooltipHideOnEscape]="hideOnEscape()"
      [uTooltipAppendTo]="appendTo()"
      [uTooltipZIndex]="zIndex()"
      [uTooltipFitContent]="fitContent()"
      [uTooltipShowOnEllipsis]="showOnEllipsis()"
      [pt]="pt()"
      [unstyled]="unstyled()"
      [dt]="dt()"
      [uTooltipDisabled]="disabled()"
    >
      Target
    </button>
    <ng-template #tpl><strong>Rich</strong></ng-template>
  `,
})
class OptionsHost {
  content = signal("<b>Save</b>");
  event = signal<"hover" | "focus" | "both">("both");
  showDelay = signal(0);
  hideDelay = signal(0);
  escape = signal(true);
  autoHide = signal(true);
  hideOnEscape = signal(true);
  appendTo = signal<"body" | "target">("body");
  zIndex = signal<"auto" | number>("auto");
  fitContent = signal(true);
  showOnEllipsis = signal(false);
  pt = signal<Record<string, unknown>>({});
  unstyled = signal(false);
  dt = signal<Record<string, unknown>>({});
  disabled = signal(false);
}

describe("UTooltip options", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: ComponentIdGenerator, useClass: ComponentIdGenerator }],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  function setup(configure: (host: OptionsHost) => void = () => {}) {
    const fixture = TestBed.createComponent(OptionsHost);
    configure(fixture.componentInstance);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector("button") as HTMLButtonElement;
    const fire = (type: string, init?: MouseEventInit) =>
      button.dispatchEvent(new MouseEvent(type, init));
    return { fixture, button, fire };
  }

  const panel = () => document.querySelector('[role="tooltip"]') as HTMLElement | null;

  it("ignores focus when the event is hover, and hides on click", () => {
    const { fire } = setup((host) => host.event.set("hover"));

    fire("focus");
    expect(panel()).toBeNull();
    fire("mouseenter");
    expect(panel()).not.toBeNull();
    fire("click");
    expect(panel()).toBeNull();
  });

  it("ignores hover when the event is focus", () => {
    const { fire } = setup((host) => host.event.set("focus"));

    fire("mouseenter");
    expect(panel()).toBeNull();
    fire("focus");
    expect(panel()).not.toBeNull();
    fire("blur");
    expect(panel()).toBeNull();
  });

  it("waits for the show and hide delays", () => {
    vi.useFakeTimers();
    const { fire } = setup((host) => {
      host.showDelay.set(100);
      host.hideDelay.set(200);
    });

    fire("mouseenter");
    vi.advanceTimersByTime(99);
    expect(panel()).toBeNull();
    vi.advanceTimersByTime(1);
    expect(panel()).not.toBeNull();
    fire("mouseleave");
    vi.advanceTimersByTime(199);
    expect(panel()).not.toBeNull();
    vi.advanceTimersByTime(1);
    expect(panel()).toBeNull();
  });

  it("stays open while the pointer is over it when autoHide is false", () => {
    const { button, fire } = setup((host) => host.autoHide.set(false));

    fire("mouseenter");
    const tooltip = panel()!;
    fire("mouseleave", { relatedTarget: tooltip });
    expect(panel()).toBe(tooltip);
    tooltip.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: button }));
    expect(panel()).toBe(tooltip);
    tooltip.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    expect(panel()).toBeNull();
  });

  it("hides on Escape unless hideOnEscape is false", () => {
    const escape = () =>
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));

    const first = setup();
    first.fire("mouseenter");
    escape();
    expect(panel()).toBeNull();
    first.fixture.destroy();

    const second = setup((host) => host.hideOnEscape.set(false));
    second.fire("mouseenter");
    escape();
    expect(panel()).not.toBeNull();
    second.fixture.destroy();
  });

  it("escapes strings by default and renders HTML or a template on request", () => {
    const escaped = setup();
    escaped.fire("mouseenter");
    expect(panel()!.querySelector("b")).toBeNull();
    expect(panel()!.textContent).toBe("<b>Save</b>");
    escaped.fixture.destroy();

    const html = setup((host) => host.escape.set(false));
    html.fire("mouseenter");
    expect(panel()!.querySelector("b")!.textContent).toBe("Save");
    html.fixture.destroy();

    const template = setup((host) => host.content.set("template"));
    template.fire("mouseenter");
    expect(panel()!.querySelector("strong")!.textContent).toBe("Rich");
    template.fire("mouseleave");
    expect(document.querySelector("strong")).toBeNull();
    template.fixture.destroy();
  });

  it("appends to the target and accepts an explicit z-index", () => {
    const { button, fire } = setup((host) => {
      host.appendTo.set("target");
      host.zIndex.set(5);
    });

    fire("mouseenter");

    expect(panel()!.parentElement).toBe(button);
    expect(panel()!.style.zIndex).toBe("5");
  });

  it("sizes to its content unless fitContent is false", () => {
    const fit = setup();
    fit.fire("mouseenter");
    expect(panel()!.style.width).toBe("fit-content");
    fit.fixture.destroy();

    const free = setup((host) => host.fitContent.set(false));
    free.fire("mouseenter");
    expect(panel()!.style.width).toBe("");
    free.fixture.destroy();
  });

  it("shows only for truncated content when showOnEllipsis is set", () => {
    const { button, fire } = setup((host) => host.showOnEllipsis.set(true));

    fire("mouseenter");
    expect(panel()).toBeNull();
    Object.defineProperty(button, "scrollWidth", { configurable: true, value: 50 });
    fire("mouseenter");
    expect(panel()).not.toBeNull();
  });

  it("applies pass-through attributes to each section", () => {
    const { fire } = setup((host) =>
      host.pt.set({
        root: { class: "pt-root" },
        arrow: { "data-arrow": "yes" },
        text: { style: "color: red" },
      })
    );

    fire("mouseenter");

    expect(panel()!.classList).toContain("pt-root");
    expect(panel()!.classList).toContain("u-tooltip");
    expect(panel()!.querySelector("[data-arrow]")!.classList).toContain("u-tooltip-arrow");
    expect((panel()!.lastElementChild as HTMLElement).style.color).toBe("red");
  });

  it("renders without component classes when unstyled, and stays positioned", () => {
    const { fire } = setup((host) => host.unstyled.set(true));

    fire("mouseenter");

    expect(panel()!.getAttribute("class")).toBeNull();
    expect(panel()!.firstElementChild!.getAttribute("class")).toBeNull();
    expect(panel()!.style.position).toBe("absolute");
  });

  it("scopes dt tokens to the tooltip", () => {
    const plain = setup();
    plain.fire("mouseenter");
    const scoped = () =>
      panel()!
        .getAttributeNames()
        .filter((name) => name.startsWith("pc"));
    expect(scoped()).toEqual([]);
    plain.fixture.destroy();

    const themed = setup((host) => host.dt.set({ background: "red" }));
    themed.fire("mouseenter");
    expect(scoped()).toHaveLength(1);
    themed.fixture.destroy();
  });

  it("hides an open tooltip when it becomes disabled", () => {
    const { fixture, fire } = setup();
    fire("mouseenter");

    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    expect(panel()).toBeNull();
    fixture.destroy();
  });

  it("leaves other z-index entries alone for an explicit z-index", () => {
    const other = document.createElement("div");
    ZIndex.set("tooltip", other, 1100);
    const value = Number(other.style.zIndex);
    const { fixture, fire } = setup((host) => host.zIndex.set(value));

    fire("mouseenter");
    fire("mouseleave");

    expect(ZIndex.getCurrent("tooltip")).toBe(value);
    ZIndex.clear(other);
    fixture.destroy();
  });
});
