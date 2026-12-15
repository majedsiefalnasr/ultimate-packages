import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UBlockUI } from "../block-ui";
import { UCard } from "./card";
import { cardStyleModule } from "./card-style";

/** Phase 4 gap rows for ticket #250 (Angular). Row numbers follow the frozen card report. */
describe("UCard Phase 4 gap rows (#250)", () => {
  const q = (el: HTMLElement, sel: string) => el.querySelector(sel) as HTMLElement | null;

  it("row 1: header and footer templates render inside their wrappers", () => {
    @Component({
      standalone: true,
      imports: [UCard],
      template: `<u-card
        ><ng-template #header><i class="h">H</i></ng-template>
        <ng-template #footer><i class="f">F</i></ng-template
        >body</u-card
      >`,
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(q(el, ".u-card-header .h")?.textContent).toBe("H");
    expect(q(el, ".u-card-footer .f")?.textContent).toBe("F");
  });

  it("row 1: an empty footer wrapper takes no space", () => {
    const fixture = TestBed.createComponent(UCard);
    fixture.detectChanges();
    const footer = q(fixture.nativeElement, ".u-card-footer") as HTMLElement;
    expect(footer.childElementCount).toBe(0);
    expect(footer.textContent).toBe("");
    expect(cardStyleModule.css).toMatch(/\.u-card-footer:empty\s*\{[^}]*display:\s*none/);
    expect(cardStyleModule.css).toMatch(/\.u-card-header:empty\s*\{[^}]*display:\s*none/);
  });

  it("row 2: title and subtitle templates replace the string inputs", () => {
    @Component({
      standalone: true,
      imports: [UCard],
      template: `<u-card
        ><ng-template #title><b class="t">T</b></ng-template>
        <ng-template #subtitle><b class="s">S</b></ng-template
        >body</u-card
      >`,
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(q(el, ".u-card-title .t")?.textContent).toBe("T");
    expect(q(el, ".u-card-subtitle .s")?.textContent).toBe("S");
  });

  it("row 3: a content template renders inside the content wrapper", () => {
    @Component({
      standalone: true,
      imports: [UCard],
      template: `<u-card
        ><ng-template #content><p class="c">C</p></ng-template></u-card
      >`,
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    expect(q(fixture.nativeElement, ".u-card-content .c")?.textContent).toBe("C");
  });

  it("row 4: getBlockableElement returns the card root", () => {
    const fixture = TestBed.createComponent(UCard);
    fixture.detectChanges();
    expect(fixture.componentInstance.getBlockableElement()).toBe(fixture.nativeElement);
  });

  it("row 4: UBlockUI target mounts its mask inside the card", async () => {
    @Component({
      standalone: true,
      imports: [UCard, UBlockUI],
      template: `<u-card #card>body</u-card><u-block-ui [target]="card" [blocked]="true" />`,
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    const card = q(fixture.nativeElement, "u-card") as HTMLElement;
    expect(card.querySelector(".u-blockui-mask")).not.toBeNull();
    expect(card.style.position).toBe("relative");
  });

  it("row 5: native class, style and aria coexist with the component root class", () => {
    @Component({
      standalone: true,
      imports: [UCard],
      template: `<u-card
        class="mine"
        style="width: 10rem"
        [class.dyn]="dyn()"
        [attr.aria-label]="label()"
        role="region"
        id="c1"
        >body</u-card
      >`,
    })
    class Host {
      dyn = signal(false);
      label = signal("One");
    }
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const root = q(fixture.nativeElement, "u-card") as HTMLElement;
    expect(root.classList.contains("u-card")).toBe(true);
    expect(root.classList.contains("mine")).toBe(true);
    expect(root.style.width).toBe("10rem");
    expect(root.getAttribute("aria-label")).toBe("One");
    expect(root.getAttribute("role")).toBe("region");
    expect(root.id).toBe("c1");
    fixture.componentInstance.dyn.set(true);
    fixture.componentInstance.label.set("Two");
    fixture.detectChanges();
    expect(root.classList.contains("dyn")).toBe(true);
    expect(root.classList.contains("u-card")).toBe(true);
    expect(root.classList.contains("mine")).toBe(true);
    expect(root.getAttribute("aria-label")).toBe("Two");
  });

  it("row 7 and 8: pt sections and ptOptions reach the parts", () => {
    const fixture = TestBed.createComponent(UCard);
    fixture.componentRef.setInput("header", "T");
    fixture.componentRef.setInput("pt", { root: { "data-r": "1" }, title: { "data-t": "1" } });
    fixture.componentRef.setInput("ptOptions", { mergeSections: true });
    fixture.detectChanges();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.getAttribute("data-r")).toBe("1");
    expect(q(el, ".u-card-title")?.getAttribute("data-t")).toBe("1");
  });

  it("row 9: unstyled drops the component classes", () => {
    const fixture = TestBed.createComponent(UCard);
    fixture.componentRef.setInput("header", "T");
    fixture.componentRef.setInput("unstyled", true);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.classList.contains("u-card")).toBe(false);
    expect(q(el, ".u-card-title")).toBeNull();
  });

  it("row 10: a per-instance dt is accepted", () => {
    const fixture = TestBed.createComponent(UCard);
    fixture.componentRef.setInput("dt", { body: { padding: "3rem" } });
    fixture.detectChanges();
    expect(fixture.componentInstance.dt()).toEqual({ body: { padding: "3rem" } });
    expect((fixture.nativeElement as HTMLElement).classList.contains("u-card")).toBe(true);
  });
});
