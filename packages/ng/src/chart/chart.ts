import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  InjectionToken,
  NgZone,
  OnDestroy,
  ViewEncapsulation,
  booleanAttribute,
  effect,
  inject,
  input,
  output,
  untracked,
  viewChild,
} from "@angular/core";
import { isPlatformServer } from "@angular/common";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { chartStyleModule } from "./chart-style";
import { loadChart } from "./load-chart";

const MISSING_PEER =
  '[@ultimate/ng] UChart requires the optional peer dependency "chart.js" (^4.5), which could not be loaded. Install it with: npm install chart.js';

/**
 * Loader for the optional `chart.js` peer. Defaults to a lazy
 * `import("chart.js/auto")`; override it to supply a custom Chart.js build or
 * (in tests) a fake.
 */
export const U_CHART_LOADER = new InjectionToken<() => Promise<{ default?: unknown }>>(
  "U_CHART_LOADER",
  { providedIn: "root", factory: () => loadChart }
);

/** Payload of `onDataSelect`. */
export interface UChartSelectEvent {
  originalEvent: Event;
  element: unknown;
  dataset: unknown;
}

function cloneOptions(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(cloneOptions);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      out[key] = cloneOptions((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

/** Minimal shape of the Chart.js instance this wrapper touches. */
interface ChartInstance {
  destroy(): void;
  update(): void;
  toBase64Image(): string;
  getElementsAtEventForMode(
    event: Event,
    mode: string,
    options: { intersect: boolean },
    useFinalPosition: boolean
  ): unknown[];
}

/**
 * Ultimate-owned adaptation of PrimeNG's `UIChart` (a Chart.js wrapper).
 * Differences from Prime, recorded in ADR-109: `chart.js` is imported lazily
 * (an optional peer) with an unmount race guard; the canvas has `role="img"`
 * plus `ariaLabel`/`ariaLabelledBy`; `type`/`data`/`options`/`plugins` all
 * reinitialize the chart; `options` is cloned and never mutated; no
 * `generateLegend` (absent from Chart.js 4).
 */
@Component({
  standalone: true,
  selector: "u-chart",
  imports: [UBind],
  template: `
    <canvas
      #canvas
      role="img"
      [uBind]="ptm('canvas')"
      [attr.width]="responsive() ? null : canvasSize(width())"
      [attr.height]="responsive() ? null : canvasSize(height())"
      [attr.aria-label]="ariaLabel() ?? null"
      [attr.aria-labelledby]="ariaLabelledBy() ?? null"
      (click)="onCanvasClick($event)"
    ></canvas>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "cx('root')",
    "[style.display]": "'block'",
    "[style.position]": "'relative'",
    "[style.width]": "width() || null",
    "[style.height]": "height() || null",
  },
  hostDirectives: [UBind],
})
export class UChart extends UBaseComponent implements OnDestroy {
  protected override readonly componentName = "chart";
  protected override readonly styleModule = chartStyleModule;
  private readonly bindDirective = inject(UBind, { self: true });
  private readonly zone = inject(NgZone);
  private readonly loader = inject(U_CHART_LOADER);

  /** Type of the chart (`line`, `bar`, `pie`, ...). */
  type = input<string>();
  /** Chart.js data. */
  data = input<unknown>();
  /** Chart.js options; cloned, never mutated. */
  options = input<unknown>();
  /** Chart.js plugins. */
  plugins = input<unknown[]>([]);
  /** Width of the host element, e.g. `30rem`. */
  width = input<string>();
  /** Height of the host element. */
  height = input<string>();
  /** Whether the chart resizes with its container. */
  responsive = input(true, { transform: booleanAttribute });
  /** Accessible name of the canvas. */
  ariaLabel = input<string>();
  /** Id of the element naming the canvas. */
  ariaLabelledBy = input<string>();
  /** Emits when a data element is clicked. */
  onDataSelect = output<UChartSelectEvent>();

  private readonly canvas = viewChild<ElementRef<HTMLCanvasElement>>("canvas");

  /** The Chart.js instance, once loaded. */
  chart: ChartInstance | null = null;
  private initToken = 0;
  private destroyed = false;

  constructor() {
    super();
    effect(() => {
      this.type();
      this.data();
      this.options();
      this.plugins();
      this.responsive();
      untracked(() => this.initChart());
    });
  }

  protected canvasSize(value: string | undefined): number | null {
    const parsed = value ? parseInt(value, 10) : NaN;
    return Number.isNaN(parsed) ? null : parsed;
  }

  private initChart(): void {
    if (isPlatformServer(this.platformId)) return;
    const token = ++this.initToken;
    this.loader().then(
      (module) => {
        if (this.destroyed || token !== this.initToken) return;
        this.destroyChart();
        const canvas = this.canvas()?.nativeElement;
        const Chart = module?.default as (new (...args: unknown[]) => ChartInstance) | undefined;
        if (!canvas || !Chart) return;
        const options = cloneOptions(this.options() ?? {}) as Record<string, unknown>;
        const responsive = this.responsive();
        options["responsive"] = responsive;
        if (
          responsive &&
          (this.width() || this.height()) &&
          options["maintainAspectRatio"] === undefined
        ) {
          options["maintainAspectRatio"] = false;
        }
        this.zone.runOutsideAngular(() => {
          this.chart = new Chart(canvas, {
            type: this.type(),
            data: this.data(),
            options,
            plugins: this.plugins(),
          });
        });
      },
      () => {
        if (this.destroyed || token !== this.initToken) return;
        console.error(MISSING_PEER);
      }
    );
  }

  private destroyChart(): void {
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }

  /** The canvas element. */
  getCanvas(): HTMLCanvasElement | undefined {
    return this.canvas()?.nativeElement;
  }

  /** The chart as a base64 image, or undefined before it loads. */
  getBase64Image(): string | undefined {
    return this.chart?.toBase64Image();
  }

  /** Re-renders the chart with its current data. */
  refresh(): void {
    this.chart?.update();
  }

  /** Destroys and recreates the chart. */
  reinit(): void {
    this.initChart();
  }

  protected onCanvasClick(event: Event): void {
    if (!this.chart) return;
    const element = this.chart.getElementsAtEventForMode(
      event,
      "nearest",
      { intersect: true },
      false
    );
    const dataset = this.chart.getElementsAtEventForMode(
      event,
      "dataset",
      { intersect: true },
      false
    );
    if (element.length > 0 || dataset.length > 0) {
      this.onDataSelect.emit({ originalEvent: event, element: element[0], dataset });
    }
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.destroyChart();
  }
}
