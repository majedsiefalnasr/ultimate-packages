import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import { UScrollPanel } from "./scroll-panel";

async function render(component: new () => unknown): Promise<HTMLElement> {
  const fixture = TestBed.createComponent(component);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe("UScrollPanel Phase 4 gap rows", () => {
  afterEach(() => vi.restoreAllMocks());

  it("renders a named content template in the viewport instead of projected content (row 6)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel>
        <p class="projected">Projected</p>
        <ng-template #content><p class="templated">Templated</p></ng-template>
      </u-scroll-panel>`,
    })
    class HostComponent {}

    const host = await render(HostComponent);
    const viewport = host.querySelector(".u-scroll-panel-content") as HTMLElement;

    expect(viewport.querySelector(".templated")?.textContent).toBe("Templated");
    expect(host.querySelector(".projected")).toBeNull();
  });

  it("applies pt to the root and every PrimeNG-named part (row 11)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel [pt]="pt"></u-scroll-panel>`,
    })
    class HostComponent {
      pt = {
        root: { "data-pt": "root" },
        contentContainer: { "data-pt": "contentContainer" },
        content: { "data-pt": "content" },
        barX: { "data-pt": "barX" },
        barY: { "data-pt": "barY" },
      };
    }

    const host = await render(HostComponent);
    const part = (selector: string) => host.querySelector(selector)?.getAttribute("data-pt");

    expect(part("u-scroll-panel")).toBe("root");
    expect(part(".u-scroll-panel-content-container")).toBe("contentContainer");
    expect(part(".u-scroll-panel-content")).toBe("content");
    expect(part(".u-scroll-panel-bar-x")).toBe("barX");
    expect(part(".u-scroll-panel-bar-y")).toBe("barY");
  });

  it("honours ptOptions when merging the instance pt (row 11a)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel [pt]="pt" [ptOptions]="ptOptions"></u-scroll-panel>`,
    })
    class HostComponent {
      pt = { content: { "data-pt": "content" } };
      ptOptions = {
        mergeProps: (...sections: unknown[]) => ({
          ...Object.assign({}, ...sections),
          "data-merged": "yes",
        }),
      };
    }

    const host = await render(HostComponent);
    const content = host.querySelector(".u-scroll-panel-content") as HTMLElement;

    expect(content.getAttribute("data-pt")).toBe("content");
    expect(content.getAttribute("data-merged")).toBe("yes");
  });

  it("drops the component classes when unstyled (row 12)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel [unstyled]="true"></u-scroll-panel>`,
    })
    class HostComponent {}

    const host = await render(HostComponent);

    expect(host.querySelector("[class*='u-scroll-panel']")).toBeNull();
    expect(host.querySelectorAll("[role='scrollbar']").length).toBe(2);
  });

  it("adds no state classes when unstyled (row 12)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel [unstyled]="true"></u-scroll-panel>`,
    })
    class HostComponent {}

    const host = await render(HostComponent);
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const bar = host.querySelectorAll<HTMLElement>("[role='scrollbar']")[1]!;
    bar.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));

    expect(host.querySelector("[class*='u-scroll-panel']")).toBeNull();
    expect(document.body.className).not.toContain("u-scroll-panel");
    // PrimeNG sets the state attribute even when unstyled (row 12).
    expect(bar.getAttribute("data-p-scrollpanel-grabbed")).toBe("true");
    expect(document.body.getAttribute("data-p-scrollpanel-grabbed")).toBe("true");
    document.dispatchEvent(new MouseEvent("mouseup"));
    expect(bar.getAttribute("data-p-scrollpanel-grabbed")).toBe("false");
    expect(document.body.getAttribute("data-p-scrollpanel-grabbed")).toBe("false");
  });

  it("sizes a bordered max-height root from its content (row 7)", async () => {
    const computed = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((element) => {
      if (element.tagName === "U-SCROLL-PANEL") {
        return {
          maxHeight: "100px",
          paddingTop: "0px",
          paddingBottom: "0px",
          borderTopWidth: "1px",
          borderBottomWidth: "1px",
        } as CSSStyleDeclaration;
      }
      if (element.classList.contains("u-scroll-panel-bar-x")) {
        return { height: "5px" } as CSSStyleDeclaration;
      }
      return computed(element);
    });
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (
      this: HTMLElement
    ) {
      if (this.classList.contains("u-scroll-panel-content")) return 40;
      return this.tagName === "U-SCROLL-PANEL" ? 7 : 0;
    });
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel></u-scroll-panel>`,
    })
    class HostComponent {}

    const host = await render(HostComponent);

    expect(host.querySelector<HTMLElement>("u-scroll-panel")!.style.height).toBe("42px");
  });

  it("is a block-level host, as PrimeNG styles it, unless unstyled (row 7)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel></u-scroll-panel
        ><u-scroll-panel [unstyled]="true"></u-scroll-panel>`,
    })
    class HostComponent {}

    const host = await render(HostComponent);
    const panels = host.querySelectorAll<HTMLElement>("u-scroll-panel");

    expect(getComputedStyle(panels[0]!).display).toBe("block");
    expect(panels[1]!.classList.contains("u-scroll-panel")).toBe(false);
    expect(getComputedStyle(panels[1]!).display).not.toBe("block");
  });

  it("scopes per-instance dt tokens to the host (row 12a)", async () => {
    @Component({
      standalone: true,
      imports: [UScrollPanel],
      template: `<u-scroll-panel [dt]="{ bar: { size: '21px' } }"></u-scroll-panel>`,
    })
    class HostComponent {}

    const host = await render(HostComponent);
    const root = host.querySelector("u-scroll-panel") as HTMLElement;
    const selector = root.getAttributeNames().find((name) => /^pc\d/.test(name));

    expect(selector).toBeDefined();
    const css = Array.from(document.querySelectorAll("style"), (el) => el.textContent).join("\n");
    expect(css).toContain(`[${selector}]`);
    expect(css).toContain("21px");
  });
});
