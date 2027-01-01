import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { UToastService } from "@ultimate/ng-core";
import { UToast } from "./toast";

describe("UToast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows a message queued via UToastService.add()", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ severity: "info", summary: "Saved", detail: "Your changes were saved." });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector(".u-toast-summary")?.textContent).toBe("Saved");
    expect(fixture.nativeElement.querySelector(".u-toast-detail")?.textContent).toBe(
      "Your changes were saved."
    );
  });

  it("applies the severity class", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ severity: "error", summary: "Failed" });
    fixture.detectChanges();

    expect(
      fixture.nativeElement
        .querySelector(".u-toast-message")
        ?.classList.contains("u-toast-message-error")
    ).toBe(true);
  });

  it("auto-dismisses after the default life elapses", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "Bye" });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeTruthy();

    await vi.advanceTimersByTimeAsync(3000);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("does not auto-dismiss a sticky message", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "Persistent", sticky: true });
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(10000);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeTruthy();
  });

  it("dismisses manually via the close button, removing only that message (queue-identity)", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "First", sticky: true });
    service.add({ summary: "Second", sticky: true });
    fixture.detectChanges();

    const buttons: HTMLButtonElement[] =
      fixture.nativeElement.querySelectorAll(".u-toast-close-button");
    expect(buttons.length).toBe(2);
    buttons[0].click();
    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();

    const summaries = fixture.nativeElement.querySelectorAll(".u-toast-summary");
    expect(summaries.length).toBe(1);
    expect(summaries[0].textContent).toBe("Second");
  });

  it("stacks multiple queued messages in order", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "One", sticky: true });
    service.add({ summary: "Two", sticky: true });
    service.add({ summary: "Three", sticky: true });
    fixture.detectChanges();

    const summaries: HTMLElement[] = fixture.nativeElement.querySelectorAll(".u-toast-summary");
    expect(Array.from(summaries).map((el) => el.textContent)).toEqual(["One", "Two", "Three"]);
  });

  it("only accepts messages matching its own key", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast key="secondary"></u-toast>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "Wrong key" });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeFalsy();

    service.add({ summary: "Right key", key: "secondary" });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-summary")?.textContent).toBe("Right key");
  });

  it("clears all messages when UToastService.clear() is called", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "A", sticky: true });
    service.add({ summary: "B", sticky: true });
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll(".u-toast-message").length).toBe(2);

    service.clear();

    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll(".u-toast-message").length).toBe(0);
  });

  it("applies the position class", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast position="bottom-left"></u-toast>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector(".u-toast")?.classList.contains("u-toast-bottom-left")
    ).toBe(true);
  });

  it("does not render a close button when closable is false", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ summary: "No close", closable: false, sticky: true });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector(".u-toast-close-button")).toBeFalsy();
  });

  it("renders the upstream-aligned message structure (GAP-064 G3-A A2)", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    TestBed.inject(UToastService).add({ severity: "warn", summary: "S", detail: "D" });
    fixture.detectChanges();

    const content = fixture.nativeElement.querySelector(
      ".u-toast-message > .u-toast-message-content"
    ) as HTMLElement;
    const [text, container, ...rest] = Array.from(content.children) as HTMLElement[];
    expect(rest).toHaveLength(0);
    expect(text.className).toBe("u-toast-message-text");
    expect(Array.from(text.children, (c) => c.className)).toEqual([
      "u-toast-summary",
      "u-toast-detail",
    ]);
    expect(container.tagName).toBe("DIV");
    expect(container.classList).toHaveLength(0);
    expect(Array.from(container.children, (c) => c.className)).toEqual(["u-toast-close-button"]);
  });

  it("omits the close-button container for a non-closable message (GAP-064 G3-A A2)", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    TestBed.inject(UToastService).add({ severity: "info", summary: "S", closable: false });
    fixture.detectChanges();

    const content = fixture.nativeElement.querySelector(
      ".u-toast-message > .u-toast-message-content"
    ) as HTMLElement;
    expect(Array.from(content.children, (c) => c.className)).toEqual(["u-toast-message-text"]);
    expect(Array.from(content.children[0].children, (c) => c.className)).toEqual([
      "u-toast-summary",
    ]);
  });

  it("supports custom message and headless templates with closeFn", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `
        <u-toast>
          <ng-template #message let-msg let-closeFn="closeFn">
            <span class="custom-msg">{{ msg.summary }}</span>
            <button type="button" class="custom-close" (click)="closeFn()">Dismiss</button>
          </ng-template>
        </u-toast>
      `,
    })
    class MessageHostComponent {}
    const fixture = TestBed.createComponent(MessageHostComponent);
    fixture.detectChanges();
    TestBed.inject(UToastService).add({ summary: "Custom", sticky: true });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector(".custom-msg")?.textContent).toBe("Custom");
    expect(fixture.nativeElement.querySelector(".u-toast-close-button")).toBeTruthy();
    (fixture.nativeElement.querySelector(".custom-close") as HTMLButtonElement).click();
    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeFalsy();

    @Component({
      standalone: true,
      imports: [UToast],
      template: `
        <u-toast>
          <ng-template #headless let-msg let-closeFn="closeFn">
            <div class="headless-msg">{{ msg.summary }}</div>
            <button type="button" class="headless-close" (click)="closeFn()">Close</button>
          </ng-template>
        </u-toast>
      `,
    })
    class HeadlessHostComponent {}
    const headlessFixture = TestBed.createComponent(HeadlessHostComponent);
    headlessFixture.detectChanges();
    TestBed.inject(UToastService).add({ summary: "Headless", sticky: true });
    headlessFixture.detectChanges();

    expect(headlessFixture.nativeElement.querySelector(".headless-msg")?.textContent).toBe(
      "Headless"
    );
    expect(headlessFixture.nativeElement.querySelector(".u-toast-message-content")).toBeFalsy();
    (headlessFixture.nativeElement.querySelector(".headless-close") as HTMLButtonElement).click();
    await vi.advanceTimersByTimeAsync(0);
    headlessFixture.detectChanges();
    expect(headlessFixture.nativeElement.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("pauses auto-dismiss on mouseenter and restarts the full life on mouseleave", async () => {
    @Component({ standalone: true, imports: [UToast], template: `<u-toast></u-toast>` })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    TestBed.inject(UToastService).add({ summary: "Hover", life: 3000 });
    fixture.detectChanges();

    const message = fixture.nativeElement.querySelector(".u-toast-message") as HTMLElement;
    await vi.advanceTimersByTimeAsync(1200);
    message.dispatchEvent(new Event("mouseenter"));

    await vi.advanceTimersByTimeAsync(5000);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeTruthy();

    message.dispatchEvent(new Event("mouseleave"));
    await vi.advanceTimersByTimeAsync(2999);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeTruthy();

    await vi.advanceTimersByTimeAsync(1);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("manages ZIndex when messages are shown and cleared", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast [baseZIndex]="2000"></u-toast>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-toast") as HTMLElement;
    const service = TestBed.inject(UToastService);

    expect(host.style.zIndex).toBe("");
    service.add({ summary: "Stack", sticky: true });
    fixture.detectChanges();
    expect(Number(host.style.zIndex)).toBeGreaterThan(1100);

    service.clear();

    await vi.advanceTimersByTimeAsync(0);
    fixture.detectChanges();
    expect(host.style.zIndex).toBe("");
  });

  it("injects and cleans up responsive breakpoint styles", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast [breakpoints]="bps"></u-toast>`,
    })
    class HostComponent {
      bps = { "920px": { width: "100%", right: "0", left: "0" } };
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-toast") as HTMLElement;
    const attr = Array.from(host.attributes).find((a) => a.name.startsWith("u-toast-bp"));
    expect(attr).toBeTruthy();

    const styleEl = document.head.querySelector(`style[data-u-toast-breakpoints="${attr!.name}"]`);
    expect(styleEl?.textContent).toContain("@media screen and (max-width: 920px)");
    expect(styleEl?.textContent).toContain("width: 100% !important;");

    fixture.destroy();
    expect(
      document.head.querySelector(`style[data-u-toast-breakpoints="${attr!.name}"]`)
    ).toBeFalsy();
  });

  it("suppresses duplicates when preventOpenDuplicates or preventDuplicates is enabled", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast [preventOpenDuplicates]="true"></u-toast>`,
    })
    class OpenDupHostComponent {}
    const openFixture = TestBed.createComponent(OpenDupHostComponent);
    openFixture.detectChanges();
    const service = TestBed.inject(UToastService);

    service.add({ severity: "info", summary: "Dup", detail: "Same", sticky: true });
    service.add({ severity: "info", summary: "Dup", detail: "Same", sticky: true });
    openFixture.detectChanges();
    expect(openFixture.nativeElement.querySelectorAll(".u-toast-message").length).toBe(1);

    service.clear();

    await vi.advanceTimersByTimeAsync(0);
    openFixture.detectChanges();
    service.add({ severity: "info", summary: "Dup", detail: "Same", sticky: true });
    openFixture.detectChanges();
    expect(openFixture.nativeElement.querySelectorAll(".u-toast-message").length).toBe(1);
    openFixture.destroy();

    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast [preventDuplicates]="true"></u-toast>`,
    })
    class DupHostComponent {}
    const dupFixture = TestBed.createComponent(DupHostComponent);
    dupFixture.detectChanges();

    service.add({ severity: "warn", summary: "Once", detail: "Ever", sticky: true });
    dupFixture.detectChanges();
    service.clear();
    await vi.advanceTimersByTimeAsync(0);
    dupFixture.detectChanges();
    service.add({ severity: "warn", summary: "Once", detail: "Ever", sticky: true });
    dupFixture.detectChanges();
    expect(dupFixture.nativeElement.querySelectorAll(".u-toast-message").length).toBe(0);
    dupFixture.destroy();
  });

  it("treats life: 0 as fallback to component life (PrimeNG parity)", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `<u-toast [life]="2500"></u-toast>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    TestBed.inject(UToastService).add({ summary: "Zero", life: 0 });
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(2499);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeTruthy();

    await vi.advanceTimersByTimeAsync(1);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("supports pt, ptOptions, unstyled, and dt", async () => {
    @Component({
      standalone: true,
      imports: [UToast],
      template: `
        <u-toast
          [unstyled]="true"
          [pt]="{ root: { 'data-pt-root': 'yes' }, message: { 'data-pt-msg': 'yes' } }"
          [ptOptions]="{ mergeSections: true }"
          [dt]="{ toast: { width: '18rem' } }"
        ></u-toast>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    TestBed.inject(UToastService).add({ summary: "PT", sticky: true });
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector("u-toast") as HTMLElement;
    const message = fixture.nativeElement.querySelector("[data-pt-msg='yes']") as HTMLElement;
    expect(host.getAttribute("data-pt-root")).toBe("yes");
    expect(host.classList.contains("u-toast")).toBe(false);
    expect(message).toBeTruthy();
    expect(message.classList.contains("u-toast-message")).toBe(false);
  });
});
