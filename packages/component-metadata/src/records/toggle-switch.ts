import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/toggle-switch/toggle-switch.ts
 * - Vue: packages/vue/src/toggle-switch/BaseToggleSwitch.ts, packages/vue/src/toggle-switch/ToggleSwitch.vue
 *
 * ToggleSwitch has no React implementation. Angular and Vue declare `trueValue` (default true), `falseValue`
 * (false), `readonly`, `tabindex`, `inputId`, `invalid` and the aria label inputs; the checked value comes from
 * the base editable holder, which is not recorded. Angular emits the `onChange` output and Vue emits `change`
 * (`ToggleSwitch.vue`); `focus` and `blur` are native passthrough events and are not recorded.
 * Accessibility: the input sets `role="switch"`, `aria-checked`, `aria-labelledby`, `aria-label` and
 * `aria-invalid` in both sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TOGGLE_SWITCH_METADATA: ComponentMetadata = {
  name: "ToggleSwitch",
  category: "Form",
  description: "A switch that toggles between a true value and a false value.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/toggle-switch/toggle-switch.ts",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/toggle-switch/BaseToggleSwitch.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "trueValue", type: "unknown", default: "true", required: false },
        { name: "falseValue", type: "unknown", default: "false", required: false },
        { name: "tabindex", type: "number | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "required", type: "boolean", default: "false", required: false },
        { name: "readonly", type: "boolean", default: "false", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ originalEvent, checked } with the new state.",
        },
      ],
    },
    vue: {
      props: [
        { name: "trueValue", type: "any", default: "true", required: false },
        { name: "falseValue", type: "any", default: "false", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "tabindex", type: "Number", default: "null", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "inputClass", type: "String | Object", default: "null", required: false },
        { name: "inputStyle", type: "Object", default: "null", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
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
    verifiedRoles: ["switch"],
    verifiedAriaAttributes: ["aria-checked", "aria-labelledby", "aria-label", "aria-invalid"],
  },
  style: { componentName: "toggleswitch" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/toggle-switch/toggle-switch.ts",
      "packages/ng/src/toggle-switch/toggle-switch-style.ts",
    ],
  },
};
