import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { chartStyleModule } from "./chart-style";
import { loadChart } from "./load-chart";

export interface UChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Chart.js chart type, for example `"bar"`, `"line"` or `"pie"`. */
  type?: string;
  /** Chart.js data. A new reference reinitializes the chart. */
  data?: unknown;
  /** Chart.js options. Cloned before use, never mutated. A new reference reinitializes the chart. */
  options?: unknown;
  /** Chart.js inline plugins. A new reference reinitializes the chart. */
  plugins?: unknown[];
  /** Applied to the canvas and to the root, as PrimeReact does. */
  width?: string | number;
  height?: string | number;
  /** Accessible name of the canvas. Falls back to `options.plugins.title.text`. */
  ariaLabel?: string;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the chart's elements by section: root, canvas. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/** The imperative handle on a `UChart` ref (PrimeReact's, without `generateLegend`). */
export interface UChartHandle {
  props: UChartProps;
  getCanvas(): HTMLCanvasElement | null;
  getChart(): unknown;
  getBase64Image(): string | undefined;
  getElement(): HTMLDivElement | null;
  refresh(): void;
}

interface ChartInstance {
  destroy(): void;
  update(): void;
  toBase64Image(): string;
}

/** Copies plain objects and arrays so Chart.js cannot mutate the caller's options; functions and class instances are kept. */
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

const MISSING_PEER =
  '[@ultimate/react] UChart requires the optional peer dependency "chart.js" (^4.5), which could not be loaded. Install it with: npm install chart.js';

/**
 * Ultimate-owned adaptation of PrimeReact's `Chart` (a Chart.js wrapper; real
 * source: `components/lib/chart/Chart.js`). Differences from Prime, approved in
 * ADR-109: `type`/`data`/`options`/`plugins` reinitialize only when one changes
 * (Prime re-creates the chart on every render); `options` is cloned; a late
 * import after unmount or after a newer init is ignored; a missing `chart.js`
 * peer reports one clear error; no `generateLegend` (absent from Chart.js 4).
 */
export const UChart = React.forwardRef<UChartHandle, UChartProps>(function UChart(props, ref) {
  const {
    type,
    data,
    options,
    plugins,
    width,
    height,
    ariaLabel,
    className,
    style,
    unstyled,
    pt,
    ptOptions,
    ...rest
  } = props;
  const { cx } = useComponentBase({
    componentName: "chart",
    styleModule: chartStyleModule,
    unstyled,
  });
  const { ptm } = createPassThrough("chart", { props: { ...props, pt, ptOptions } });
  const mergeProps = useMergeProps();

  const elementRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const chartRef = React.useRef<ChartInstance | null>(null);

  const destroyChart = React.useCallback(() => {
    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    let cancelled = false;
    loadChart().then(
      (module) => {
        // Cleanup ran: unmounted, or type/data/options/plugins changed while loading.
        if (cancelled || !canvasRef.current || !module || !module.default) return;
        destroyChart();
        const ChartCtor = module.default as new (
          canvas: HTMLCanvasElement,
          config: unknown
        ) => ChartInstance;
        chartRef.current = new ChartCtor(canvasRef.current, {
          type,
          data,
          options: cloneOptions(options),
          plugins,
        });
      },
      () => {
        if (!cancelled) console.error(MISSING_PEER);
      }
    );
    return () => {
      cancelled = true;
      destroyChart();
    };
  }, [type, data, options, plugins, destroyChart]);

  React.useImperativeHandle(ref, () => ({
    props,
    getCanvas: () => canvasRef.current,
    getChart: () => chartRef.current,
    getBase64Image: () => (chartRef.current ? chartRef.current.toBase64Image() : undefined),
    getElement: () => elementRef.current,
    refresh: () => {
      if (chartRef.current) chartRef.current.update();
    },
  }));

  const title = (options as { plugins?: { title?: { text?: string } } } | undefined)?.plugins?.title
    ?.text;

  return (
    <div
      ref={elementRef}
      {...mergeProps(
        {
          className: [cx("root"), className].filter(Boolean).join(" "),
          style: { position: "relative", width, height, ...style },
        },
        rest,
        ptm("root")
      )}
    >
      <canvas
        ref={canvasRef}
        {...mergeProps(
          { width, height, role: "img", "aria-label": ariaLabel ?? title },
          ptm("canvas")
        )}
      />
    </div>
  );
});
