import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it, vi } from "vitest";
import { UMessage } from "./message";
import { messageStyleModule } from "./message-style";

describe("UMessage", () => {
  it("renders projected content with default info severity", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `<u-message>Hello</u-message>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-message");
    expect(root?.textContent?.trim()).toContain("Hello");
    expect(root?.classList.contains("u-message-info")).toBe(true);
    expect(root?.getAttribute("role")).toBe("alert");
    expect(root?.getAttribute("aria-live")).toBe("polite");
  });

  it("applies the severity class", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `<u-message severity="error">Oops</u-message>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-message");
    expect(root?.classList.contains("u-message-error")).toBe(true);
    expect(root?.getAttribute("data-severity")).toBe("error");
    expect(root?.getAttribute("data-p")).toBe("error");
  });

  it("row 1: supports escaped text input by default and unescaped HTML when escape is false", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `
        <u-message id="escaped" text="<b>Bold</b>"></u-message>
        <u-message id="unescaped" text="<b>Bold</b>" [escape]="false"></u-message>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const escaped = fixture.nativeElement.querySelector("#escaped .u-message-text") as HTMLElement;
    const unescaped = fixture.nativeElement.querySelector(
      "#unescaped .u-message-text"
    ) as HTMLElement;
    expect(escaped.textContent).toBe("<b>Bold</b>");
    expect(escaped.querySelector("b")).toBeNull();
    expect(unescaped.querySelector("b")?.textContent).toBe("Bold");
  });

  it("does not render a close button when closable is false", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `<u-message>Hi</u-message>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-message-close-button")).toBeFalsy();
  });

  it("closes and emits onClose when the close button is clicked", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `<u-message [closable]="true" (onClose)="closed = true">Hi</u-message>`,
    })
    class HostComponent {
      closed = false;
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const button = fixture.nativeElement.querySelector(
      ".u-message-close-button"
    ) as HTMLButtonElement;
    expect(button).toBeTruthy();
    button.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-message")).toBeFalsy();
    expect(fixture.componentInstance.closed).toBe(true);
  });

  it("auto-closes after the life delay elapses", () => {
    vi.useFakeTimers();
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `<u-message [life]="1000">Bye</u-message>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-message")).toBeTruthy();
    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-message")).toBeFalsy();
    vi.useRealTimers();
  });

  it("renders an icon when icon is provided", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `<u-message icon="pi pi-check">Done</u-message>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const icon = fixture.nativeElement.querySelector(".u-message-icon");
    expect(icon?.classList.contains("pi-check")).toBe(true);
  });

  it("row 3: supports custom #icon, #closeicon, and #container templates", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `
        <u-message id="icons" [closable]="true">
          <ng-template #icon><span class="custom-icon">!</span></ng-template>
          <ng-template #closeicon><span class="custom-close">X</span></ng-template>
          Body
        </u-message>
        <u-message
          id="container"
          icon="pi pi-info-circle"
          [closable]="true"
          (onClose)="closed = true"
        >
          <ng-template #container let-closeCallback="closeCallback">
            <div class="custom-container">
              <button class="custom-btn" (click)="closeCallback($event)">Dismiss</button>
            </div>
          </ng-template>
        </u-message>
      `,
    })
    class HostComponent {
      closed = false;
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector("#icons .custom-icon")?.textContent).toBe("!");
    expect(fixture.nativeElement.querySelector("#icons .custom-close")?.textContent).toBe("X");
    expect(fixture.nativeElement.querySelector("#container .u-message-icon")).toBeTruthy();
    expect(fixture.nativeElement.querySelector("#container .u-message-close-button")).toBeTruthy();
    const dismiss = fixture.nativeElement.querySelector(
      "#container .custom-btn"
    ) as HTMLButtonElement;
    expect(dismiss).toBeTruthy();
    dismiss.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.closed).toBe(true);
    expect(fixture.nativeElement.querySelector("#container .u-message")).toBeFalsy();
  });

  it("row 5: detects the leave animation after applying its class and ignores other animations", () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(UMessage);
    fixture.componentRef.setInput("closable", true);
    fixture.componentRef.setInput("life", 100);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-message") as HTMLElement;
    expect(root.classList.contains("u-message-enter-active")).toBe(true);
    const original = globalThis.getComputedStyle;
    const spy = vi.spyOn(globalThis, "getComputedStyle").mockImplementation(
      (el) =>
        ({
          ...original(el),
          animationName: el.classList.contains("u-message-leave-active")
            ? "u-animate-message-leave"
            : "none",
          animationDuration: el.classList.contains("u-message-leave-active") ? "0.15s" : "0s",
        }) as CSSStyleDeclaration
    );
    const animationEnd = (name: string) =>
      Object.assign(new Event("animationend", { bubbles: true }), { animationName: name });
    try {
      vi.advanceTimersByTime(90);
      root.querySelector("button")!.click();
      fixture.detectChanges();
      expect(root.classList.contains("u-message-leave-active")).toBe(true);
      expect(root.classList.contains("u-message-enter-active")).toBe(false);
      vi.advanceTimersByTime(10);
      fixture.detectChanges();
      root.dispatchEvent(animationEnd("u-animate-message-enter"));
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-message")).toBe(root);
      root.dispatchEvent(animationEnd("u-animate-message-leave"));
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-message")).toBeNull();
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      fixture.destroy();
      spy.mockRestore();
      vi.useRealTimers();
    }
  });

  it("row 5: drops the enter class once the enter animation ends", () => {
    const fixture = TestBed.createComponent(UMessage);
    fixture.componentRef.setInput("closable", true);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector(".u-message") as HTMLElement;
    const animationEnd = (name: string) =>
      Object.assign(new Event("animationend", { bubbles: true }), { animationName: name });
    expect(root.classList.contains("u-message-enter-active")).toBe(true);

    root.querySelector("button")!.dispatchEvent(animationEnd("u-animate-message-enter"));
    root.dispatchEvent(animationEnd("other"));
    fixture.detectChanges();
    expect(root.classList.contains("u-message-enter-active")).toBe(true);

    root.dispatchEvent(animationEnd("u-animate-message-enter"));
    fixture.detectChanges();
    expect(root.classList.contains("u-message-enter-active")).toBe(false);
    expect(fixture.nativeElement.querySelector(".u-message")).toBe(root);
  });

  it("row 5: removes the message once the leave fallback elapses", () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(UMessage);
    fixture.componentRef.setInput("life", 100);
    fixture.detectChanges();
    const original = globalThis.getComputedStyle;
    const spy = vi.spyOn(globalThis, "getComputedStyle").mockImplementation(
      (el) =>
        ({
          ...original(el),
          animationName: el.classList.contains("u-message-leave-active")
            ? "u-animate-message-leave"
            : "none",
          animationDuration: "0.15s",
        }) as CSSStyleDeclaration
    );
    try {
      vi.advanceTimersByTime(100);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-message-leave-active")).toBeTruthy();
      vi.advanceTimersByTime(199);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-message")).toBeTruthy();
      vi.advanceTimersByTime(1);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector(".u-message")).toBeNull();
    } finally {
      fixture.destroy();
      spy.mockRestore();
      vi.useRealTimers();
    }
  });

  it("row 6: applies pt to sections", () => {
    @Component({
      standalone: true,
      imports: [UMessage],
      template: `
        <u-message
          [closable]="true"
          icon="pi pi-info-circle"
          [pt]="{
            host: { 'data-h': '1' },
            root: { 'data-r': '1' },
            contentWrapper: { 'data-w': '1' },
            content: { 'data-c': '1' },
            icon: { 'data-i': '1' },
            text: { 'data-t': '1' },
            closeButton: { 'data-cb': '1' },
            closeIcon: { 'data-ci': '1' },
          }"
          [ptOptions]="{ mergeSections: true }"
        >
          PT
        </u-message>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-message") as HTMLElement;
    const root = fixture.nativeElement.querySelector(".u-message") as HTMLElement;
    expect(host.getAttribute("data-h")).toBe("1");
    expect(root.getAttribute("data-r")).toBe("1");
    expect(root.getAttribute("data-pc-name")).toBe("message");
    expect(root.querySelector(".u-message-content-wrapper")?.getAttribute("data-w")).toBe("1");
    expect(root.querySelector(".u-message-content")?.getAttribute("data-c")).toBe("1");
    expect(root.querySelector(".u-message-icon")?.getAttribute("data-i")).toBe("1");
    expect(root.querySelector(".u-message-text")?.getAttribute("data-t")).toBe("1");
    expect(root.querySelector(".u-message-close-button")?.getAttribute("data-cb")).toBe("1");
    expect(root.querySelector(".u-message-close-icon")?.getAttribute("data-ci")).toBe("1");
  });

  it("row 8: unstyled drops component classes and enter transition class", () => {
    const fixture = TestBed.createComponent(UMessage);
    fixture.componentRef.setInput("unstyled", true);
    fixture.componentRef.setInput("pt", { root: { class: "custom-root" } });
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector('[role="alert"]') as HTMLElement;
    expect(root.classList.contains("u-message")).toBe(false);
    expect(root.classList.contains("u-message-enter-active")).toBe(false);
    expect(root.classList.contains("custom-root")).toBe(true);
  });

  it("row 9: per-instance dt attaches a scoped attribute selector", () => {
    const fixture = TestBed.createComponent(UMessage);
    fixture.componentRef.setInput("dt", { borderRadius: "12px" });
    fixture.detectChanges();
    const attrs = Array.from((fixture.nativeElement as HTMLElement).attributes).map((a) => a.name);
    expect(attrs.some((name) => /^pc\d+/.test(name))).toBe(true);
  });

  it("row 10: consumes shared uix-styles message CSS", () => {
    expect(messageStyleModule.css).toContain(".u-message-content-wrapper");
    expect(messageStyleModule.css).toContain("dt('message.text.font.weight')");
  });
});
