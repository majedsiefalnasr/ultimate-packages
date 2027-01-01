import { style } from "@ultimate/uix-styles/timeline";

/**
 * Ultimate-owned adaptation of PrimeReact's `Timeline` style, aligned to the
 * shared `@primeuix/styles@2.0.3` structural CSS and `dt('timeline.*')` Aura
 * tokens used by Angular and Vue so `useComponentBase` resolves real theme
 * variables across all three frameworks. Structural CSS comes from
 * `@ultimate/uix-styles/timeline` (ADR-082).
 */

const classes = {
  root: (params?: Record<string, unknown>) =>
    [
      "u-timeline u-component",
      `u-timeline-${(params?.["align"] as string) ?? "left"}`,
      `u-timeline-${(params?.["layout"] as string) ?? "vertical"}`,
    ].join(" "),
  event: "u-timeline-event",
  eventOpposite: "u-timeline-event-opposite",
  eventSeparator: "u-timeline-event-separator",
  eventMarker: "u-timeline-event-marker",
  eventConnector: "u-timeline-event-connector",
  eventContent: "u-timeline-event-content",
};

/** `useComponentBase`-shaped style module for `UTimeline`. */
export const timelineStyleModule = { css: style, classes };
