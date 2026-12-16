import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/input-otp/input-otp.ts
 * - React: packages/react/src/input-otp/input-otp.tsx
 * - Vue: packages/vue/src/input-otp/BaseInputOtp.ts, packages/vue/src/input-otp/InputOtp.vue
 *
 * All three frameworks declare `length` (default 4), `mask` and `integerOnly` (default false) and a read-only
 * flag (`readonly` in Angular and Vue, `readOnly` in React). React and Vue also declare `disabled` and `invalid`;
 * React also declares `value` and `className`; Vue also declares `tabindex` and `name`. Angular emits `onChange`,
 * React calls `onChange` and Vue emits `change`. The native `focus` and `blur` events are not recorded for
 * Angular and Vue.
 * Accessibility: React sets `aria-invalid` and a per-character `aria-label`; Vue sets `aria-invalid`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_OTP_METADATA: ComponentMetadata = {
  name: "InputOtp",
  category: "Form",
  description: "A row of single-character inputs for entering a one-time code.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/input-otp/input-otp.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-otp/input-otp.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/input-otp/BaseInputOtp.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "length", type: "number", default: "4", required: false },
        { name: "mask", type: "boolean", default: "false", required: false },
        { name: "integerOnly", type: "boolean", default: "false", required: false },
        { name: "readonly", type: "boolean | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ value } with the entered code.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "string | undefined", default: '""', required: false },
        { name: "length", type: "number | undefined", default: "4", required: false },
        { name: "mask", type: "boolean | undefined", default: "false", required: false },
        { name: "integerOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UInputOtpChangeEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "tabindex", type: "Number", default: "null", required: false },
        { name: "length", type: "Number", default: "4", required: false },
        { name: "mask", type: "Boolean", default: "false", required: false },
        { name: "integerOnly", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with the entered code.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-invalid", "aria-label"],
  },
  style: { componentName: "inputotp" },
};
