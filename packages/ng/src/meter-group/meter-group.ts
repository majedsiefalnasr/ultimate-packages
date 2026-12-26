import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  ViewEncapsulation,
  afterNextRender,
  computed,
  contentChild,
  inject,
  input,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { meterGroupStyleModule } from "./meter-group-style";

/** A single segment of a `UMeterGroup`. */
export interface UMeterItem {
  label?: string;
  color?: string;
  value: number;
  icon?: string;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `MeterGroup` component (see
 * `.vendor-extracted/ng/metergroup/metergroup.ts`). Extends `UBaseComponent`
 * (inheriting `dt`, `unstyled`, `pt` and `ptOptions`), places `role="meter"`
 * and the range ARIA attributes on the host element so consumer ARIA/native
 * attributes label the meter directly, and folds PrimeNG's label list into
 * this component.
 *
 * Supports `labelPosition` (`'start' | 'end'`), `labelOrientation`
 * (`'horizontal' | 'vertical'`, independent of bar `orientation`), and the
 * `#label`, `#meter`, `#icon`, `#start` and `#end` templates.
 */
@Component({
  standalone: true,
  selector: "u-meter-group",
  imports: [UBind, NgTemplateOutlet],
  template: `
    <ng-template #legendBlock>
      @if (labelTemplate(); as template) {
        <ng-container
          [ngTemplateOutlet]="template"
          [ngTemplateOutletContext]="{
            $implicit: value(),
            totalPercent: totalPercent(),
            percentages: percentages(),
          }"
        ></ng-container>
      } @else {
        <ol
          [uBind]="ptm('labelList')"
          [class]="cx('labelList', { labelOrientation: labelOrientation() })"
        >
          @for (item of value(); track $index) {
            <li [uBind]="ptm('label')" [class]="cx('label')">
              @if (iconTemplate(); as template) {
                <ng-container
                  [ngTemplateOutlet]="template"
                  [ngTemplateOutletContext]="{
                    $implicit: item,
                    icon: item.icon,
                    class: cx('labelIcon'),
                  }"
                ></ng-container>
              } @else if (item.icon) {
                <i
                  [uBind]="ptm('labelIcon')"
                  [class]="labelIconClass(item.icon)"
                  [style.color]="item.color"
                ></i>
              } @else {
                <span
                  [uBind]="ptm('labelMarker')"
                  [class]="cx('labelMarker')"
                  [style.backgroundColor]="item.color"
                ></span>
              }
              <span [uBind]="ptm('labelText')" [class]="cx('labelText')">
                {{ item.label }} ({{ percentValue(item.value) }})
              </span>
            </li>
          }
        </ol>
      }
    </ng-template>

    @if (labelPosition() === "start") {
      <ng-container [ngTemplateOutlet]="legendBlock"></ng-container>
    }

    @if (startTemplate(); as template) {
      <ng-container
        [ngTemplateOutlet]="template"
        [ngTemplateOutletContext]="contentContext()"
      ></ng-container>
    }

    <div [uBind]="ptm('meters')" [class]="cx('meters')">
      @for (item of value(); track $index) {
        @if (meterTemplate(); as template) {
          <ng-container
            [ngTemplateOutlet]="template"
            [ngTemplateOutletContext]="{
              $implicit: item,
              index: $index,
              orientation: orientation(),
              size: percentValue(item.value),
              totalPercent: totalPercent(),
              class: cx('meter'),
            }"
          ></ng-container>
        } @else if (item.value > 0) {
          <span
            [uBind]="ptm('meter')"
            [class]="cx('meter')"
            [style.width]="orientation() === 'horizontal' ? percentValue(item.value) : null"
            [style.height]="orientation() === 'vertical' ? percentValue(item.value) : null"
            [style.background]="item.color"
          ></span>
        }
      }
    </div>

    @if (endTemplate(); as template) {
      <ng-container
        [ngTemplateOutlet]="template"
        [ngTemplateOutletContext]="contentContext()"
      ></ng-container>
    }

    @if (labelPosition() === "end") {
      <ng-container [ngTemplateOutlet]="legendBlock"></ng-container>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UMeterGroup }],
  host: {
    "[class]": "cx('root', { orientation: orientation() })",
    role: "meter",
    "[attr.aria-valuemin]": "min()",
    "[attr.aria-valuemax]": "max()",
    "[attr.aria-valuenow]": "totalPercent()",
  },
  hostDirectives: [UBind],
})
export class UMeterGroup extends UBaseComponent implements AfterViewChecked {
  protected override readonly componentName = "metergroup";
  protected override readonly styleModule = meterGroupStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });

  /** Current value of the metergroup. */
  value = input<UMeterItem[]>([]);
  /** Minimum boundary value. */
  min = input(0);
  /** Maximum boundary value. */
  max = input(100);
  /** Specifies the layout of the component. */
  orientation = input<"horizontal" | "vertical">("horizontal");
  /** Specifies the position of the legend relative to the bar. */
  labelPosition = input<"start" | "end">("end");
  /** Specifies the layout of the legend independently from bar orientation. */
  labelOrientation = input<"horizontal" | "vertical">("horizontal");

  protected readonly labelTemplate = contentChild<TemplateRef<unknown>>("label", {
    descendants: false,
  });
  protected readonly meterTemplate = contentChild<TemplateRef<unknown>>("meter", {
    descendants: false,
  });
  protected readonly iconTemplate = contentChild<TemplateRef<unknown>>("icon", {
    descendants: false,
  });
  protected readonly startTemplate = contentChild<TemplateRef<unknown>>("start", {
    descendants: false,
  });
  protected readonly endTemplate = contentChild<TemplateRef<unknown>>("end", {
    descendants: false,
  });

  constructor() {
    super();
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // As PrimeNG: a vertical meter in an auto-height parent keeps the height of its first render.
    afterNextRender(() => {
      if (this.orientation() === "vertical") {
        host.style.height = `${host.offsetHeight}px`;
      }
    });
  }

  protected percent(meter = 0): number {
    const min = this.min();
    const max = this.max();
    if (max === min) return 100;
    const percentOfItem = ((meter - min) / (max - min)) * 100;
    return Math.round(Math.max(0, Math.min(100, percentOfItem)));
  }

  protected percentValue(meter: number): string {
    return `${this.percent(meter)}%`;
  }

  protected labelIconClass(icon?: string): string | undefined {
    return [this.cx("labelIcon"), icon].filter(Boolean).join(" ") || undefined;
  }

  /** Running raw sums of the item values, as PrimeNG's `percentages` returns them. */
  protected readonly percentages = computed(() => {
    let running = 0;
    return this.value().map((item) => (running += item.value || 0));
  });

  protected readonly cumulativePercentages = computed(() =>
    this.percentages().map((sum) => this.percent(sum))
  );

  protected readonly totalPercent = computed(() =>
    this.percent(this.value().reduce((total, item) => total + (item.value || 0), 0))
  );

  protected readonly contentContext = computed(() => ({
    $implicit: this.value(),
    value: this.value(),
    totalPercent: this.totalPercent(),
    percentages: this.percentages(),
    cumulativePercentages: this.cumulativePercentages(),
  }));

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
