import { Component, PLATFORM_ID } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import { USplitter, USplitterPanel } from "./splitter";

/** jsdom's `MouseEvent` doesn't accept `pageX`/`pageY` via its constructor init dict — set them directly (real, readonly-in-spec but writable-in-jsdom properties). */
function mouseEventAt(type: string, pageX: number): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true });
  Object.defineProperty(event, "pageX", { value: pageX, configurable: true });
  Object.defineProperty(event, "pageY", { value: 0, configurable: true });
  return event;
}

describe("USplitter", () => {
  it("renders one panel wrapper per uSplitterPanel template, with gutters between them", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter>
        <ng-template uSplitterPanel>Left</ng-template>
        <ng-template uSplitterPanel>Right</ng-template>
      </u-splitter>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const panels = fixture.nativeElement.querySelectorAll(".u-splitter-panel");
    const gutters = fixture.nativeElement.querySelectorAll(".u-splitter-gutter");
    expect(panels.length).toBe(2);
    expect(gutters.length).toBe(1);
    expect(panels[0].textContent.trim()).toBe("Left");
    expect(panels[1].textContent.trim()).toBe("Right");
  });

  it("distributes initial panel sizes evenly", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter>
        <ng-template uSplitterPanel>A</ng-template>
        <ng-template uSplitterPanel>B</ng-template>
      </u-splitter>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const panels: HTMLElement[] = fixture.nativeElement.querySelectorAll(".u-splitter-panel");
    expect(panels[0].style.flexBasis).toContain("50%");
    expect(panels[1].style.flexBasis).toContain("50%");
  });

  it("resizes panels on a mousedown/mousemove/mouseup drag sequence", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter style="width: 400px; display: flex;">
        <ng-template uSplitterPanel>A</ng-template>
        <ng-template uSplitterPanel>B</ng-template>
      </u-splitter>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    const root: HTMLElement = fixture.nativeElement.querySelector(".u-splitter");
    Object.defineProperty(root, "offsetWidth", { value: 400, configurable: true });
    const gutter: HTMLElement = fixture.nativeElement.querySelector(".u-splitter-gutter");

    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    document.dispatchEvent(mouseEventAt("mousemove", 240));
    document.dispatchEvent(mouseEventAt("mouseup", 240));
    fixture.detectChanges();

    const panels: HTMLElement[] = fixture.nativeElement.querySelectorAll(".u-splitter-panel");
    // moved gutter 40px right out of 400px total => +10% to the left panel
    expect(panels[0].style.flexBasis).toContain("60%");
    fixture.nativeElement.remove();
  });

  it("clamps resize against each panel's minSize", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter style="width: 400px; display: flex;">
        <ng-template uSplitterPanel [uSplitterPanelMinSize]="45">A</ng-template>
        <ng-template uSplitterPanel>B</ng-template>
      </u-splitter>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    const root: HTMLElement = fixture.nativeElement.querySelector(".u-splitter");
    Object.defineProperty(root, "offsetWidth", { value: 400, configurable: true });
    const gutter: HTMLElement = fixture.nativeElement.querySelector(".u-splitter-gutter");

    // try to shrink the first panel from 50% down to well below its 45% minSize
    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    document.dispatchEvent(mouseEventAt("mousemove", 0));
    document.dispatchEvent(mouseEventAt("mouseup", 0));
    fixture.detectChanges();

    const panels: HTMLElement[] = fixture.nativeElement.querySelectorAll(".u-splitter-panel");
    expect(panels[0].style.flexBasis).toContain("45%");
    fixture.nativeElement.remove();
  });

  it("resizes on ArrowRight keydown for a horizontal layout, by step", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter style="width: 400px; display: flex;" [step]="10">
        <ng-template uSplitterPanel>A</ng-template>
        <ng-template uSplitterPanel>B</ng-template>
      </u-splitter>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement.querySelector(".u-splitter");
    Object.defineProperty(root, "offsetWidth", { value: 400, configurable: true });
    const handle: HTMLElement = fixture.nativeElement.querySelector(".u-splitter-gutter-handle");

    handle.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "ArrowRight" }));
    handle.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
    fixture.detectChanges();

    const panels: HTMLElement[] = fixture.nativeElement.querySelectorAll(".u-splitter-panel");
    // step=10 applied once as a percentage of the *panel's own current size* (100*(size+step)/total)
    expect(panels[0].style.flexBasis).not.toContain("50%");
    fixture.nativeElement.remove();
  });

  it("emits onResizeStart and onResizeEnd around a drag", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter
        style="width: 400px; display: flex;"
        (onResizeStart)="started = true"
        (onResizeEnd)="ended = true"
      >
        <ng-template uSplitterPanel>A</ng-template>
        <ng-template uSplitterPanel>B</ng-template>
      </u-splitter>`,
    })
    class HostComponent {
      started = false;
      ended = false;
    }
    const fixture = TestBed.createComponent(HostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement.querySelector(".u-splitter");
    Object.defineProperty(root, "offsetWidth", { value: 400, configurable: true });
    const gutter: HTMLElement = fixture.nativeElement.querySelector(".u-splitter-gutter");

    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    fixture.detectChanges();
    expect(fixture.componentInstance.started).toBe(true);
    document.dispatchEvent(mouseEventAt("mouseup", 200));
    fixture.detectChanges();
    expect(fixture.componentInstance.ended).toBe(true);
    fixture.nativeElement.remove();
  });

  it("applies vertical layout class", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter layout="vertical">
        <ng-template uSplitterPanel>A</ng-template>
        <ng-template uSplitterPanel>B</ng-template>
      </u-splitter>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(".u-splitter")?.classList.contains("u-splitter-vertical")
    ).toBe(true);
  });

  describe("SSR safety (GAP-065)", () => {
    @Component({
      standalone: true,
      imports: [USplitter, USplitterPanel],
      template: `<u-splitter>
        <ng-template uSplitterPanel>Left</ng-template>
        <ng-template uSplitterPanel>Right</ng-template>
      </u-splitter>`,
    })
    class SsrHostComponent {}

    it("reaches no browser globals on the server platform through mount, change detection and destroy", () => {
      TestBed.configureTestingModule({ providers: [{ provide: PLATFORM_ID, useValue: "server" }] });
      const spies = {
        winAdd: vi.spyOn(window, "addEventListener"),
        winRemove: vi.spyOn(window, "removeEventListener"),
        docAdd: vi.spyOn(document, "addEventListener"),
        docRemove: vi.spyOn(document, "removeEventListener"),
      };
      try {
        const fixture = TestBed.createComponent(SsrHostComponent);
        fixture.detectChanges();
        // Panels project real content, so ngAfterContentInit and its destroy hook run.
        expect(fixture.nativeElement.querySelectorAll(".u-splitter-panel").length).toBe(2);
        fixture.destroy();

        for (const [spyName, spy] of Object.entries(spies)) {
          expect(spy, spyName).not.toHaveBeenCalled();
        }
      } finally {
        vi.restoreAllMocks();
      }
    });
  });

  describe("Phase 4 gap rows (#270)", () => {
    const panels = `<ng-template uSplitterPanel>A</ng-template>
      <ng-template uSplitterPanel>B</ng-template>`;

    afterEach(() => {
      sessionStorage.clear();
      localStorage.clear();
      document.body.innerHTML = "";
    });

    function render(template: string, props: Record<string, unknown> = {}) {
      @Component({ standalone: true, imports: [USplitter, USplitterPanel], template: "" })
      class HostComponent {
        [key: string]: unknown;
      }
      TestBed.resetTestingModule();
      TestBed.overrideTemplate(HostComponent, template);
      const fixture = TestBed.createComponent(HostComponent);
      Object.assign(fixture.componentInstance, props);
      const host: HTMLElement = fixture.nativeElement;
      document.body.appendChild(host);
      fixture.detectChanges();
      const all = (selector: string) => [...host.querySelectorAll<HTMLElement>(selector)];
      const root = all("u-splitter")[0];
      Object.defineProperty(root, "offsetWidth", { value: 400, configurable: true });
      return {
        fixture,
        root,
        all,
        basis: (index = 0) => all(".u-splitter-panel")[index].style.flexBasis,
        drag(from: number, to: number, gutter = 0) {
          all(".u-splitter-gutter")[gutter].dispatchEvent(mouseEventAt("mousedown", from));
          document.dispatchEvent(mouseEventAt("mousemove", to));
          document.dispatchEvent(mouseEventAt("mouseup", to));
          fixture.detectChanges();
        },
        press(code: string) {
          const handle = all(".u-splitter-gutter-handle")[0];
          handle.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code }));
          handle.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
          fixture.detectChanges();
        },
      };
    }

    it("uses the configured panel sizes, also after they change", () => {
      const view = render(`<u-splitter [panelSizes]="sizes">${panels}</u-splitter>`, {
        sizes: [30, 70],
      });
      expect(view.basis(0)).toContain("30%");
      expect(view.basis(1)).toContain("70%");

      view.fixture.componentInstance["sizes"] = [60, 40];
      view.fixture.changeDetectorRef.markForCheck();
      view.fixture.detectChanges();
      expect(view.basis(0)).toContain("60%");
    });

    it("keeps the adjacent pair's total when a third panel clamps a drag", () => {
      const view = render(`<u-splitter>
        <ng-template uSplitterPanel>A</ng-template>
        <ng-template uSplitterPanel [uSplitterPanelMinSize]="10">B</ng-template>
        <ng-template uSplitterPanel>C</ng-template>
      </u-splitter>`);
      view.drag(200, 320);
      expect(view.basis(0)).toContain("56.66");
      expect(view.basis(1)).toContain("10%");
    });

    it("does not produce invalid sizes when the splitter has no measurable size", () => {
      const view = render(`<u-splitter stateKey="zero-size">${panels}</u-splitter>`);
      Object.defineProperty(view.root, "offsetWidth", { value: 0, configurable: true });
      view.drag(0, 0);
      expect(view.basis()).toContain("50%");
      expect(sessionStorage.getItem("zero-size")).toBe("[50,50]");
    });

    it("reinitializes sizes when a panel is added or removed", () => {
      const view = render(
        `<u-splitter>@if (show) { <ng-template uSplitterPanel>A</ng-template> }
        <ng-template uSplitterPanel>B</ng-template></u-splitter>`,
        { show: false }
      );
      view.fixture.componentInstance["show"] = true;
      view.fixture.changeDetectorRef.detectChanges();
      expect(view.all(".u-splitter-panel")).toHaveLength(2);
      expect(view.basis(0)).toContain("50%");
      view.fixture.componentInstance["show"] = false;
      view.fixture.changeDetectorRef.detectChanges();
      expect(view.all(".u-splitter-panel")).toHaveLength(1);
      expect(view.basis(0)).toContain("100%");
    });

    it("keeps the user's sizes when a panel is swapped for another at the same count", () => {
      const view = render(
        `<u-splitter>@if (first) { <ng-template uSplitterPanel>A</ng-template> }
        @else { <ng-template uSplitterPanel>C</ng-template> }
        <ng-template uSplitterPanel>B</ng-template></u-splitter>`,
        { first: true }
      );
      view.drag(200, 280);
      expect(view.basis(0)).toContain("70%");
      view.fixture.componentInstance["first"] = false;
      view.fixture.changeDetectorRef.detectChanges();
      expect(view.all(".u-splitter-panel")).toHaveLength(2);
      expect(view.basis(0)).toContain("70%");
    });

    it("restores the saved sizes when the panels are added after render", async () => {
      sessionStorage.setItem("late", "[70,30]");
      const view = render(
        `<u-splitter stateKey="late">@if (show) {
          <ng-template uSplitterPanel>A</ng-template>
          <ng-template uSplitterPanel>B</ng-template>
        }</u-splitter>`,
        { show: false }
      );
      await view.fixture.whenStable();
      view.fixture.componentInstance["show"] = true;
      view.fixture.changeDetectorRef.detectChanges();
      await view.fixture.whenStable();
      view.fixture.detectChanges();
      expect(view.all(".u-splitter-panel")).toHaveLength(2);
      expect(view.basis()).toContain("70%");
    });

    it("inverts a horizontal drag in right-to-left", () => {
      const view = render(`<u-splitter style="direction: rtl">${panels}</u-splitter>`);
      view.drag(200, 240);
      expect(view.basis()).toContain("40%");
    });

    // Desktop Firefox has no TouchEvent global, so naming it in a handler throws.
    it("resizes with the mouse where TouchEvent does not exist", () => {
      vi.stubGlobal("TouchEvent", undefined);
      try {
        const view = render(`<u-splitter>${panels}</u-splitter>`);
        view.drag(200, 240);
        expect(view.basis()).toContain("60%");
      } finally {
        vi.unstubAllGlobals();
      }
    });

    it("emits onResizeEnd once for a touch drag", () => {
      const ended = vi.fn();
      const view = render(`<u-splitter (onResizeEnd)="ended()">${panels}</u-splitter>`, { ended });
      const touch = (type: string, pageX: number) =>
        new TouchEvent(type, {
          bubbles: true,
          cancelable: true,
          changedTouches: [{ pageX, pageY: 0 } as Touch],
        });
      const gutter = view.all(".u-splitter-gutter")[0];

      const start = touch("touchstart", 200);
      gutter.dispatchEvent(start);
      // Without this a tap also emits mouse events and a second resize.
      expect(start.defaultPrevented).toBe(true);
      gutter.dispatchEvent(touch("touchmove", 240));
      gutter.dispatchEvent(touch("touchend", 240));
      view.fixture.detectChanges();

      expect(view.basis()).toContain("60%");
      expect(ended).toHaveBeenCalledTimes(1);
    });

    it.each([
      ["ArrowDown", "60%"],
      ["ArrowUp", "40%"],
    ])("moves the vertical gutter with %s", (code, expected) => {
      const view = render(`<u-splitter layout="vertical" [step]="10">${panels}</u-splitter>`);
      view.press(code);
      expect(view.basis()).toContain(expected);
    });

    it.each(["session", "local"])("saves and restores sizes in %s storage", async (kind) => {
      const storage = kind === "local" ? localStorage : sessionStorage;
      const template = `<u-splitter stateKey="k" stateStorage="${kind}">${panels}</u-splitter>`;
      const first = render(template);
      first.drag(200, 240);
      expect(JSON.parse(storage.getItem("k")!)).toEqual([60, 40]);
      first.fixture.destroy();
      document.body.innerHTML = "";

      const second = render(template);
      await second.fixture.whenStable();
      second.fixture.detectChanges();
      expect(second.basis()).toContain("60%");
    });

    it("applies panelStyle and panelStyleClass to every panel", () => {
      const view = render(
        `<u-splitter panelStyleClass="extra" [panelStyle]="{ color: 'red' }">${panels}</u-splitter>`
      );
      for (const panel of view.all(".u-splitter-panel")) {
        expect(panel.classList.contains("extra")).toBe(true);
        expect(panel.style.color).toBe("red");
        expect(panel.style.flexBasis).toContain("50%");
      }
    });

    it("marks the panels of a splitter that holds a nested splitter", () => {
      const view = render(`<u-splitter>
        <ng-template uSplitterPanel><u-splitter>${panels}</u-splitter></ng-template>
        <ng-template uSplitterPanel>C</ng-template>
      </u-splitter>`);
      const outer = view.all(".u-splitter-panel").filter((p) => p.parentElement === view.root);
      expect(outer.map((p) => p.classList.contains("u-splitter-panel-nested"))).toEqual([
        true,
        true,
      ]);
      const inner = view.all(".u-splitter-panel").filter((p) => p.parentElement !== view.root);
      expect(inner.map((p) => p.classList.contains("u-splitter-panel-nested"))).toEqual([
        false,
        false,
      ]);
    });

    it("provides U_PARENT_INSTANCE to nested splitters and passes nested context to panel pt", () => {
      let seenParent: unknown;
      const view = render(
        `<u-splitter [pt]="outerPt">
          <ng-template uSplitterPanel><u-splitter [pt]="innerPt">${panels}</u-splitter></ng-template>
          <ng-template uSplitterPanel>C</ng-template>
        </u-splitter>`,
        {
          outerPt: {
            panel: ({ context }: { context: { index: number; nested: boolean } }) => ({
              "data-index": String(context.index),
              "data-nested": String(context.nested),
            }),
          },
          innerPt: {
            root: ({ parent }: { parent?: { instance?: unknown } }) => {
              seenParent = parent?.instance;
              return {};
            },
          },
        }
      );
      expect(seenParent).toBeInstanceOf(USplitter);
      const outerPanels = view
        .all(".u-splitter-panel")
        .filter((p) => p.parentElement === view.root);
      expect(outerPanels[0].getAttribute("data-index")).toBe("0");
      expect(outerPanels[0].getAttribute("data-nested")).toBe("true");
      expect(outerPanels[1].getAttribute("data-index")).toBe("1");
      expect(outerPanels[1].getAttribute("data-nested")).toBe("true");
    });

    it("applies pt, with ptOptions, to every section", () => {
      const view = render(`<u-splitter [pt]="pt" [ptOptions]="ptOptions">${panels}</u-splitter>`, {
        pt: {
          root: { "data-pt": "root" },
          panel: { "data-pt": "panel" },
          gutter: { "data-pt": "gutter" },
          gutterHandle: { "data-pt": "handle" },
        },
        ptOptions: { mergeSections: true },
      });
      expect(view.root.getAttribute("data-pt")).toBe("root");
      expect(view.all(".u-splitter-panel")[0].getAttribute("data-pt")).toBe("panel");
      expect(view.all(".u-splitter-gutter")[0].getAttribute("data-pt")).toBe("gutter");
      expect(view.all(".u-splitter-gutter-handle")[0].getAttribute("data-pt")).toBe("handle");
    });

    it("renders without classes when unstyled and scopes dt tokens to the instance", () => {
      const plain = render(`<u-splitter [unstyled]="true">${panels}</u-splitter>`);
      expect(plain.root.querySelector('[class*="u-"]')).toBeNull();
      expect(plain.root.className).not.toContain("u-splitter");

      const themed = render(`<u-splitter [dt]="dt">${panels}</u-splitter>`, {
        dt: { background: "red" },
      });
      const scoped = [...themed.all("u-splitter").at(-1)!.attributes].filter((a) =>
        a.name.startsWith("pc")
      );
      expect(scoped).toHaveLength(1);
    });
  });
});
