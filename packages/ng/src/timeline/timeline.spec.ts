import { Component, signal } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { UTimeline } from "./timeline";

describe("UTimeline", () => {
  it("renders one event row per value entry", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events">
        <ng-template #content let-event>{{ event }}</ng-template>
      </u-timeline>`,
    })
    class HostComponent {
      events = ["Ordered", "Shipped", "Delivered"];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll(".u-timeline-event");
    expect(rows.length).toBe(3);
    expect(rows[0].textContent).toContain("Ordered");
    expect(rows[2].textContent).toContain("Delivered");
  });

  it("renders a connector between events but not after the last one", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events"></u-timeline>`,
    })
    class HostComponent {
      events = ["A", "B"];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const connectors = fixture.nativeElement.querySelectorAll(".u-timeline-event-connector");
    expect(connectors.length).toBe(1);
  });

  it("applies horizontal layout class", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events" layout="horizontal"></u-timeline>`,
    })
    class HostComponent {
      events = ["A"];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(
      fixture.nativeElement
        .querySelector(".u-timeline")
        ?.classList.contains("u-timeline-horizontal")
    ).toBe(true);
  });

  it("renders a default marker when no marker template is provided", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events"></u-timeline>`,
    })
    class HostComponent {
      events = ["A"];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-timeline-event-marker")).toBeTruthy();
  });

  it("renders a custom marker template when provided", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events">
        <ng-template #marker let-event
          ><span class="custom-marker">{{ event }}</span></ng-template
        >
      </u-timeline>`,
    })
    class HostComponent {
      events = ["A"];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".custom-marker")?.textContent).toBe("A");
    expect(fixture.nativeElement.querySelector(".u-timeline-event-marker")).toBeFalsy();
  });

  it("row 2: applies align class and data-p for left, right, top, bottom, and alternate", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events" [align]="align()" [layout]="layout()"></u-timeline>`,
    })
    class HostComponent {
      events = ["A", "B"];
      align = signal<"left" | "right" | "top" | "bottom" | "alternate">("left");
      layout = signal<"vertical" | "horizontal">("vertical");
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement.querySelector("u-timeline") as HTMLElement;
    expect(root.classList.contains("u-timeline-left")).toBe(true);
    expect(root.getAttribute("data-p")).toBe("vertical left");

    for (const align of ["right", "top", "bottom", "alternate"] as const) {
      fixture.componentInstance.align.set(align);
      fixture.detectChanges();
      expect(root.classList.contains(`u-timeline-${align}`)).toBe(true);
      expect(root.getAttribute("data-p")).toBe(`vertical ${align}`);
    }

    fixture.componentInstance.layout.set("horizontal");
    fixture.componentInstance.align.set("bottom");
    fixture.detectChanges();
    expect(root.classList.contains("u-timeline-horizontal")).toBe(true);
    expect(root.classList.contains("u-timeline-bottom")).toBe(true);
    expect(root.getAttribute("data-p")).toBe("horizontal bottom");
  });

  it("row 7: getBlockableElement returns the first event element or the host when empty", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline [value]="events()"></u-timeline>`,
    })
    class HostComponent {
      events = signal<string[]>(["A", "B"]);
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const comp = fixture.debugElement.children[0].componentInstance as UTimeline<string>;
    const host = fixture.nativeElement.querySelector("u-timeline") as HTMLElement;
    const firstEvent = host.querySelector(".u-timeline-event") as HTMLElement;
    expect(comp.getBlockableElement()).toBe(firstEvent);

    fixture.componentInstance.events.set([]);
    fixture.detectChanges();
    expect(comp.getBlockableElement()).toBe(host);
  });

  it("row 8 (host probe): native class, style, id, aria-*, and data-* coexist with host classes", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline
        [value]="events"
        class="custom-timeline"
        style="gap: 4px"
        id="my-timeline"
        aria-label="Order history"
        data-testid="tl-probe"
      ></u-timeline>`,
    })
    class HostComponent {
      events = ["A"];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-timeline") as HTMLElement;
    expect(host.classList.contains("u-timeline")).toBe(true);
    expect(host.classList.contains("u-timeline-vertical")).toBe(true);
    expect(host.classList.contains("u-timeline-left")).toBe(true);
    expect(host.classList.contains("custom-timeline")).toBe(true);
    expect(host.style.gap).toBe("4px");
    expect(host.id).toBe("my-timeline");
    expect(host.getAttribute("aria-label")).toBe("Order history");
    expect(host.getAttribute("data-testid")).toBe("tl-probe");
  });

  it("rows 11-14: forwards pt, ptOptions, unstyled, and dt through UBaseComponent", () => {
    @Component({
      standalone: true,
      imports: [UTimeline],
      template: `<u-timeline
        [value]="events"
        [pt]="pt"
        [ptOptions]="ptOptions"
        [unstyled]="unstyled()"
        [dt]="dt"
      ></u-timeline>`,
    })
    class HostComponent {
      events = ["A", "B"];
      pt = {
        root: { "data-pt-root": "yes" },
        event: { "data-pt-event": "yes" },
        eventOpposite: { "data-pt-opp": "yes" },
        eventSeparator: { "data-pt-sep": "yes" },
        eventMarker: { "data-pt-marker": "yes" },
        eventConnector: { "data-pt-conn": "yes" },
        eventContent: { "data-pt-content": "yes" },
      };
      ptOptions = { mergeProps: true };
      unstyled = signal(false);
      dt = { event: { minHeight: "8rem" } };
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-timeline") as HTMLElement;
    expect(host.getAttribute("data-pt-root")).toBe("yes");
    expect(host.getAttribute("data-pc-name")).toBe("timeline");
    expect(host.querySelector("[data-pt-event='yes']")).toBeTruthy();
    expect(host.querySelector("[data-pt-opp='yes']")).toBeTruthy();
    expect(host.querySelector("[data-pt-sep='yes']")).toBeTruthy();
    expect(host.querySelector("[data-pt-marker='yes']")).toBeTruthy();
    expect(host.querySelector("[data-pt-conn='yes']")).toBeTruthy();
    expect(host.querySelector("[data-pt-content='yes']")).toBeTruthy();
    expect(Array.from(host.attributes).some((a) => a.name.startsWith("pc"))).toBe(true);

    fixture.componentInstance.unstyled.set(true);
    fixture.detectChanges();
    expect(host.classList.contains("u-timeline")).toBe(false);
    expect(host.getAttribute("data-pt-root")).toBe("yes");
  });
});
