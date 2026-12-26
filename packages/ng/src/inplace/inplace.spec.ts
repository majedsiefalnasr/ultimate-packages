import { Component, signal, viewChild } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UInplace } from "./inplace";

describe("UInplace", () => {
  it("renders the display slot when inactive", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `<u-inplace><span displayContent>Click to edit</span></u-inplace>`,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-inplace-display")?.textContent).toContain(
      "Click to edit"
    );
    expect(fixture.nativeElement.querySelector(".u-inplace-content")).toBeFalsy();
  });

  it("activates and shows the content template on click", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace>
          <span displayContent>Click to edit</span>
          <ng-template #content let-closeCallback="closeCallback">
            <input class="editor" />
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const display = fixture.nativeElement.querySelector(".u-inplace-display") as HTMLElement;
    display.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".editor")).toBeTruthy();
    expect(fixture.nativeElement.querySelector(".u-inplace-display")).toBeFalsy();
  });

  it("activates on Enter keydown", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace>
          <span displayContent>Click to edit</span>
          <ng-template #content>
            <input class="editor" />
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const display = fixture.nativeElement.querySelector(".u-inplace-display") as HTMLElement;
    display.dispatchEvent(new KeyboardEvent("keydown", { code: "Enter", bubbles: true }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".editor")).toBeTruthy();
  });

  it("invokes closeCallback from the content template to deactivate", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace [active]="true">
          <span displayContent>Click to edit</span>
          <ng-template #content let-closeCallback="closeCallback">
            <button class="close" (click)="closeCallback($event)">Close</button>
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".close")).toBeTruthy();
    (fixture.nativeElement.querySelector(".close") as HTMLElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-inplace-display")).toBeTruthy();
  });

  it("does not activate when disabled", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace [disabled]="true">
          <span displayContent>Click to edit</span>
          <ng-template #content>
            <input class="editor" />
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const display = fixture.nativeElement.querySelector(".u-inplace-display") as HTMLElement;
    display.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".editor")).toBeFalsy();
  });

  it("emits onActivate and onDeactivate", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace (onActivate)="activated = true" (onDeactivate)="deactivated = true">
          <span displayContent>Click to edit</span>
          <ng-template #content let-closeCallback="closeCallback">
            <button class="close" (click)="closeCallback($event)">Close</button>
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {
      activated = false;
      deactivated = false;
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    (fixture.nativeElement.querySelector(".u-inplace-display") as HTMLElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.activated).toBe(true);
    (fixture.nativeElement.querySelector(".close") as HTMLElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.deactivated).toBe(true);
  });

  it("re-syncs with external active changes after user interaction", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace [active]="active()">
          <span displayContent>Click to edit</span>
          <ng-template #content let-closeCallback="closeCallback">
            <button class="close" (click)="closeCallback($event)">Close</button>
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {
      active = signal(false);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    (fixture.nativeElement.querySelector(".u-inplace-display") as HTMLElement).click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".close")).toBeTruthy();

    fixture.componentInstance.active.set(true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".close")).toBeTruthy();

    fixture.componentInstance.active.set(false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-inplace-display")).toBeTruthy();
    expect(fixture.nativeElement.querySelector(".close")).toBeFalsy();
  });

  it("exposes public activate() and deactivate() methods", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace
          (onActivate)="activated = activated + 1"
          (onDeactivate)="deactivated = deactivated + 1"
        >
          <span displayContent>Click to edit</span>
          <ng-template #content>
            <input class="editor" />
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {
      inplace = viewChild.required(UInplace);
      activated = 0;
      deactivated = 0;
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    fixture.componentInstance.inplace().activate();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".editor")).toBeTruthy();
    expect(fixture.componentInstance.activated).toBe(1);

    fixture.componentInstance.inplace().deactivate();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-inplace-display")).toBeTruthy();
    expect(fixture.componentInstance.deactivated).toBe(1);
  });

  it("merges consumer class and native attributes on the host element", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace class="custom-inplace" id="my-inplace" style="color: red">
          <span displayContent>Click to edit</span>
        </u-inplace>
      `,
    })
    class HostComponent {}
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-inplace") as HTMLElement;
    expect(host.classList.contains("u-inplace")).toBe(true);
    expect(host.classList.contains("u-component")).toBe(true);
    expect(host.classList.contains("custom-inplace")).toBe(true);
    expect(host.id).toBe("my-inplace");
    expect(host.style.color).toBe("red");
  });

  it("applies pt, ptOptions, unstyled and scoped dt", () => {
    @Component({
      standalone: true,
      imports: [UInplace],
      template: `
        <u-inplace [pt]="pt" [ptOptions]="ptOptions" [unstyled]="unstyled()" [dt]="dt">
          <span displayContent>Click to edit</span>
          <ng-template #content>
            <input class="editor" />
          </ng-template>
        </u-inplace>
      `,
    })
    class HostComponent {
      pt = {
        root: { "data-test-root": "1" },
        display: { "data-test-display": "2" },
        content: { "data-test-content": "3" },
      };
      ptOptions = { mergeProps: true };
      dt = { padding: "1rem" };
      unstyled = signal(false);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-inplace") as HTMLElement;
    const display = fixture.nativeElement.querySelector(".u-inplace-display") as HTMLElement;
    expect(host.getAttribute("data-test-root")).toBe("1");
    expect(host.getAttribute("data-pc-name")).toBe("inplace");
    expect(display.getAttribute("data-test-display")).toBe("2");
    expect(display.getAttribute("data-pc-section")).toBe("display");
    expect(Array.from(host.attributes).some((attr) => attr.name.startsWith("pc"))).toBe(true);

    display.click();
    fixture.detectChanges();
    const content = fixture.nativeElement.querySelector(".u-inplace-content") as HTMLElement;
    expect(content.getAttribute("data-test-content")).toBe("3");
    expect(content.getAttribute("data-pc-section")).toBe("content");

    fixture.componentInstance.unstyled.set(true);
    fixture.detectChanges();
    expect(host.classList.contains("u-inplace")).toBe(false);
    expect(content.classList.contains("u-inplace-content")).toBe(false);
  });
});
