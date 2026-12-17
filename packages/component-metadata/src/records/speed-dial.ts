import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/speed-dial/speed-dial.ts
 * - React: packages/react/src/speed-dial/speed-dial.tsx
 * - Vue: packages/vue/src/speed-dial/BaseSpeedDial.ts, packages/vue/src/speed-dial/SpeedDial.vue
 *
 * All three frameworks declare `model`, `icon`, `direction` (default `up`), `type` (default `linear`), `radius`
 * (0), `transitionDelay` (30), `mask`, `disabled`, `closeOnEscape` (true) and `ariaLabel`; React also declares
 * `className` and Vue also declares `visible`. Angular emits `onVisibleChange`, `onShow` and `onHide`; React
 * calls those callback props plus `onClick`; Vue emits `update:visible`, `show` and `hide`. The native `click`
 * event on the toggle button is not recorded for Angular and Vue.
 * Accessibility: the toggle sets `aria-expanded`, `aria-haspopup` and `aria-label`; the list sets
 * `role="menu"`, each item `role="none"` and its button `role="menuitem"` with `aria-label`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SPEED_DIAL_METADATA: ComponentMetadata = {
  name: "SpeedDial",
  category: "Navigation",
  description: "A floating button that reveals a set of action items in a line or an arc.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/speed-dial/speed-dial.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/speed-dial/speed-dial.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/speed-dial/BaseSpeedDial.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        { name: "icon", type: "string | undefined", required: false },
        { name: "direction", type: "SpeedDialDirection", default: '"up"', required: false },
        { name: "type", type: "SpeedDialType", default: '"linear"', required: false },
        { name: "radius", type: "number", default: "0", required: false },
        { name: "transitionDelay", type: "number", default: "30", required: false },
        { name: "mask", type: "boolean", default: "false", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "closeOnEscape", type: "boolean", default: "true", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "visibleChange",
          frameworkName: "onVisibleChange",
          mechanism: "output",
          payloadDescription: "The new visibility.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
        { name: "icon", type: "string | undefined", required: false },
        {
          name: "direction",
          type: "USpeedDialDirection | undefined",
          default: '"up"',
          required: false,
        },
        { name: "type", type: "USpeedDialType | undefined", default: '"linear"', required: false },
        { name: "radius", type: "number | undefined", default: "0", required: false },
        { name: "transitionDelay", type: "number | undefined", default: "30", required: false },
        { name: "mask", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "closeOnEscape", type: "boolean | undefined", default: "true", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "visibleChange",
          frameworkName: "onVisibleChange",
          mechanism: "callback-prop",
          payloadDescription: "The new visibility.",
        },
        {
          semanticId: "click",
          frameworkName: "onClick",
          mechanism: "callback-prop",
          payloadDescription: "The MouseEvent of the toggle button.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "visible", type: "Boolean", default: "false", required: false },
        { name: "icon", type: "String", required: false },
        { name: "direction", type: "String", default: '"up"', required: false },
        { name: "type", type: "String", default: '"linear"', required: false },
        { name: "radius", type: "Number", default: "0", required: false },
        { name: "transitionDelay", type: "Number", default: "30", required: false },
        { name: "mask", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "closeOnEscape", type: "Boolean", default: "true", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "visibleChange",
          frameworkName: "update:visible",
          mechanism: "emit",
          payloadDescription: "The new visibility.",
        },
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["menu", "none", "menuitem"],
    verifiedAriaAttributes: ["aria-expanded", "aria-haspopup", "aria-label"],
  },
  style: { componentName: "speeddial" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/speed-dial/speed-dial.ts",
      "packages/ng/src/speed-dial/speed-dial-style.ts",
    ],
  },
};
