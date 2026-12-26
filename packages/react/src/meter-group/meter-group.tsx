import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { meterGroupStyleModule } from "./meter-group-style";

/** Context passed to global `meter` and per-item `meterTemplate` render props. */
export interface UMeterItemTemplateOptions extends UMeterItem {
  percentage: number;
  item: UMeterItem;
  index: number;
  className: string | undefined;
  orientation: "horizontal" | "vertical";
  size: string;
  totalPercent: number;
}

/** Context passed to `start` and `end` render props. */
export interface UMeterGroupContentOptions {
  values: UMeterItem[];
  totalPercent: number;
  totalValue: number;
  percentages: number[];
  cumulativePercentages: number[];
}

/** Context passed to the `labelList` render prop. */
export interface UMeterGroupLabelListOptions {
  values: UMeterItem[];
  totalPercent: number;
  labelOrientation: "horizontal" | "vertical";
  labelPosition: "start" | "end";
}

/** A single segment of a `UMeterGroup`. */
export interface UMeterItem {
  label?: string;
  color?: string;
  value: number;
  icon?: string;
  /** Per-item override for the rendered meter segment (takes precedence over `meter`). */
  meterTemplate?: (
    options: UMeterItemTemplateOptions,
    attributes: Record<string, unknown>
  ) => React.ReactNode;
}

export interface UMeterGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  value?: UMeterItem[];
  min?: number;
  max?: number;
  orientation?: "horizontal" | "vertical";
  /** Position of the legend relative to the bar. */
  labelPosition?: "start" | "end";
  /** Orientation of the legend independently from bar orientation. */
  labelOrientation?: "horizontal" | "vertical";
  /** Replaces the default legend list. */
  labelList?: React.ReactNode | ((options: UMeterGroupLabelListOptions) => React.ReactNode);
  /** Global render prop for each meter segment. */
  meter?: (
    options: UMeterItemTemplateOptions,
    attributes: Record<string, unknown>
  ) => React.ReactNode;
  /** Content rendered before the meter bar. */
  start?: React.ReactNode | ((options: UMeterGroupContentOptions) => React.ReactNode);
  /** Content rendered after the meter bar. */
  end?: React.ReactNode | ((options: UMeterGroupContentOptions) => React.ReactNode);
  className?: string;
  /** Drops the component classes and styles. */
  unstyled?: boolean;
  /** Attributes for the component's elements by section name. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `MeterGroup` component (real
 * source: `components/lib/metergroup/MeterGroup.js`). Registers under the
 * Aura key `"metergroup"` (ADR-067), exposes `aria-valuenow` as the raw sum
 * of item values (matching pinned PrimeReact), renders every item in `value`
 * including zero/negative values, and supports `labelPosition`,
 * `labelOrientation`, `labelList`, `meter`, per-item `meterTemplate`,
 * `start`, `end`, `unstyled`, `pt`, `ptOptions` and root native attributes.
 */
export const UMeterGroup = React.forwardRef<HTMLDivElement, UMeterGroupProps>(
  function UMeterGroup(props, ref) {
    const {
      value = [],
      min = 0,
      max = 100,
      orientation = "horizontal",
      labelPosition = "end",
      labelOrientation = "horizontal",
      labelList,
      meter,
      start,
      end,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;

    const { cx } = useComponentBase({
      componentName: "metergroup",
      styleModule: meterGroupStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("metergroup", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();

    const percent = (itemValue = 0): number => {
      if (max === min) return 100;
      const percentOfItem = ((itemValue - min) / (max - min)) * 100;
      return Math.round(Math.max(0, Math.min(100, percentOfItem)));
    };
    const percentValue = (itemValue: number): string => `${percent(itemValue)}%`;
    const totalValue = value.reduce((total, item) => total + (item.value || 0), 0);
    const totalPercent = percent(totalValue);
    let running = 0;
    const sums = value.map((item) => (running += item.value));
    const percentages = value.map((item, index) => Math.round((item.value / sums[index]!) * 100));
    const cumulativePercentages = sums.map(percent);

    const contentOptions: UMeterGroupContentOptions = {
      values: value,
      totalPercent: totalValue,
      totalValue,
      percentages,
      cumulativePercentages,
    };

    const labelListOptions: UMeterGroupLabelListOptions = {
      values: value,
      totalPercent: totalValue,
      labelOrientation,
      labelPosition,
    };

    const legendNode = labelList ? (
      typeof labelList === "function" ? (
        labelList(labelListOptions)
      ) : (
        labelList
      )
    ) : (
      <ol {...mergeProps({ className: cx("labelList", { labelOrientation }) }, ptm("labellist"))}>
        {value.map((item, index) => {
          const iconClass = [cx("labelIcon"), item.icon].filter(Boolean).join(" ") || undefined;
          return (
            <li key={index} {...mergeProps({ className: cx("label") }, ptm("labellistitem"))}>
              {item.icon ? (
                <i
                  {...mergeProps(
                    { className: iconClass, style: { color: item.color } },
                    ptm("labelicon")
                  )}
                />
              ) : (
                <span
                  {...mergeProps(
                    { className: cx("labelMarker"), style: { backgroundColor: item.color } },
                    ptm("labellisttype")
                  )}
                />
              )}
              <span {...mergeProps({ className: cx("labelText") }, ptm("label"))}>
                {item.label} ({percentValue(item.value)})
              </span>
            </li>
          );
        })}
      </ol>
    );

    const startNode =
      start !== undefined ? (typeof start === "function" ? start(contentOptions) : start) : null;
    const endNode =
      end !== undefined ? (typeof end === "function" ? end(contentOptions) : end) : null;

    return (
      <div
        ref={ref}
        {...mergeProps(
          {
            className: [cx("root", { orientation }), className].filter(Boolean).join(" "),
            role: "meter",
            "aria-valuemin": min,
            "aria-valuemax": max,
            "aria-valuenow": totalValue,
          },
          rest,
          ptm("root")
        )}
      >
        {labelPosition === "start" && legendNode}
        {startNode}
        <div {...mergeProps({ className: cx("meters") }, ptm("metercontainer"))}>
          {value.map((item, index) => {
            const size = percentValue(item.value);
            const template = item.meterTemplate ?? meter;
            if (template) {
              return (
                <React.Fragment key={index}>
                  {template(
                    {
                      ...item,
                      percentage: percent(item.value),
                      item,
                      index,
                      className: cx("meter"),
                      orientation,
                      size,
                      totalPercent,
                    },
                    mergeProps({ className: cx("meter") }, ptm("meter"))
                  )}
                </React.Fragment>
              );
            }
            return (
              <span
                key={index}
                {...mergeProps(
                  {
                    className: cx("meter"),
                    style: {
                      width: orientation === "horizontal" ? size : undefined,
                      height: orientation === "vertical" ? size : undefined,
                      background: item.color,
                    },
                  },
                  ptm("meter")
                )}
              />
            );
          })}
        </div>
        {endNode}
        {labelPosition === "end" && legendNode}
      </div>
    );
  }
);
