import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { cn, resolveFieldData } from "@ultimate/uix-utils";
import { timelineStyleModule } from "./timeline-style";

/** A static React node, or a renderer receiving the event and its index. */
export type UTimelineSlot<T = unknown> =
  React.ReactNode | ((item: T, index: number) => React.ReactNode);

export interface UTimelineHandle {
  getElement: () => HTMLDivElement | null;
}

export interface UTimelineProps<T = unknown> extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "content"
> {
  value: T[];
  align?: "left" | "right" | "top" | "bottom" | "alternate";
  layout?: "vertical" | "horizontal";
  dataKey?: string;
  content?: UTimelineSlot<T>;
  opposite?: UTimelineSlot<T>;
  marker?: UTimelineSlot<T>;
  className?: string;
  /** Drops the component classes and styles. */
  unstyled?: boolean;
  /** Attributes for the timeline's elements by section: root, event, opposite, separator, marker, connector, content. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

function renderSlot<T>(
  slot: UTimelineSlot<T> | undefined,
  item: T,
  index: number
): React.ReactNode {
  return typeof slot === "function" ? slot(item, index) : slot;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Timeline` component (real
 * source: `components/lib/timeline/Timeline.js`/`TimelineBase.js`).
 * Confirmed against real source: extends the bare `ComponentBase` tier (no
 * CVA) — a display component visualizing a series of chained events, never
 * a form control.
 *
 * Supports `value`, `align`, `layout`, `dataKey` (resolved with
 * `resolveFieldData`), static-node-or-render-function `content`/`opposite`/
 * `marker` slots (renderers receive `(item, index)`), an imperative ref
 * exposing `getElement()`, root attribute forwarding, and `pt`/`ptOptions`/
 * `unstyled`.
 */
function UTimelineInner<T = unknown>(
  props: UTimelineProps<T>,
  ref: React.ForwardedRef<UTimelineHandle>
): React.ReactElement {
  const {
    value,
    align = "left",
    layout = "vertical",
    dataKey,
    content,
    opposite,
    marker,
    className,
    unstyled,
    pt,
    ptOptions,
    ...rest
  } = props;
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const { cx } = useComponentBase({
    componentName: "timeline",
    styleModule: timelineStyleModule,
    unstyled,
  });
  const { ptm } = createPassThrough("timeline", { props: { ...props, pt, ptOptions } });
  const mergeProps = useMergeProps();

  React.useImperativeHandle(ref, () => ({
    getElement: () => rootRef.current,
  }));

  const dataP = cn({
    [layout]: layout,
    [align]: align,
  });

  const getKey = (item: T, index: number): React.Key => {
    return dataKey ? (resolveFieldData(item, dataKey) as React.Key) : index;
  };

  const getPTOptions = (key: string, index: number) =>
    ptm(key, {
      context: {
        index,
        count: value.length,
      },
    });

  return (
    <div
      ref={rootRef}
      {...mergeProps(
        {
          className: [cx("root", { layout, align }), className].filter(Boolean).join(" "),
          "data-p": dataP,
        },
        rest,
        ptm("root")
      )}
    >
      {value.map((event, index) => {
        return (
          <div
            key={getKey(event, index)}
            {...mergeProps(
              { className: cx("event"), "data-p": dataP },
              getPTOptions("event", index)
            )}
          >
            <div
              {...mergeProps(
                { className: cx("eventOpposite"), "data-p": dataP },
                getPTOptions("opposite", index)
              )}
            >
              {renderSlot(opposite, event, index)}
            </div>
            <div
              {...mergeProps(
                { className: cx("eventSeparator"), "data-p": dataP },
                getPTOptions("separator", index)
              )}
            >
              {renderSlot(marker, event, index) || (
                <div
                  {...mergeProps(
                    { className: cx("eventMarker"), "data-p": dataP },
                    getPTOptions("marker", index)
                  )}
                />
              )}
              {index !== value.length - 1 && (
                <div
                  {...mergeProps(
                    { className: cx("eventConnector"), "data-p": dataP },
                    getPTOptions("connector", index)
                  )}
                />
              )}
            </div>
            <div
              {...mergeProps(
                { className: cx("eventContent"), "data-p": dataP },
                getPTOptions("content", index)
              )}
            >
              {renderSlot(content, event, index)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const UTimeline = React.forwardRef(UTimelineInner) as <T = unknown>(
  props: UTimelineProps<T> & { ref?: React.Ref<UTimelineHandle> }
) => React.ReactElement | null;
