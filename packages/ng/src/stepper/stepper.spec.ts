import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { By } from "@angular/platform-browser";
import { U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { describe, expect, it, vi } from "vitest";
import { UStep } from "./step";
import { UStepItem } from "./step-item";
import { UStepList } from "./step-list";
import { UStepPanel } from "./step-panel";
import { UStepPanels } from "./step-panels";
import { UStepper } from "./stepper";

@Component({
  standalone: true,
  imports: [UStepper, UStepList, UStep, UStepPanels, UStepPanel],
  template: `
    <u-stepper [value]="value" [linear]="linear">
      <u-step-list>
        <u-step [value]="1">One</u-step>
        <u-step [value]="2">Two</u-step>
        <u-step [value]="3">Three</u-step>
      </u-step-list>
      <u-step-panels>
        <u-step-panel [value]="1" #panel1="uStepPanel">
          Panel One
          <button type="button" (click)="panel1.activate(2)">Next</button>
        </u-step-panel>
        <u-step-panel [value]="2">Panel Two</u-step-panel>
        <u-step-panel [value]="3">Panel Three</u-step-panel>
      </u-step-panels>
    </u-stepper>
  `,
})
class TestHostComponent {
  value: number | undefined = 1;
  linear = false;
}

describe("Stepper family (UStepper/UStepList/UStep/UStepPanels/UStepPanel)", () => {
  function setup(linear = false) {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.linear = linear;
    fixture.detectChanges();
    return fixture;
  }

  it("renders all steps and panels, only the active panel visible", () => {
    const fixture = setup();
    expect(fixture.nativeElement.querySelectorAll("u-step").length).toBe(3);
    const panels: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('[role="tabpanel"]')
    );
    expect(panels[0].hidden).toBe(false);
    expect(panels[1].hidden).toBe(true);
    expect(panels[2].hidden).toBe(true);
  });

  it("connects consecutive horizontal steps, including custom headers, as the list changes", () => {
    TestBed.overrideTemplate(
      TestHostComponent,
      `
      <u-stepper [value]="1">
        <u-step-list>
          <u-step [value]="1"><ng-template #content><button>Custom</button></ng-template></u-step>
          @if (value === 1) {
            <u-step [value]="2">Two</u-step>
            <u-step [value]="3">Three</u-step>
          }
        </u-step-list>
      </u-stepper>
    `
    );
    const fixture = setup();
    const connectors = () =>
      Array.from(
        (fixture.nativeElement as HTMLElement).querySelectorAll("u-step"),
        (step) => step.querySelectorAll(':scope > .u-stepper-separator[aria-hidden="true"]').length
      );
    expect(connectors()).toEqual([1, 1, 0]);
    fixture.componentInstance.value = 2;
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
    expect(connectors()).toEqual([0]);
  });

  it("marks the active step with aria-current and data-u-active", () => {
    const fixture = setup();
    const steps: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll("u-step"));
    expect(steps[0].getAttribute("aria-current")).toBe("step");
    expect(steps[0].getAttribute("data-u-active")).toBe("true");
    expect(steps[1].getAttribute("aria-current")).toBeNull();
  });

  it("clicking a step header activates it and its matching panel (non-linear)", () => {
    const fixture = setup(false);
    const headers: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll(".u-step-header")
    );
    headers[2].click();
    fixture.detectChanges();
    const panels: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('[role="tabpanel"]')
    );
    expect(panels[2].hidden).toBe(false);
  });

  it("in linear mode, non-active step headers are disabled — clicking ahead does not activate", () => {
    const fixture = setup(true);
    const headers: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll(".u-step-header")
    );
    expect(headers[2].disabled).toBe(true);
    headers[2].click();
    fixture.detectChanges();
    const panels: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('[role="tabpanel"]')
    );
    expect(panels[0].hidden).toBe(false);
    expect(panels[2].hidden).toBe(true);
  });

  it("a panel's own Next button (activate()) progresses the active step — validation-gating via the host template", () => {
    const fixture = setup(true);
    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      "button:not(.u-step-header)"
    );
    nextButton.click();
    fixture.detectChanges();
    const panels: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('[role="tabpanel"]')
    );
    expect(panels[0].hidden).toBe(true);
    expect(panels[1].hidden).toBe(false);
  });

  it("in linear mode, once advanced, the previously-active step becomes clickable again by being the active one", () => {
    const fixture = setup(true);
    const nextButton: HTMLButtonElement = fixture.nativeElement.querySelector(
      "button:not(.u-step-header)"
    );
    nextButton.click();
    fixture.detectChanges();
    const headers: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll(".u-step-header")
    );
    expect(headers[1].disabled).toBe(false);
    expect(headers[0].disabled).toBe(true);
  });
});

