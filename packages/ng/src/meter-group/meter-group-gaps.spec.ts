import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { describe, expect, it, vi } from "vitest";
import { UMeterGroup, type UMeterItem } from "./meter-group";

describe("UMeterGroup gap rows (#263)", () => {
  it("places role=meter and range ARIA directly on the host element (row 15)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group
        id="disk-meter"
        aria-label="Disk usage"
        style="max-width: 20rem"
        [value]="value"
        [min]="0"
        [max]="100"
      ></u-meter-group>`,
    })
    class HostComponent {
      value: UMeterItem[] = [{ label: "Used", value: 40, color: "red" }];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-meter-group") as HTMLElement;
    expect(host.getAttribute("role")).toBe("meter");
    expect(host.getAttribute("aria-label")).toBe("Disk usage");
    expect(host.getAttribute("aria-valuemin")).toBe("0");
    expect(host.getAttribute("aria-valuemax")).toBe("100");
    expect(host.getAttribute("aria-valuenow")).toBe("40");
    expect(host.id).toBe("disk-meter");
    expect(host.style.maxWidth).toBe("20rem");
  });

  it("renders legend before the bar when labelPosition is start (row 6)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group [value]="value" labelPosition="start"></u-meter-group>`,
    })
    class HostComponent {
      value: UMeterItem[] = [{ label: "A", value: 25, color: "red" }];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-meter-group") as HTMLElement;
    expect(host.children[0].classList.contains("u-meter-group-label-list")).toBe(true);
    expect(host.children[1].classList.contains("u-meter-group-meters")).toBe(true);
  });

  it("controls labelOrientation independently from bar orientation (row 7)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group
        [value]="value"
        orientation="vertical"
        labelOrientation="horizontal"
      ></u-meter-group>`,
    })
    class HostComponent {
      value: UMeterItem[] = [{ label: "A", value: 25, color: "red" }];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-meter-group") as HTMLElement;
    const list = fixture.nativeElement.querySelector(".u-meter-group-label-list") as HTMLElement;
    expect(host.classList.contains("u-meter-group-vertical")).toBe(true);
    expect(list.classList.contains("u-meter-group-label-list-vertical")).toBe(false);

    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group
        [value]="value"
        orientation="horizontal"
        labelOrientation="vertical"
      ></u-meter-group>`,
    })
    class HostVerticalLabels {
      value: UMeterItem[] = [{ label: "A", value: 25, color: "red" }];
    }
    const fixture2 = TestBed.createComponent(HostVerticalLabels);
    fixture2.detectChanges();
    const host2 = fixture2.nativeElement.querySelector("u-meter-group") as HTMLElement;
    const list2 = fixture2.nativeElement.querySelector(".u-meter-group-label-list") as HTMLElement;
    expect(host2.classList.contains("u-meter-group-vertical")).toBe(false);
    expect(list2.classList.contains("u-meter-group-label-list-vertical")).toBe(true);
  });

  it("replaces default legend with #label template (row 9)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `
        <u-meter-group [value]="value" labelPosition="start">
          <ng-template #label let-items let-totalPercent="totalPercent">
            <div class="custom-legend">{{ items.length }} items / {{ totalPercent }}%</div>
          </ng-template>
        </u-meter-group>
      `,
    })
    class HostComponent {
      value: UMeterItem[] = [
        { label: "A", value: 30 },
        { label: "B", value: 20 },
      ];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".u-meter-group-label-list")).toBeNull();
    expect(fixture.nativeElement.querySelector(".custom-legend")?.textContent?.trim()).toBe(
      "2 items / 50%"
    );
  });

  it("supports #meter, #icon, #start and #end templates (rows 10, 12, 13, 14)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `
        <u-meter-group [value]="value">
          <ng-template
            #start
            let-totalPercent="totalPercent"
            let-cumulative="cumulativePercentages"
          >
            <div class="custom-start">Start {{ totalPercent }}% ({{ cumulative.join(",") }})</div>
          </ng-template>
          <ng-template #meter let-item let-size="size">
            <span class="custom-meter" [attr.data-size]="size">{{ item.label }}</span>
          </ng-template>
          <ng-template #icon let-item>
            <b class="custom-icon">{{ item.label }}!</b>
          </ng-template>
          <ng-template #end let-totalPercent="totalPercent">
            <div class="custom-end">End {{ totalPercent }}%</div>
          </ng-template>
        </u-meter-group>
      `,
    })
    class HostComponent {
      value: UMeterItem[] = [
        { label: "A", value: 20, icon: "pi pi-star" },
        { label: "B", value: 30 },
      ];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".custom-start")?.textContent?.trim()).toBe(
      "Start 50% (20,50)"
    );
    expect(fixture.nativeElement.querySelectorAll(".custom-meter").length).toBe(2);
    expect(fixture.nativeElement.querySelector(".custom-meter")?.getAttribute("data-size")).toBe(
      "20%"
    );
    expect(fixture.nativeElement.querySelectorAll(".custom-icon").length).toBe(2);
    expect(fixture.nativeElement.querySelector(".custom-end")?.textContent?.trim()).toBe("End 50%");
  });

  it("supports pt, ptOptions, unstyled and dt (rows 17, 18, 19, 22)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group
        [value]="value"
        [unstyled]="true"
        [dt]="{ gap: '2rem' }"
        [pt]="{
          root: { 'data-pt-root': 'yes' },
          meters: { class: 'pt-meters' },
          labelIcon: { 'data-pt-icon': 'yes' },
        }"
        [ptOptions]="{ mergeSections: true, mergeProps: true }"
      ></u-meter-group>`,
    })
    class HostComponent {
      value: UMeterItem[] = [{ label: "A", value: 25, icon: "pi pi-check" }];
    }
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector("u-meter-group") as HTMLElement;
    expect(host.classList.contains("u-meter-group")).toBe(false);
    expect(host.getAttribute("data-pt-root")).toBe("yes");
    expect(host.getAttributeNames().some((name) => name.startsWith("pc"))).toBe(true);
    const meters = host.querySelector(".pt-meters");
    expect(meters).not.toBeNull();
    const icon = host.querySelector("[data-pt-icon='yes']") as HTMLElement;
    expect(icon.className).toBe("pi pi-check");
    expect(icon.className).not.toContain("undefined");
  });

  it("passes cumulative raw sums as percentages, matching PrimeNG (rows 9, 13, 14)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group [value]="value" [max]="200">
        <ng-template #start let-percentages="percentages">
          <span class="start-percentages">{{ percentages.join(",") }}</span>
        </ng-template>
      </u-meter-group>`,
    })
    class Host {
      value: UMeterItem[] = [{ value: 30 }, { value: 50 }, { value: 40 }];
    }
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector(".start-percentages").textContent).toBe("30,80,120");
  });

  it("invokes the #meter template for every item, including zero values (row 10)", () => {
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group [value]="value">
        <ng-template #meter><span class="custom-meter"></span></ng-template>
      </u-meter-group>`,
    })
    class Host {
      value: UMeterItem[] = [{ value: 30 }, { value: 0 }];
    }
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll(".custom-meter").length).toBe(2);
  });

  it.each([
    ["vertical", "144px"],
    ["horizontal", ""],
  ] as const)("fixes the host height after render when %s (row 5)", async (direction, height) => {
    const spy = vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(144);
    @Component({
      standalone: true,
      imports: [UMeterGroup],
      template: `<u-meter-group [orientation]="direction"></u-meter-group>`,
    })
    class Host {
      direction = direction;
    }
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();
    const host = fixture.nativeElement.querySelector("u-meter-group") as HTMLElement;
    expect(host.style.height).toBe(height);
    spy.mockRestore();
  });
});
