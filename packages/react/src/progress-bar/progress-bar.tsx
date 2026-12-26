import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { progressBarStyleModule } from "./progress-bar-style";

export interface UProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number | null;
  showValue?: boolean;
  unit?: string;
  mode?: "determinate" | "indeterminate";
  /** Custom label content; replaces `value` + `unit`. */
  displayValueTemplate?: (value: number) => React.ReactNode;
  /** Background color of the filled part. */
  color?: string;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the elements by section: root, value, label, container. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `ProgressBar` component (real
 * source: `components/lib/progressbar/ProgressBar.js`): a process-status
 * indicator with `determinate` (numeric `value` + label) and `indeterminate`
 * (animated) modes. As in Prime, the label is hidden without a value, and the
 * fill keeps a 2% minimum width that is transparent for a falsy value.
 * Remaining props (`id`, `style`, `aria-*`, `data-*`, events) go to the root.
 */
export const UProgressBar = React.forwardRef<HTMLDivElement, UProgressBarProps>(
  function UProgressBar(props, ref) {
    const {
      value,
      showValue = true,
      unit = "%",
      mode = "determinate",
      displayValueTemplate,
      color,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "progressbar",
      styleModule: progressBarStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("progressbar", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();

    const label =
      showValue && value != null
        ? displayValueTemplate
          ? displayValueTemplate(value)
          : `${value}${unit}`
        : null;

    return (
      <div
        ref={ref}
        {...mergeProps(
          {
            className: [cx("root", { mode }), className].filter(Boolean).join(" "),
            role: "progressbar",
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": value ?? undefined,
          },
          rest,
          ptm("root")
        )}
      >
        {mode === "determinate" ? (
          <div
            {...mergeProps(
              {
                className: cx("value"),
                style: {
                  width: `${Math.max(value ?? 0, 2)}%`,
                  backgroundColor: value ? color : "transparent",
                },
              },
              ptm("value")
            )}
          >
            {label != null && (
              <div {...mergeProps({ className: cx("label") }, ptm("label"))}>{label}</div>
            )}
          </div>
        ) : (
          <div {...mergeProps({ className: cx("container") }, ptm("container"))}>
            <div
              {...mergeProps(
                { className: cx("value"), style: { backgroundColor: color } },
                ptm("value")
              )}
            />
          </div>
        )}
      </div>
    );
  }
);
