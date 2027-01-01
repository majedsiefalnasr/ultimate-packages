import { style } from "@ultimate/uix-styles/timeline";

/**
 * Ultimate-owned adaptation of PrimeNG's `TimelineStyle` (see
 * `.vendor-extracted/ng/timeline/style/timelinestyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract. `classes`
 * are authored locally.
 * Structural CSS comes from `@ultimate/uix-styles/timeline` (ADR-082).
 */

const classes = {
  root: (params?: Record<string, unknown>) => [
    "u-timeline u-component",
    `u-timeline-${(params?.["align"] as string) ?? "left"}`,
    `u-timeline-${(params?.["layout"] as string) ?? "vertical"}`,
  ],
  event: "u-timeline-event",
  eventOpposite: "u-timeline-event-opposite",
  eventSeparator: "u-timeline-event-separator",
  eventMarker: "u-timeline-event-marker",
  eventConnector: "u-timeline-event-connector",
  eventContent: "u-timeline-event-content",
};

/** `UBaseComponent`-shaped style module for `UTimeline`. */
export const timelineStyleModule = { css: style, classes };
