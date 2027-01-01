import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below:
 * - Angular: packages/ng/src/tooltip/tooltip.ts (`UTooltip` `@Directive`,
 *   `input()` signal API)
 * - React: packages/react/src/tooltip/tooltip.tsx (`UTooltipProps`)
 * - Vue: packages/vue/src/tooltip/tooltip.ts (`TooltipBindingValue` and
 *   `tooltipDirective`)
 *
 * Angular also inherits `pt`, `ptOptions`, `unstyled` and `dt` from
 * `UBaseComponent`; the drift check reads only inputs declared on the directive.
 *
 * Tooltip is a directive in Angular and Vue and a composition component in
 * React (ADR-034, ADR-086, ADR-118). No framework emits a custom event.
 */
export const TOOLTIP_METADATA: ComponentMetadata = {
  name: "Tooltip",
  category: "Overlay",
  description:
    "Shows advisory content next to a host/target element on hover or focus. An attribute directive in Angular and Vue; a target-based component in React.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/tooltip/tooltip.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/tooltip/tooltip.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/tooltip/tooltip.ts" },
  },
  api: {
    ng: {
      props: [
        {
          name: "uTooltip",
          type: "string | TemplateRef<unknown> | undefined",
          required: false,
          description: "Content of the tooltip.",
        },
        {
          name: "uTooltipPosition",
          type: '"top" | "bottom" | "left" | "right"',
          default: '"top"',
          required: false,
          description: "Preferred side. Another side is used when this one leaves the viewport.",
        },
        {
          name: "uTooltipEvent",
          type: '"hover" | "focus" | "both"',
          default: '"both"',
          required: false,
          description: "Which host events show the tooltip.",
        },
        { name: "uTooltipShowDelay", type: "number", default: "0", required: false },
        { name: "uTooltipHideDelay", type: "number", default: "0", required: false },
        {
          name: "uTooltipEscape",
          type: "boolean",
          default: "true",
          required: false,
          description: "When false, a string is rendered as raw HTML. Only use trusted content.",
        },
        {
          name: "uTooltipAutoHide",
          type: "boolean",
          default: "true",
          required: false,
          description: "When false, the tooltip stays open while the pointer is over it.",
        },
        { name: "uTooltipHideOnEscape", type: "boolean", default: "true", required: false },
        {
          name: "uTooltipAppendTo",
          type: '"body" | "target" | HTMLElement',
          default: '"body"',
          required: false,
          description: "Where the tooltip is rendered.",
        },
        { name: "uTooltipZIndex", type: '"auto" | number', default: '"auto"', required: false },
        { name: "uTooltipFitContent", type: "boolean", default: "true", required: false },
        {
          name: "uTooltipShowOnEllipsis",
          type: "boolean",
          default: "false",
          required: false,
          description: "Shows the tooltip only when the host content is truncated.",
        },
        {
          name: "uTooltipDisabled",
          type: "boolean",
          default: "false",
          required: false,
          description: "When present, it specifies that the tooltip should be disabled.",
        },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "target",
          type: "React.RefObject<HTMLElement> | HTMLElement | string | string[]",
          required: true,
        },
        { name: "content", type: "React.ReactNode | undefined", required: false },
        {
          name: "position",
          type: '"right" | "left" | "top" | "bottom"',
          default: '"right"',
          required: false,
          description: "Preferred side. Another side is used when this one leaves the viewport.",
        },
        {
          name: "event",
          type: '"hover" | "focus" | "both"',
          default: '"hover"',
          required: false,
          description: "Which host events trigger show/hide: hover-only, focus-only, or both.",
        },
        { name: "showDelay", type: "number", default: "0", required: false },
        { name: "hideDelay", type: "number", default: "0", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "closeOnEscape", type: "boolean", default: "false", required: false },
        { name: "autoZIndex", type: "boolean", default: "true", required: false },
        { name: "baseZIndex", type: "number | undefined", required: false },
        {
          name: "autoHide",
          type: "boolean",
          default: "true",
          required: false,
          description: "When false, the tooltip stays open while the pointer is over it.",
        },
        {
          name: "mouseTrack",
          type: "boolean",
          default: "false",
          required: false,
          description: "Moves the tooltip with the pointer.",
        },
        { name: "mouseTrackLeft", type: "number", default: "5", required: false },
        { name: "mouseTrackTop", type: "number", default: "5", required: false },
        {
          name: "appendTo",
          type: 'HTMLElement | "self" | (() => HTMLElement) | undefined',
          required: false,
          description: "Where the tooltip is rendered. Defaults to document.body.",
        },
        { name: "id", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        {
          name: "pt",
          type: "PassThrough | undefined",
          required: false,
          description: "Pass-through attributes for the root, arrow and text sections.",
        },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "string", required: true, description: "Content of the tooltip." },
        { name: "disabled", type: "boolean | undefined", required: false },
        {
          name: "escape",
          type: "boolean",
          default: "true",
          required: false,
          description:
            "Two-mode content-injection contract: true (default) uses the safe textContent path; false is an explicit opt-in raw-innerHTML path.",
        },
        { name: "class", type: "string | undefined", required: false },
        { name: "fitContent", type: "boolean", default: "true", required: false },
        { name: "id", type: "string | undefined", required: false },
        { name: "showDelay", type: "number", default: "0", required: false },
        { name: "hideDelay", type: "number", default: "0", required: false },
        { name: "autoHide", type: "boolean", default: "true", required: false },
        {
          name: "event",
          type: '"hover" | "focus" | "both"',
          default: '"both"',
          required: false,
          description: 'Which events show the tooltip. The .focus modifier means "focus".',
        },
        {
          name: "position",
          type: '"top" | "bottom" | "left" | "right"',
          default: '"right"',
          required: false,
          description: "Preferred side, also set by the .top, .bottom, .left and .right modifiers.",
        },
        {
          name: "pt",
          type: "PassThrough | undefined",
          required: false,
          description: "Pass-through attributes for the root, arrow and text sections.",
        },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        {
          name: "dt",
          type: "Record<string, unknown> | undefined",
          required: false,
          description: "Design tokens scoped to this tooltip.",
        },
      ],
      events: [],
    },
  },
  style: {
    componentName: "tooltip",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/tooltip/tooltip.ts",
      "packages/ng/src/tooltip/tooltip-style.ts",
    ],
  },
};
