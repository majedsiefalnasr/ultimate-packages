import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below:
 * - Angular: packages/ng/src/checkbox/checkbox.ts (UCheckbox class, `input()` signal API)
 * - React: packages/react/src/checkbox/checkbox.tsx (UCheckboxProps interface + destructured props)
 * - Vue: packages/vue/src/checkbox/BaseCheckbox.ts (createBaseCheckbox's `props` object)
 *   and packages/vue/src/checkbox/Checkbox.vue (real `emits` declaration)
 *
 * Events, verified per framework:
 * - Angular's `UCheckbox` declares the `onChange`, `onFocus` and `onBlur`
 *   `output()`s. `onChange` carries `UCheckboxChangeEvent`
 *   (`originalEvent`, `checked`) and is modeled as the "change" EventFact;
 *   the value also flows through the Angular Forms `ControlValueAccessor`
 *   contract. `onFocus`/`onBlur` are native passthroughs and not EventFacts.
 * - React's `UCheckboxProps.onChange?: (event: UCheckboxChangeEvent) => void`
 *   is a real, genuinely custom callback prop: its payload
 *   (`UCheckboxChangeEvent`) is an Ultimate-authored shape (`originalEvent`,
 *   `value`, `checked`, `stopPropagation`, `preventDefault`, `target`), not a
 *   raw passthrough of the native DOM `ChangeEvent` — modeled as an EventFact
 *   (unlike Button's plain native passthrough). `onFocus`/`onBlur` are
 *   declared on `UCheckboxProps` because they belong to the input while the
 *   other DOM props belong to the root, so they are recorded too.
 * - Vue's `Checkbox.vue` declares `emits: ["change", "focus", "blur",
 *   "update:indeterminate"]`. `change` is emitted with the raw native DOM
 *   change event via `this.$emit("change", event)` inside `onChange()`,
 *   after this component's own binary/array-mode value resolution — modeled
 *   as the same "change" EventFact concept as React's `onChange`, since both
 *   fire once per user-driven checked-state change (the wire-level payload
 *   differs, which is exactly what per-framework `EventFact` divergence is
 *   for). `update:indeterminate` is the v-model companion of the
 *   `indeterminate` prop, modeled as its own
 *   `indeterminateChange` semanticId (Dialog's `update:visible` pattern).
 *   `focus`/`blur` are native passthroughs and not EventFacts.
 * - React's `inputRef` forwards the inner native input element and is
 *   recorded as a prop. Both facts were added under Spec W2-B4-R3 Amendment
 *   A1 (2026-10-18).
 */
export const CHECKBOX_METADATA: ComponentMetadata = {
  name: "Checkbox",
  category: "Form",
  description:
    "A checkbox rendered as a native input and a styled box. It holds a single checked value or, in Angular and Vue, an array of selected values.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 3,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/checkbox/checkbox.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/checkbox/checkbox.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/checkbox/BaseCheckbox.ts" },
  },
  api: {
    ng: {
      props: [
        {
          name: "binary",
          type: "boolean",
          default: "false",
          required: false,
          description:
            "Holds a single value (`trueValue`/`falseValue`) instead of an array of values.",
        },
        { name: "value", type: "unknown", required: false },
        { name: "trueValue", type: "unknown", default: "true", required: false },
        { name: "falseValue", type: "unknown", default: "false", required: false },
        { name: "indeterminate", type: "boolean", default: "false", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "required", type: "boolean", default: "false", required: false },
        { name: "tabindex", type: "number | undefined", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
        { name: "inputClass", type: "string | undefined", required: false },
        {
          name: "inputStyle",
          type: "Record<string, string> | null | undefined",
          required: false,
        },
        { name: "readonly", type: "boolean", default: "false", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
        { name: "checkboxIcon", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "UCheckboxChangeEvent: { originalEvent: Event; checked: unknown }",
        },
      ],
    },
    react: {
      props: [
        { name: "checked", type: "unknown", required: true },
        { name: "trueValue", type: "unknown", default: "true", required: false },
        { name: "falseValue", type: "unknown", default: "false", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "readOnly", type: "boolean", default: "false", required: false },
        { name: "required", type: "boolean | undefined", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "variant", type: '"outlined" | "filled" | undefined', required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "value", type: "unknown", required: false },
        { name: "id", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
        { name: "icon", type: "UIconSource | undefined", required: false },
        { name: "tabIndex", type: "number | undefined", required: false },
        { name: "autoFocus", type: "boolean", default: "false", required: false },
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
          payloadDescription:
            "UCheckboxChangeEvent: { originalEvent: React.ChangeEvent<HTMLInputElement>; value: unknown; checked: unknown; stopPropagation: () => void; preventDefault: () => void; target: { type: 'checkbox'; name?: string; id?: string; value: unknown; checked: unknown } }",
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: "React.FocusEvent<HTMLInputElement> of the native input.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "React.FocusEvent<HTMLInputElement> of the native input.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", required: false, type: "any", default: "null" },
        { name: "binary", type: "Boolean", default: "false", required: false },
        { name: "indeterminate", type: "Boolean", default: "false", required: false },
        { name: "trueValue", type: "any", default: "true", required: false },
        { name: "falseValue", type: "any", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "required", type: "Boolean", default: "false", required: false },
        { name: "tabindex", type: "Number", default: "null", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "inputClass", type: "[String, Object]", default: "null", required: false },
        { name: "inputStyle", type: "Object", default: "null", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription:
            "Raw native DOM change Event, emitted after this component's own binary/array-mode value resolution.",
        },
        {
          semanticId: "indeterminateChange",
          frameworkName: "update:indeterminate",
          mechanism: "emit",
          payloadDescription:
            "false — Vue's v-model convention companion to the `indeterminate` prop, emitted inside onChange() when a user change clears the indeterminate state.",
        },
      ],
    },
  },
  style: {
    componentName: "checkbox",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/checkbox/checkbox.ts",
      "packages/ng/src/checkbox/checkbox-style.ts",
    ],
  },
};