@Component({
  standalone: true,
  imports: [UStepper, UStepItem, UStep, UStepPanel],
  template: `
    <u-stepper [(value)]="value" [pt]="pt" [motionOptions]="motionOptions">
      @for (step of [1, 2]; track step) {
        <u-step-item [value]="step" [pt]="{ root: { 'data-item': '1' } }">
          <u-step
            [value]="step"
            [pt]="{
              root: { 'data-step': '1' },
              header: { 'data-header': '1' },
              number: { 'data-number': '1' },
              title: { 'data-title': '1' },
            }"
          >
            Title
          </u-step>
          <u-step-panel
            [value]="step"
            [pt]="{ contentWrapper: { 'data-wrapper': '1' }, content: { 'data-content': '1' } }"
          >
            <ng-template #content let-activate="activateCallback" let-v="value" let-on="active">
              <button type="button" class="go" (click)="activate(v === 1 ? 2 : 1)">
                {{ v }}:{{ on }}
              </button>
            </ng-template>
          </u-step-panel>
        </u-step-item>
      }
    </u-stepper>
  `,
})
class VerticalHostComponent {
  value: number | undefined = 1;
  pt = { root: { "data-root": "1" }, motion: { onEnter: vi.fn() } };
  motionOptions?: { onEnter: () => void };
}

@Component({
  standalone: true,
  imports: [UStepper, UStep, UStepPanels, UStepPanel],
  template: `
    <u-stepper [value]="1">
      <u-step [value]="2">
        <ng-template
          #content
          let-activate="activateCallback"
          let-v="value"
          let-on="active"
          let-id="id"
          let-controls="ariaControls"
          let-off="disabled"
        >
          <button
            type="button"
            class="custom"
            role="tab"
            [attr.id]="id"
            [attr.aria-controls]="controls"
            [attr.aria-disabled]="off || null"
            (click)="activate()"
          >
            {{ v }}:{{ on }}
          </button>
        </ng-template>
      </u-step>
      <u-step-panels>
        <u-step-panel [value]="2">Panel two</u-step-panel>
      </u-step-panels>
    </u-stepper>
  `,
})
class StepTemplateHostComponent {}

@Component({
  standalone: true,
  imports: [UStepper, UStepItem, UStep, UStepPanel],
  template: `
    <u-stepper [value]="1">
      @for (step of steps; track step) {
        <u-step-item [value]="step">
          <u-step [value]="step">S{{ step }}</u-step>
          <u-step-panel [value]="step">P{{ step }}</u-step-panel>
        </u-step-item>
      }
    </u-stepper>
  `,
})
class DynamicStepItemsHostComponent {
  steps = [1, 2];
}

@Component({
  standalone: true,
  imports: [UStepper, UStepItem, UStep, UStepPanel],
  template: `
    <u-stepper [value]="1">
      <u-step-item [value]="1">
        <u-step>One</u-step>
        <u-step-panel>Panel 1</u-step-panel>
      </u-step-item>
    </u-stepper>
  `,
})
class ItemValueHostComponent {}

@Component({
  standalone: true,
  imports: [UStepper, UStepItem, UStep, UStepPanel],
  template: `
    <u-stepper [value]="1">
      <u-step-item [value]="1">
        <u-stepper [value]="2">
          <u-step [value]="2">Inner</u-step>
          <u-step-panel [value]="2">Inner panel</u-step-panel>
        </u-stepper>
      </u-step-item>
    </u-stepper>
  `,
})
class NestedStepperHostComponent {}

