import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/knob/knob.ts
 * - React: packages/react/src/knob/knob.tsx
 * - Vue: packages/vue/src/knob/BaseKnob.ts, packages/vue/src/knob/Knob.vue
 *
 * All three frameworks declare `size` (default 100), `min` (0), `max` (100), `step` (1), `strokeWidth` (14),
 * `showValue` (true), `invalid`, `valueTemplate`, `valueColor`, `rangeColor` and `textColor`. The value itself
 * comes from the base editable holder in Angular and Vue, which is not recorded; React declares `value` and
 * `onChange` directly. Angular emits the `onChange` output, React calls the `onChange` callback prop, and Vue
 * emits `change` (`Knob.vue`), each with the new number.
 * Accessibility: the dial sets `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`,
 * `aria-label` and `aria-labelledby` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const KNOB_METADATA: ComponentMetadata = {
  name: "Knob",
  category: "Form",
  description: "A circular dial that selects a number in a range by dragging or with the keyboard.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/knob/knob.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/knob/knob.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/knob/BaseKnob.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "size", type: "number", default: "100", required: false },
        { name: "min", type: "number", default: "0", required: false },
        { name: "max", type: "number", default: "100", required: false },
        { name: "step", type: "number", default: "1", required: false },
        { name: "strokeWidth", type: "number", default: "14", required: false },
        { name: "showValue", type: "boolean", default: "true", required: false },
        { name: "readonly", type: "boolean", default: "false", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "tabindex", type: "number", default: "0", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
        {
          name: "valueTemplate",
          type: "UKnobValueTemplate",
          default: '"{value}"',
          required: false,
        },
        { name: "valueColor", type: "string", required: false },
        { name: "rangeColor", type: "string", required: false },
        { name: "textColor", type: "string", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "The new value as a number.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "number", required: false },
        { name: "size", type: "number | undefined", default: "100", required: false },
        { name: "min", type: "number | undefined", default: "0", required: false },
        { name: "max", type: "number | undefined", default: "100", required: false },
        { name: "step", type: "number | undefined", default: "1", required: false },
        { name: "strokeWidth", type: "number | undefined", default: "14", required: false },
        { name: "showValue", type: "boolean | undefined", default: "true", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "tabIndex", type: "number | undefined", default: "0", required: false },
        {
          name: "valueTemplate",
          type: "UKnobValueTemplate | undefined",
          default: '"{value}"',
          required: false,
        },
        { name: "valueColor", type: "string | undefined", required: false },
        { name: "rangeColor", type: "string | undefined", required: false },
        { name: "textColor", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The new value as a number.",
        },
      ],
    },
    vue: {
      props: [
        { name: "size", type: "Number", default: "100", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "step", type: "Number", default: "1", required: false },
        { name: "min", type: "Number", default: "0", required: false },
        { name: "max", type: "Number", default: "100", required: false },
        { name: "valueColor", type: "String", required: false },
        { name: "rangeColor", type: "String", required: false },
        { name: "textColor", type: "String", required: false },
        { name: "strokeWidth", type: "Number", default: "14", required: false },
        { name: "showValue", type: "Boolean", default: "true", required: false },
        { name: "valueTemplate", type: "String | Function", default: '"{value}"', required: false },
        { name: "tabindex", type: "Number", default: "0", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "The new value as a number.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["slider"],
    verifiedAriaAttributes: [
      "aria-valuemin",
      "aria-valuemax",
      "aria-valuenow",
      "aria-label",
      "aria-labelledby",
    ],
  },
  style: { componentName: "knob" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: ["packages/ng/src/knob/knob.ts", "packages/ng/src/knob/knob-style.ts"],
  },
};
