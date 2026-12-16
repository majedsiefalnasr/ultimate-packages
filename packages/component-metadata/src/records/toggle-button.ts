import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/toggle-button/toggle-button.ts
 * - React: packages/react/src/toggle-button/toggle-button.tsx
 * - Vue: packages/vue/src/toggle-button/BaseToggleButton.ts, packages/vue/src/toggle-button/ToggleButton.vue
 *
 * Angular declares `onLabel` (default "Yes"), `offLabel` (default "No") and `fluid`; the checked state
 * comes from the base editable holder, which is not recorded. React declares `checked`, `onLabel`,
 * `offLabel`, `disabled`, `readOnly`, `invalid`, `name`, `id`, `inputId`, `autoFocus`, `tabIndex` and
 * `className`, and calls the `onChange` callback prop. Vue declares `onIcon`, `offIcon`, `onLabel`,
 * `offLabel`, `readonly`, `tabindex`, `ariaLabelledby`, `ariaLabel`, `disabled`, `invalid` and `fluid`,
 * and emits `change` (`ToggleButton.vue`; its `blur` emit is a native passthrough and is not recorded).
 * React's `onLabel` prop (default "Yes") is not recorded: `drift:check` reads every React `on*` member as
 * an event, so it is listed in `scripts/drift-exclusions.json` instead.
 * Accessibility: the Angular host and the Vue element set `aria-pressed` from the checked state.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TOGGLE_BUTTON_METADATA: ComponentMetadata = {
  name: "ToggleButton",
  category: "Form",
  description:
    "A button that toggles between an on state and an off state, each with its own label.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/toggle-button/toggle-button.ts",
    },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/toggle-button/toggle-button.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/toggle-button/BaseToggleButton.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "onLabel", type: "string", default: '"Yes"', required: false },
        { name: "offLabel", type: "string", default: '"No"', required: false },
        { name: "fluid", type: "boolean", default: "false", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "checked", type: "boolean", required: false },
        { name: "offLabel", type: "string | undefined", default: '"No"', required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "id", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "autoFocus", type: "boolean | undefined", default: "false", required: false },
        { name: "tabIndex", type: "number | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UToggleButtonChangeEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "onIcon", type: "String", default: "null", required: false },
        { name: "offIcon", type: "String", default: "null", required: false },
        { name: "onLabel", type: "String", default: '"Yes"', required: false },
        { name: "offLabel", type: "String", default: '"No"', required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "tabindex", type: "Number", default: "null", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "fluid", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "The native event.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-pressed"],
  },
  style: { componentName: "togglebutton" },
};