describe("Stepper family — Phase 4 gap rows (#271)", () => {
  function setupVertical() {
    const fixture = TestBed.createComponent(VerticalHostComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      all: (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s)),
    };
  }

  it("links each header tab and its panel", () => {
    const { all } = setupVertical();
    const headers = all('[role="tab"]');
    const panels = all('[role="tabpanel"]');
    expect(headers).toHaveLength(2);
    headers.forEach((header, i) => {
      expect(header.id).toMatch(/_step_/);
      expect(header.getAttribute("aria-controls")).toBe(panels[i].id);
      expect(panels[i].getAttribute("aria-labelledby")).toBe(header.id);
    });
  });

  it("forwards an item value to its step and panel (value only on u-step-item)", () => {
    const fixture = TestBed.createComponent(ItemValueHostComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const header = root.querySelector('[role="tab"]') as HTMLElement;
    const panel = root.querySelector('[role="tabpanel"]') as HTMLElement;
    expect(header.id).toMatch(/_step_1$/);
    expect(panel.getAttribute("aria-labelledby")).toBe(header.id);
    expect(header.getAttribute("aria-controls")).toBe(panel.id);
    expect(panel.hidden).toBe(false);
    expect(panel.textContent).toContain("Panel 1");
  });

  it("a nested stepper keeps its own step values, not the outer item's", () => {
    const fixture = TestBed.createComponent(NestedStepperHostComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    const header = root.querySelector('[role="tab"]') as HTMLElement;
    expect(header.id).toMatch(/_step_2$/);
    expect(root.querySelector('[role="tabpanel"]')?.textContent).toContain("Inner panel");
  });

  it("a vertical panel draws a separator to the next step, but not after the last step", () => {
    const { all } = setupVertical();
    const panels = all('[role="tabpanel"]');
    expect(panels[0].querySelectorAll(".u-stepper-separator")).toHaveLength(1);
    expect(panels[1].querySelectorAll(".u-stepper-separator")).toHaveLength(0);
  });

  it("separators follow the step list when steps are added and removed", () => {
    const fixture = TestBed.createComponent(DynamicStepItemsHostComponent);
    const separators = () =>
      Array.from(fixture.nativeElement.querySelectorAll('[role="tabpanel"]') as HTMLElement[]).map(
        (p) => p.querySelectorAll(".u-stepper-separator").length
      );
    const setSteps = (steps: number[]) => {
      fixture.componentInstance.steps = steps;
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
    };
    fixture.detectChanges();
    expect(separators()).toEqual([1, 0]);
    setSteps([1, 2, 3]);
    expect(separators()).toEqual([1, 1, 0]);
    // Created last, but not the last step on the page.
    setSteps([1, 4, 2, 3]);
    expect(separators()).toEqual([1, 1, 1, 0]);
    setSteps([1, 4]);
    expect(separators()).toEqual([1, 0]);
  });

  it("a step #content template replaces the button and receives the linking state", () => {
    const fixture = TestBed.createComponent(StepTemplateHostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector(".custom") as HTMLButtonElement;
    const panel = fixture.nativeElement.querySelector('[role="tabpanel"]') as HTMLElement;
    expect(fixture.nativeElement.querySelector(".u-step-header")).toBeNull();
    expect(button.textContent?.trim()).toBe("2:false");
    expect(button.getAttribute("role")).toBe("tab");
    expect(panel.getAttribute("aria-labelledby")).toBe(button.id);
    expect(button.getAttribute("aria-controls")).toBe(panel.id);
    button.click();
    fixture.detectChanges();
    expect(button.textContent?.trim()).toBe("2:true");
  });

  it("does not activate a disabled step through its #content callback", () => {
    TestBed.overrideTemplate(
      TestHostComponent,
      `<u-stepper [value]="value">
        <u-step-list>
          <u-step [value]="1">One</u-step>
          <u-step [value]="2" [disabled]="true">
            <ng-template #content let-activate="activateCallback">
              <button class="custom" (click)="activate()">Activate disabled</button>
            </ng-template>
          </u-step>
        </u-step-list>
        <u-step-panels>
          <u-step-panel [value]="1">Panel One</u-step-panel>
          <u-step-panel [value]="2">Panel Two</u-step-panel>
        </u-step-panels>
      </u-stepper>`
    );
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const custom = fixture.nativeElement.querySelector(".custom") as HTMLButtonElement;
    const panels = fixture.nativeElement.querySelectorAll(
      '[role="tabpanel"]'
    ) as NodeListOf<HTMLElement>;
    custom.click();
    fixture.detectChanges();
    expect(panels[0].hidden).toBe(false);
    expect(panels[1].hidden).toBe(true);
  });

  it("a panel #content template can activate another step", () => {
    const { fixture, all } = setupVertical();
    all(".go")[0].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.value).toBe(2);
    expect(all(".go")[1].textContent?.trim()).toBe("2:true");
  });

  it("prefers motionOptions over pt.motion and falls back when cleared", async () => {
    const { fixture, all } = setupVertical();
    const host = fixture.componentInstance;
    const onEnter = vi.fn();
    host.motionOptions = { onEnter };
    all(".go")[0].click();
    fixture.detectChanges();
    await vi.waitFor(() => expect(onEnter).toHaveBeenCalledTimes(1));
    expect(host.pt.motion.onEnter).not.toHaveBeenCalled();
    host.motionOptions = undefined;
    all(".go")[1].click();
    fixture.detectChanges();
    await vi.waitFor(() => expect(host.pt.motion.onEnter).toHaveBeenCalledTimes(1));
  });

  it("uses the stepper's current pt.motion when entering a vertical panel", async () => {
    const { fixture, all } = setupVertical();
    const host = fixture.componentInstance;
    all(".go")[0].click();
    fixture.detectChanges();
    await vi.waitFor(() => expect(host.pt.motion.onEnter).toHaveBeenCalledTimes(1));
    host.pt = { ...host.pt, motion: { onEnter: vi.fn() } };
    all(".go")[1].click();
    fixture.detectChanges();
    await vi.waitFor(() => expect(host.pt.motion.onEnter).toHaveBeenCalledTimes(1));
  });

  it("keeps unbound horizontal steps inactive without dangling ID references", () => {
    TestBed.overrideTemplate(
      TestHostComponent,
      `<u-stepper>
      <u-step-list><u-step>A</u-step><u-step>B</u-step></u-step-list>
      <u-step-panels><u-step-panel>A</u-step-panel><u-step-panel>B</u-step-panel></u-step-panels>
    </u-stepper>`
    );
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(
      root.querySelectorAll(
        '[role="tab"][id], [role="tabpanel"][id], [aria-controls], [aria-labelledby]'
      )
    ).toHaveLength(0);
    expect(root.querySelectorAll('[role="tab"]:disabled')).toHaveLength(2);
    expect(root.querySelectorAll('[role="tabpanel"][hidden]')).toHaveLength(2);
  });

  it("a collapsing vertical panel ends up hidden", async () => {
    const { fixture, all } = setupVertical();
    const panels = all('[role="tabpanel"]');
    all(".go")[0].click();
    fixture.detectChanges();
    expect(panels[1].hidden).toBe(false);
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(panels[0].hidden).toBe(true);
    });
  });

  it("applies pt to every section", () => {
    const { all } = setupVertical();
    for (const attr of [
      "root",
      "item",
      "step",
      "header",
      "number",
      "title",
      "wrapper",
      "content",
    ]) {
      expect(all(`[data-${attr}]`).length, attr).toBeGreaterThan(0);
    }
  });

  it("applies the custom ptOptions merger to the root", () => {
    const fixture = TestBed.createComponent(UStepper);
    fixture.componentRef.setInput("ptOptions", { mergeProps: () => ({ "data-merged": "yes" }) });
    fixture.detectChanges();
    fixture.detectChanges();
    expect(fixture.nativeElement.getAttribute("data-merged")).toBe("yes");
  });

  it("unstyled drops the component classes", () => {
    const fixture = TestBed.createComponent(UStepper);
    fixture.componentRef.setInput("unstyled", true);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).classList.contains("u-stepper")).toBe(false);
  });

  it("scopes a per-instance dt to the host and removes the style on destroy", () => {
    const fixture = TestBed.createComponent(UStepper);
    fixture.componentRef.setInput("dt", { transitionDuration: "1.25s" });
    fixture.detectChanges();
    const attr = Array.from((fixture.nativeElement as HTMLElement).attributes).find((a) =>
      /^pc\d+/.test(a.name)
    );
    expect(attr).toBeDefined();
    const scoped = () =>
      Array.from(document.head.querySelectorAll("style")).some((style) =>
        style.textContent?.includes("1.25s")
      );
    expect(scoped()).toBe(true);
    fixture.destroy();
    expect(scoped()).toBe(false);
  });

  it("provides its parent instance to descendant Stepper components", () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    for (const directive of [UStepper, UStepList, UStep, UStepPanels, UStepPanel]) {
      const element = fixture.debugElement.query(By.directive(directive));
      expect(element.injector.get(U_PARENT_INSTANCE)).toBe(element.componentInstance);
    }
    const vertical = TestBed.createComponent(VerticalHostComponent);
    vertical.detectChanges();
    const item = vertical.debugElement.query(By.directive(UStepItem));
    expect(item.injector.get(U_PARENT_INSTANCE)).toBe(item.componentInstance);
  });
});
