import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UBlockUI } from "@ultimate/ng/block-ui";
import { UCard } from "./card";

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
    expect(getComputedStyle(footer).display).toBe("contents");
    expect(
      getComputedStyle(q(fixture.nativeElement, ".u-card-header") as HTMLElement).display
    ).toBe("contents");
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

  it("row 7: every pt section reaches its part and a function receives the instance", () => {
    const fixture = TestBed.createComponent(UCard);
    fixture.componentRef.setInput("header", "T");
    fixture.componentRef.setInput("subheader", "S");
    fixture.componentRef.setInput("pt", {
      header: { "data-s": "header" },
      body: { "data-s": "body" },
      title: { "data-s": "title" },
      subtitle: { "data-s": "subtitle" },
      content: { "data-s": "content" },
      footer: { "data-s": "footer" },
      root: () => ({ "data-fn": "1" }),
    });
    fixture.detectChanges();
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.getAttribute("data-fn")).toBe("1");
    for (const name of ["header", "body", "title", "subtitle", "content", "footer"]) {
      expect(q(el, `.u-card-${name}`)?.getAttribute("data-s")).toBe(name);
    }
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

describe("UCard review follow-ups (#250)", () => {
  it("ignores templates declared deeper than the card's own content", () => {
    @Component({
      standalone: true,
      imports: [UCard],
      template: `<u-card
        ><div>
          <ng-template #header><i class="nested">H</i></ng-template>
          <ng-template #title><i class="nested">T</i></ng-template>
          <ng-template #subtitle><i class="nested">S</i></ng-template>
          <ng-template #content><i class="nested">C</i></ng-template>
          <ng-template #footer><i class="nested">F</i></ng-template>
        </div></u-card
      >`,
    })
    class Host {}
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll(".nested").length).toBe(0);
  });
});
