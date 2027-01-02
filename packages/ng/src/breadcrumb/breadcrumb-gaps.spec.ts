import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { describe, expect, it } from "vitest";
import { UBreadcrumb, type UBreadcrumbItem } from "./breadcrumb";

/** Phase 4 gap rows for ticket #249 (Angular). Row numbers follow the frozen breadcrumb report. */
describe("UBreadcrumb Phase 4 gap rows (#249)", () => {
  const home: UBreadcrumbItem = { icon: "pi pi-home", url: "/" };
  const items: UBreadcrumbItem[] = [
    { label: "Category", routerLink: "/category" },
    { label: "Details", routerLink: "/category/details" },
  ];

  function setup(model: UBreadcrumbItem[] = items, inputs: Record<string, unknown> = { home }) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(UBreadcrumb);
    fixture.componentRef.setInput("model", model);
    for (const [key, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(key, value);
    }
    fixture.detectChanges();
    return fixture;
  }

  const q = (f: { nativeElement: HTMLElement }, sel: string) =>
    f.nativeElement.querySelector(sel) as HTMLElement | null;
  const qa = (f: { nativeElement: HTMLElement }, sel: string) =>
    Array.from(f.nativeElement.querySelectorAll(sel)) as HTMLElement[];

  it("row 4: forwards target to router-link and plain links, home included", () => {
    const fixture = setup([{ label: "A", routerLink: "/a", target: "_blank" }], {
      home: { icon: "pi pi-home", routerLink: "/", target: "_self" },
    });
    const links = qa(fixture, "a");
    expect(links[0].getAttribute("target")).toBe("_self");
    expect(links[1].getAttribute("target")).toBe("_blank");
  });

  it("row 6: renders the default home glyph only when home has no icon", () => {
    const fixture = setup([], { home: { url: "/" } });
    expect(q(fixture, "a svg")).not.toBeNull();
    TestBed.resetTestingModule();
    const withIcon = setup([], { home });
    expect(q(withIcon, "a svg")).toBeNull();
    expect(q(withIcon, "a .pi-home")).not.toBeNull();
  });

  it("row 10: a separator template replaces the default glyph", () => {
    @Component({
      standalone: true,
      imports: [UBreadcrumb],
      template: `<u-breadcrumb [model]="model"
        ><ng-template #separator>/</ng-template></u-breadcrumb
      >`,
    })
    class Host {
      model = items;
    }
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const seps = qa(fixture, '[role="separator"]');
    expect(seps.length).toBe(1);
    expect(seps[0].textContent?.trim()).toBe("/");
  });

  it("row 11: an item template receives the item as $implicit, home included", () => {
    @Component({
      standalone: true,
      imports: [UBreadcrumb],
      template: `<u-breadcrumb [model]="model" [home]="home"
        ><ng-template #item let-item
          ><b class="custom">{{ item.label }}</b></ng-template
        ></u-breadcrumb
      >`,
    })
    class Host {
      model: UBreadcrumbItem[] = [{ label: "One" }, { label: "Two" }];
      home: UBreadcrumbItem = { label: "Home" };
    }
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    expect(qa(fixture, "b.custom").map((e) => e.textContent)).toEqual(["Home", "One", "Two"]);
    expect(qa(fixture, "a").length).toBe(0);
  });

  it("row 12: forwards routerLink extras (queryParams, fragment)", () => {
    const fixture = setup(
      [{ label: "A", routerLink: "/a", queryParams: { x: "1" }, fragment: "top" }],
      {}
    );
    expect(q(fixture, "a")?.getAttribute("href")).toBe("/a?x=1#top");
  });

  it("row 14: a hidden last item leaves no trailing separator and moves the current marking", () => {
    const fixture = setup(
      [
        { label: "A", routerLink: "/" },
        { label: "Hidden", routerLink: "/h", visible: false },
      ],
      {}
    );
    expect(qa(fixture, '[role="separator"]').length).toBe(0);
    expect(q(fixture, "a")?.getAttribute("aria-current")).toBe("page");
  });

  it("row 16: item extras reach the right elements", () => {
    const fixture = setup(
      [
        {
          label: "<i>x</i>",
          escape: false,
          title: "T",
          tabindex: 3,
          automationId: "auto",
          badge: "7",
          tooltip: "tip",
          url: "/x",
        },
      ],
      {}
    );
    const a = q(fixture, "a") as HTMLAnchorElement;
    expect(a.getAttribute("title")).toBe("T");
    expect(a.getAttribute("tabindex")).toBe("3");
    expect(a.getAttribute("data-automationid")).toBe("auto");
    expect(q(fixture, "a i")?.textContent).toBe("x");
    expect(q(fixture, "a u-badge")?.textContent?.trim()).toBe("7");
  });

  it("row 16: escapes HTML in the label by default", () => {
    const fixture = setup([{ label: "<i>x</i>", url: "/x" }], {});
    expect(q(fixture, "a i")).toBeNull();
    expect(q(fixture, "a")?.textContent).toContain("<i>x</i>");
  });

  it("row 17: styleClass and style land on the item element", () => {
    const fixture = setup(
      [{ label: "A", url: "/a", styleClass: "mine", style: { color: "red" } }],
      {}
    );
    const li = q(fixture, "li.u-breadcrumb-item") as HTMLElement;
    expect(li.classList.contains("mine")).toBe(true);
    expect(li.style.color).toBe("red");
  });

  it("row 18: id and native attributes stay on the host", () => {
    const fixture = setup();
    fixture.nativeElement.setAttribute("id", "crumbs");
    expect(fixture.nativeElement.id).toBe("crumbs");
  });

  it("row 19: pt maps sections to rendered elements", () => {
    const fixture = setup(items, {
      home,
      pt: {
        root: { "data-t": "root" },
        list: { "data-t": "list" },
        homeItem: { "data-t": "home" },
        item: { "data-t": "item" },
        itemLink: { "data-t": "link" },
        itemIcon: { "data-t": "icon" },
        itemLabel: { "data-t": "label" },
        separator: { "data-t": "sep" },
      },
    });
    const tag = (v: string) => qa(fixture, `[data-t="${v}"]`);
    expect(tag("root")[0]?.tagName).toBe("NAV");
    expect(tag("list")[0]?.tagName).toBe("OL");
    expect(tag("home").length).toBe(1);
    expect(tag("item").length).toBe(2);
    expect(tag("link").length).toBe(3);
    expect(tag("icon").length).toBe(1);
    expect(tag("label").length).toBe(2);
    expect(tag("sep").length).toBe(2);
  });

  it("row 19: pt.pcBadge reaches the item badge (#346)", () => {
    const fixture = setup([{ label: "A", badge: 3 }], {
      pt: { pcBadge: { root: { "data-t": "badge" } } },
    });
    expect(q(fixture, "u-badge")?.getAttribute("data-t")).toBe("badge");
  });

  it("row 20: unstyled drops the component classes", () => {
    const fixture = setup(items, { unstyled: true });
    expect(q(fixture, "nav")?.className ?? "").not.toContain("u-breadcrumb");
    expect(q(fixture, "ol")?.className ?? "").not.toContain("u-breadcrumb-list");
  });

  it("row 25: ptOptions.mergeSections false lets the instance pt replace the global one", () => {
    const fixture = setup(items, {
      pt: { root: { class: "mine" } },
      ptOptions: { mergeSections: false },
    });
    expect(q(fixture, "nav")?.classList.contains("mine")).toBe(true);
  });

  it("row 26: dt is accepted and scopes tokens to the instance", () => {
    const fixture = setup(items, { dt: { gap: "9px" } });
    expect(fixture.componentInstance.dt()).toEqual({ gap: "9px" });
  });
});
