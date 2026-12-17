import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/panel/panel.ts
 * - React: packages/react/src/panel/panel.tsx
 * - Vue: packages/vue/src/panel/BasePanel.ts, packages/vue/src/panel/Panel.vue
 *
 * All three frameworks declare `header`, `toggleable`, `collapsed` and `showHeader` (default true); React also
 * declares `footer` and `className`. Angular emits `collapsedChange`, `onBeforeToggle` and `onAfterToggle`;
 * React calls the single `onToggle` callback prop; Vue emits `update:collapsed`, `before-toggle` and
 * `after-toggle`.
 * Accessibility: the toggle sets `aria-controls` and `aria-expanded` (and `aria-label` in Angular); the content
 * sets `role="region"` and `aria-labelledby`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const PANEL_METADATA: ComponentMetadata = {
  name: "Panel",
  category: "Container",
  description: "A titled content container that can optionally be collapsed.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/panel/panel.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/panel/panel.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/panel/BasePanel.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "header", type: "string | undefined", required: false },
        { name: "toggleable", type: "boolean", default: "false", required: false },
        { name: "collapsed", type: "boolean", default: "false", required: false },
        { name: "showHeader", type: "boolean", default: "true", required: false },
      ],
      events: [
        {
          semanticId: "collapsedChange",
          frameworkName: "collapsedChange",
          mechanism: "output",
          payloadDescription: "The new collapsed state.",
        },
        {
          semanticId: "beforeToggle",
          frameworkName: "onBeforeToggle",
          mechanism: "output",
          payloadDescription: "{ originalEvent, collapsed } before the change.",
        },
        {
          semanticId: "afterToggle",
          frameworkName: "onAfterToggle",
          mechanism: "output",
          payloadDescription: "{ originalEvent, collapsed } after the change.",
        },
      ],
    },
    react: {
      props: [
        { name: "header", type: "React.ReactNode", required: false },
        { name: "toggleable", type: "boolean | undefined", default: "false", required: false },
        { name: "collapsed", type: "boolean | undefined", required: false },
        { name: "showHeader", type: "boolean | undefined", default: "true", required: false },
        { name: "footer", type: "React.ReactNode", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "toggle",
          frameworkName: "onToggle",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } with the new collapsed state.",
        },
      ],
    },
    vue: {
      props: [
        { name: "header", type: "String", default: "null", required: false },
        { name: "toggleable", type: "Boolean", default: "false", required: false },
        { name: "collapsed", type: "Boolean", default: "false", required: false },
        { name: "showHeader", type: "Boolean", default: "true", required: false },
      ],
      events: [
        {
          semanticId: "collapsedChange",
          frameworkName: "update:collapsed",
          mechanism: "emit",
          payloadDescription: "The new collapsed state.",
        },
        {
          semanticId: "beforeToggle",
          frameworkName: "before-toggle",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, collapsed } before the change.",
        },
        {
          semanticId: "afterToggle",
          frameworkName: "after-toggle",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, collapsed } after the change.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["region"],
    verifiedAriaAttributes: ["aria-controls", "aria-expanded", "aria-labelledby", "aria-label"],
  },
  style: { componentName: "panel" },
};
