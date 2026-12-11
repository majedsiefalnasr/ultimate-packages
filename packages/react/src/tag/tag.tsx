import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { tagStyleModule } from "./tag-style";

export interface UTagProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** `warning` is PrimeReact's name for the `warn` variant. */
  severity?: "success" | "secondary" | "info" | "warn" | "warning" | "danger" | "contrast";
  value?: string;
  icon?: React.ReactNode;
  rounded?: boolean;
  children?: React.ReactNode;
  /** Renders without Ultimate's classes and styles. */
  unstyled?: boolean;
  /** Pass-through attributes per section: `root`, `icon`, `label`. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Tag` component (real source:
 * `components/lib/tag/Tag.js`/`TagBase.js`). Confirmed against real
 * source: extends the bare `ComponentBase` tier (no CVA) — a status/
 * categorization display component (severity-colored label with an
 * optional icon), never a form control.
 *
 * `pt`/`ptOptions` follow the pass-through pattern of the other ported
 * components (`root`, `icon` and `label` sections).
 */
export const UTag = React.forwardRef<HTMLSpanElement, UTagProps>(function UTag(
  { severity, value, icon, rounded = false, children, className, unstyled, pt, ptOptions, ...rest },
  ref
) {
  const { cx } = useComponentBase({
    componentName: "tag",
    styleModule: tagStyleModule,
    unstyled,
  });

  const { ptm } = createPassThrough("tag", { props: { pt, ptOptions } });
  const mergeProps = useMergeProps();

  const resolvedSeverity = severity === "warning" ? "warn" : severity;

  return (
    <span
      ref={ref}
      {...mergeProps(
        {
          className: [cx("root", { severity: resolvedSeverity, rounded }), className]
            .filter(Boolean)
            .join(" "),
        },
        rest,
        ptm("root")
      )}
    >
      {icon && <span {...mergeProps({ className: cx("icon") }, ptm("icon"))}>{icon}</span>}
      <span {...mergeProps({ className: cx("label") }, ptm("label"))}>{children ?? value}</span>
    </span>
  );
});
