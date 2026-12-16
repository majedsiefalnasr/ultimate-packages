import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/fieldset/fieldset.ts
 * - React: packages/react/src/fieldset/fieldset.tsx
 * - Vue: packages/vue/src/fieldset/BaseFieldset.ts, packages/vue/src/fieldset/Fieldset.vue
 *
 * All three frameworks declare `legend`, `toggleable` and `collapsed`; React also declares `children` and
 * `className`. Angular reports changes through the `collapsedChange` output, React through the `onToggle`
 * callback prop, and Vue emits `update:collapsed` and `toggle` (`Fieldset.vue`).
 * Accessibility: the content container sets `role="region"` and `aria-labelledby`; the toggle button sets
 * `aria-controls` and `aria-expanded` only when `toggleable` is true. All three sources do this.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const FIELDSET_METADATA: ComponentMetadata = {
  name: "Fieldset",
  category: "Container",
  description: "A grouping container with a legend that can optionally be collapsed.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/fieldset/fieldset.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/fieldset/fieldset.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/fieldset/BaseFieldset.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "legend", type: "string | undefined", required: false },
        { name: "toggleable", type: "boolean", default: "false", required: false },
        { name: "collapsed", type: "boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "collapsedChange",
          frameworkName: "collapsedChange",
          mechanism: "output",
          payloadDescription: "The new collapsed state as a boolean.",
        },
      ],
    },
    react: {
      props: [
        { name: "legend", type: "React.ReactNode", required: false },
        { name: "toggleable", type: "boolean | undefined", default: "false", required: false },
        { name: "collapsed", type: "boolean | undefined", default: "false", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "toggle",
          frameworkName: "onToggle",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } where value is the new collapsed state.",
        },
      ],
    },
    vue: {
      props: [
        { name: "legend", type: "String", default: "null", required: false },
        { name: "toggleable", type: "Boolean", default: "false", required: false },
        { name: "collapsed", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "collapsedChange",
          frameworkName: "update:collapsed",
          mechanism: "emit",
          payloadDescription: "The new collapsed state as a boolean.",
        },
        {
          semanticId: "toggle",
          frameworkName: "toggle",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } where value is the new collapsed state.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["region"],
    verifiedAriaAttributes: ["aria-controls", "aria-expanded", "aria-labelledby"],
  },
  style: { componentName: "fieldset" },
};
