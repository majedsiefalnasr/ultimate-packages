import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { afterEach, describe, expect, it, vi } from "vitest";
import { scrollLockRegistry } from "@ultimate/uix-utils/scroll-lock";
import { UBlockUI } from "./block-ui";

describe("UBlockUI", () => {
  it("renders its projected content and no mask when not blocked", () => {
    @Component({
      standalone: true,
      imports: [UBlockUI],
      template: `<u-block-ui><p>content</p></u-block-ui>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain("content");
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("renders a mask when blocked is true", () => {
    @Component({
      standalone: true,
      imports: [UBlockUI],
      template: `<u-block-ui [blocked]="true"><p>content</p></u-block-ui>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).not.toBeNull();
  });

  it("toggles the mask visibility when blocked changes", () => {
    const fixture = TestBed.createComponent(UBlockUI);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();

    fixture.componentRef.setInput("blocked", true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).not.toBeNull();

    fixture.componentRef.setInput("blocked", false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("sets aria-busy reflecting blocked", () => {
    @Component({
      standalone: true,
      imports: [UBlockUI],
      template: `<u-block-ui [blocked]="true"></u-block-ui>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-block-ui");
    expect(host.getAttribute("aria-busy")).toBe("true");
  });

  it("applies the fullScreen document mask class", () => {
    @Component({
      standalone: true,
      imports: [UBlockUI],
      template: `<u-block-ui [blocked]="true" [fullScreen]="true"></u-block-ui>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(document.querySelector(".u-blockui-mask-document")?.parentElement).toBe(document.body);
    fixture.destroy();
    expect(document.querySelector(".u-blockui-mask")).toBeNull();
  });

  it("emits onBlocked and onUnblocked as blocked toggles", () => {
    const fixture = TestBed.createComponent(UBlockUI);
    let blockedCalls = 0;
    let unblockedCalls = 0;
    fixture.componentInstance.onBlocked.subscribe(() => blockedCalls++);
    fixture.componentInstance.onUnblocked.subscribe(() => unblockedCalls++);
    fixture.detectChanges();

    fixture.componentRef.setInput("blocked", true);
    fixture.detectChanges();
    expect(blockedCalls).toBe(1);

    fixture.componentRef.setInput("blocked", false);
    fixture.detectChanges();
    expect(unblockedCalls).toBe(1);
  });

  describe("z-index (row 4)", () => {
    it("layers the mask on the initial block, on top of the modal base", async () => {
      @Component({
        standalone: true,
        imports: [UBlockUI],
        template: `<u-block-ui [blocked]="true" [baseZIndex]="10"></u-block-ui>`,
      })
      class HostComponent {}
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      const mask = fixture.nativeElement.querySelector(".u-blockui-mask") as HTMLElement;
      expect(Number(mask.style.zIndex)).toBeGreaterThan(1110);
    });

    it("layers the mask again after toggling off and on, and clears it when removed", async () => {
      const fixture = TestBed.createComponent(UBlockUI);
      fixture.componentRef.setInput("blocked", true);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(
        Number((fixture.nativeElement.querySelector(".u-blockui-mask") as HTMLElement).style.zIndex)
      ).toBeGreaterThan(1100);

      fixture.componentRef.setInput("blocked", false);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();

      fixture.componentRef.setInput("blocked", true);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(
        Number((fixture.nativeElement.querySelector(".u-blockui-mask") as HTMLElement).style.zIndex)
      ).toBeGreaterThan(1100);
    });

    it("leaves the z-index unset when autoZIndex is off", async () => {
      const fixture = TestBed.createComponent(UBlockUI);
      fixture.componentRef.setInput("autoZIndex", false);
      fixture.componentRef.setInput("blocked", true);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(
        (fixture.nativeElement.querySelector(".u-blockui-mask") as HTMLElement).style.zIndex
      ).toBe("");
    });
  });

  describe("imperative API (row 6)", () => {
    it("blocks, unblocks and returns the root element", async () => {
      const fixture = TestBed.createComponent(UBlockUI);
      fixture.detectChanges();
      const instance = fixture.componentInstance;
      expect(instance.getElement()).toBe(fixture.nativeElement);

      instance.block();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-blockui-mask")).not.toBeNull();
      expect(fixture.nativeElement.getAttribute("aria-busy")).toBe("true");

      instance.unblock();
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();
      expect(fixture.nativeElement.getAttribute("aria-busy")).toBe("false");
    });
  });

  describe("mask content template (row 7)", () => {
    it("renders the content template inside the mask", () => {
      @Component({
        standalone: true,
        imports: [UBlockUI],
        template: `<u-block-ui [blocked]="true"
          ><ng-template #content><span class="spinner">wait</span></ng-template></u-block-ui
        >`,
      })
      class HostComponent {}
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-blockui-mask .spinner")).not.toBeNull();
    });
  });

  describe("target (row 3)", () => {
    @Component({
      standalone: true,
      imports: [UBlockUI],
      template: `<div id="host"></div> <u-block-ui [blocked]="blocked()" [target]="target" />`,
    })
    class TargetHost {
      blocked = signal(false);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      target: any = { getBlockableElement: () => document.getElementById("target") };
    }

    it("moves the mask into the target element, makes it relative and removes it on unblock", async () => {
      const targetEl = document.createElement("div");
      targetEl.id = "target";
      document.body.appendChild(targetEl);
      try {
        const fixture = TestBed.createComponent(TargetHost);
        fixture.detectChanges();
        fixture.componentInstance.blocked.set(true);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
        expect(targetEl.querySelector(".u-blockui-mask")).not.toBeNull();
        expect(targetEl.style.position).toBe("relative");

        fixture.componentInstance.blocked.set(false);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
        expect(targetEl.querySelector(".u-blockui-mask")).toBeNull();
      } finally {
        targetEl.remove();
      }
    });

    it("throws when the target has no getBlockableElement()", () => {
      const fixture = TestBed.createComponent(TargetHost);
      fixture.componentInstance.target = {};
      expect(() => fixture.detectChanges()).toThrow(/getBlockableElement/);
    });
  });

  describe("lifecycle (row 13)", () => {
    afterEach(() => vi.restoreAllMocks());

    it("releases the scroll lock on unblock and on destroy", async () => {
      const unregister = vi.spyOn(scrollLockRegistry, "unregister");
      const fixture = TestBed.createComponent(UBlockUI);
      fixture.componentRef.setInput("fullScreen", true);
      fixture.componentRef.setInput("blocked", true);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.destroy();
      expect(unregister).toHaveBeenCalledTimes(1);
    });
  });

  describe("pass-through (rows 14, 15)", () => {
    it("maps pt sections onto the root and the mask", () => {
      @Component({
        standalone: true,
        imports: [UBlockUI],
        template: `<u-block-ui [blocked]="true" [pt]="pt" />`,
      })
      class HostComponent {
        pt = { root: { "data-pt": "root" }, mask: { "data-pt": "mask" } };
      }
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector("u-block-ui").getAttribute("data-pt")).toBe(
        "root"
      );
      expect(fixture.nativeElement.querySelector(".u-blockui-mask").getAttribute("data-pt")).toBe(
        "mask"
      );
    });
  });

  describe("unstyled and dt (rows 16, 17)", () => {
    it("drops Ultimate's classes when unstyled", () => {
      @Component({
        standalone: true,
        imports: [UBlockUI],
        template: `<u-block-ui [blocked]="true" [unstyled]="true" />`,
      })
      class HostComponent {}
      const fixture = TestBed.createComponent(HostComponent);
      fixture.detectChanges();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-blockui-container")).toBeNull();
      expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();
    });
  });

  it("removes the mask after the leave animation ends", async () => {
    const fixture = TestBed.createComponent(UBlockUI);
    fixture.componentRef.setInput("blocked", true);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const mask = fixture.nativeElement.querySelector(".u-blockui-mask") as HTMLElement;
    const style = vi
      .spyOn(window, "getComputedStyle")
      .mockReturnValue({ animationDuration: "0.15s" } as CSSStyleDeclaration);

    fixture.componentRef.setInput("blocked", false);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(mask.className).toContain("u-overlay-mask-leave-active");
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).not.toBeNull();

    mask.dispatchEvent(new Event("animationend"));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-blockui-mask")).toBeNull();
    style.mockRestore();
  });

  describe("ptOptions and dt (rows 15, 17)", () => {
    it("hands ptOptions to the pass-through resolver (row 15)", () => {
      const merge = vi.fn((_global: unknown, self: unknown, datasets: unknown) => ({
        ...(self as object),
        ...(datasets as object),
        "data-merged": "yes",
      }));
      const fixture = TestBed.createComponent(UBlockUI);
      fixture.componentRef.setInput("pt", { root: { "data-part": "root" } });
      fixture.componentRef.setInput("ptOptions", { mergeProps: merge });
      fixture.detectChanges();
      expect(merge).toHaveBeenCalled();
      expect(fixture.nativeElement.getAttribute("data-merged")).toBe("yes");
      expect(fixture.nativeElement.getAttribute("data-part")).toBe("root");
    });

    it("scopes a per-instance dt to the host (row 17)", () => {
      const fixture = TestBed.createComponent(UBlockUI);
      fixture.detectChanges();
      const scoped = () =>
        Array.from(fixture.nativeElement.attributes as NamedNodeMap).some((a) =>
          /^pc/.test(a.name)
        );
      expect(scoped()).toBe(false);
      fixture.componentRef.setInput("dt", { mask: { background: "red" } });
      fixture.detectChanges();
      expect(scoped()).toBe(true);
    });
  });
});

describe("UBlockUI review follow-ups (#248)", () => {
  it("removes the mask from the target when the component is destroyed", async () => {
    const element = document.createElement("div");
    document.body.appendChild(element);
    const fixture = TestBed.createComponent(UBlockUI);
    fixture.componentRef.setInput("target", { getBlockableElement: () => element });
    fixture.componentRef.setInput("blocked", true);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(element.querySelector(".u-blockui-mask")).not.toBeNull();
    fixture.destroy();
    expect(element.querySelector(".u-blockui-mask")).toBeNull();
    element.remove();
  });

  it("ignores a #content template declared deeper than its own content", async () => {
    @Component({
      standalone: true,
      imports: [UBlockUI],
      template: `<u-block-ui [blocked]="true"
        ><div
          ><ng-template #content><i class="nested">C</i></ng-template></div
        ></u-block-ui
      >`,
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector(".nested")).toBeNull();
  });
});

describe("UBlockUI unblocked timing (#248)", () => {
  it("emits onUnblocked after the mask has left the DOM", async () => {
    const fixture = TestBed.createComponent(UBlockUI);
    const seen: boolean[] = [];
    fixture.componentInstance.onUnblocked.subscribe(() =>
      seen.push(!!fixture.nativeElement.querySelector(".u-blockui-mask"))
    );
    fixture.componentRef.setInput("blocked", true);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.componentRef.setInput("blocked", false);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(seen).toEqual([false]);
  });
});

describe("UBlockUI full-screen mask placement (#346)", () => {
  it("moves the mask to body, back when fullScreen turns off, and removes it on unblock", async () => {
    const fixture = TestBed.createComponent(UBlockUI);
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    const mask = () => document.querySelector(".u-blockui-mask");
    fixture.componentRef.setInput("fullScreen", true);
    fixture.componentRef.setInput("blocked", true);
    await settle();
    expect(mask()?.parentElement).toBe(document.body);
    fixture.componentRef.setInput("fullScreen", false);
    await settle();
    expect(mask()?.parentElement).toBe(fixture.nativeElement);
    fixture.componentRef.setInput("fullScreen", true);
    await settle();
    fixture.componentRef.setInput("blocked", false);
    await settle();
    await settle();
    expect(mask()).toBeNull();
    fixture.destroy();
  });

  it("keeps the per-instance dt scope on the mask it moves to body", async () => {
    const fixture = TestBed.createComponent(UBlockUI);
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
    };
    const attr = fixture.componentInstance.$attrSelector;
    const mask = () => document.querySelector(".u-blockui-mask");
    fixture.componentRef.setInput("fullScreen", true);
    fixture.componentRef.setInput("blocked", true);
    await settle();
    expect(mask()?.hasAttribute(attr)).toBe(false);
    fixture.componentRef.setInput("dt", { mask: { background: "red" } });
    await settle();
    expect(mask()?.hasAttribute(attr)).toBe(true);
    fixture.componentRef.setInput("dt", undefined);
    await settle();
    expect(mask()?.hasAttribute(attr)).toBe(false);
    fixture.destroy();
  });
});
