import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/split-button/split-button.ts
 * - React: packages/react/src/split-button/split-button.tsx
 * - Vue: packages/vue/src/split-button/BaseSplitButton.ts, packages/vue/src/split-button/SplitButton.vue
 *
 * All three frameworks declare `model`, `label`, `icon`, `iconPos` (default `left`), `severity`, `text`,
 * `outlined`, `size` and `disabled`; React also declares `className`. Angular emits `onShow` and `onHide`, React
 * calls `onClick`, `onShow` and `onHide`, and Vue emits `show` and `hide`. The native `click` event is not recorded
 * for Angular and Vue.
 * Accessibility: the dropdown trigger sets `aria-haspopup="menu"` in the React and Vue sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SPLIT_BUTTON_METADATA: ComponentMetadata = {
  name: "SplitButton",
  category: "Primitive",
  description: "A button with a default action and an attached dropdown of further actions.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/split-button/split-button.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/split-button/split-button.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/split-button/BaseSplitButton.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UMenuItem[]", default: "[]", required: false },
        { name: "label", type: "string | undefined", required: false },
        { name: "icon", type: "string | undefined", required: false },
        {
          name: "iconPos",
          type: '"left" | "right" | "top" | "bottom"',
          default: '"left"',
          required: false,
        },
        { name: "severity", type: "string | undefined", required: false },
        { name: "text", type: "boolean", default: "false", required: false },
        { name: "outlined", type: "boolean", default: "false", required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UMenuItem[] | undefined", default: "[]", required: false },
        { name: "label", type: "string | undefined", required: false },
        { name: "icon", type: "React.ReactNode", required: false },
        {
          name: "iconPos",
          type: '"left" | "right" | "top" | "bottom" | undefined',
          required: false,
        },
        {
          name: "severity",
          type: '"secondary" | "success" | "info" | "warning" | "danger" | "help" | "contrast" | undefined',
          required: false,
        },
        { name: "text", type: "boolean | undefined", required: false },
        { name: "outlined", type: "boolean | undefined", required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
        { name: "disabled", type: "boolean | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "click",
          frameworkName: "onClick",
          mechanism: "callback-prop",
          payloadDescription: "The React event of the default button.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "label", type: "String", default: "null", required: false },
        { name: "icon", type: "String", default: "null", required: false },
        { name: "iconPos", type: "String", default: '"left"', required: false },
        { name: "severity", type: "String", default: "null", required: false },
        { name: "text", type: "Boolean", default: "false", required: false },
        { name: "outlined", type: "Boolean", default: "false", required: false },
        { name: "size", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-haspopup"],
  },
  style: { componentName: "splitbutton" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/split-button/split-button.ts",
      "packages/ng/src/split-button/split-button-style.ts",
    ],
  },
};
