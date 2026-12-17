import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/input-number/input-number.ts
 * - React: packages/react/src/input-number/input-number.tsx
 * - Vue: packages/vue/src/input-number/BaseInputNumber.ts, packages/vue/src/input-number/InputNumber.vue
 *
 * Angular declares only `invalid`; its value flows through the form control. React and Vue declare `min`, `max`,
 * `step` (1), `mode` (`decimal`), `currency`, `locale`, `useGrouping` (true), `minFractionDigits`,
 * `maxFractionDigits`, `prefix`, `suffix`, `allowEmpty` (true), `placeholder`, `name`, `disabled` and `invalid`.
 * React also declares `value`, `format`, `showButtons`, `readOnly`, `fluid`, `id`, `className` and `inputRef`;
 * Vue also declares `readonly`. React calls `onValueChange`; Vue emits `input`. The native `focus` and `blur`
 * emits are not recorded for Vue.
 * Accessibility: the input sets `role="spinbutton"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and
 * `aria-invalid`; React's buttons set `aria-label` ("Increment", "Decrement").
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_NUMBER_METADATA: ComponentMetadata = {
  name: "InputNumber",
  category: "Form",
  description: "A numeric input with locale-aware formatting, limits, steps and optional buttons.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/input-number/input-number.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-number/input-number.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/input-number/BaseInputNumber.ts",
    },
  },
  api: {
    ng: {
      props: [{ name: "invalid", type: "boolean | undefined", required: false }],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "number | null | undefined", default: "null", required: false },
        { name: "min", type: "number | undefined", required: false },
        { name: "max", type: "number | undefined", required: false },
        { name: "step", type: "number | undefined", default: "1", required: false },
        {
          name: "mode",
          type: '"decimal" | "currency" | "percent" | undefined',
          default: '"decimal"',
          required: false,
        },
        { name: "currency", type: "string | undefined", required: false },
        { name: "locale", type: "string | undefined", required: false },
        { name: "useGrouping", type: "boolean | undefined", default: "true", required: false },
        { name: "minFractionDigits", type: "number | undefined", required: false },
        { name: "maxFractionDigits", type: "number | undefined", required: false },
        { name: "prefix", type: "string | undefined", default: '""', required: false },
        { name: "suffix", type: "string | undefined", default: '""', required: false },
        { name: "format", type: "boolean | undefined", default: "true", required: false },
        { name: "allowEmpty", type: "boolean | undefined", default: "true", required: false },
        { name: "showButtons", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "id", type: "string | undefined", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "onValueChange",
          mechanism: "callback-prop",
          payloadDescription: "A UInputNumberValueChangeEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "locale", type: "String", required: false },
        { name: "mode", type: "String", default: '"decimal"', required: false },
        { name: "currency", type: "String", required: false },
        { name: "useGrouping", type: "Boolean", default: "true", required: false },
        { name: "minFractionDigits", type: "Number", required: false },
        { name: "maxFractionDigits", type: "Number", required: false },
        { name: "min", type: "Number", default: "null", required: false },
        { name: "max", type: "Number", default: "null", required: false },
        { name: "step", type: "Number", default: "1", required: false },
        { name: "allowEmpty", type: "Boolean", default: "true", required: false },
        { name: "prefix", type: "String", default: "null", required: false },
        { name: "suffix", type: "String", default: "null", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "input",
          frameworkName: "input",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with the clamped value.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["spinbutton"],
    verifiedAriaAttributes: [
      "aria-valuemin",
      "aria-valuemax",
      "aria-valuenow",
      "aria-invalid",
      "aria-label",
    ],
  },
  style: { componentName: "inputnumber" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/input-number/input-number.ts",
      "packages/ng/src/input-number/input-number-style.ts",
    ],
  },
};
