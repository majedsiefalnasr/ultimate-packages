import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/input-mask/input-mask.ts
 * - React: packages/react/src/input-mask/input-mask.tsx
 * - Vue: packages/vue/src/input-mask/BaseInputMask.ts, packages/vue/src/input-mask/InputMask.vue
 *
 * The Angular file holds both the `u-input-mask` component and the `[uInputMask]` directive, and `drift:check`
 * reads the whole file, so the inputs of both are recorded together (`mask` for the component, `uInputMask` for
 * the directive, plus `onCompleteEvent` for the component and `onComplete` for the directive). All three frameworks
 * declare `mask`, `slotChar` (default `_`), `autoClear` (true), `unmask` and `invalid`; Angular and React also
 * declare `characterPattern` and `keepBuffer`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Vue emits `complete`, `keydown`, `keypress` and `paste`; React calls `onChange` and `onComplete`. The native
 * `focus` and `blur` events are not recorded for Angular and Vue.
 * Accessibility: the Angular input sets `aria-label`, `aria-labelledby`, `aria-required` and `aria-invalid`; the
 * React input sets `aria-invalid`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_MASK_METADATA: ComponentMetadata = {
  name: "InputMask",
  category: "Form",
  description: "A text input that formats what is typed according to a mask pattern.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/input-mask/input-mask.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/input-mask/input-mask.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/input-mask/BaseInputMask.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "mask", type: "string | undefined", required: false },
        { name: "uInputMask", type: "string | undefined", required: false },
        { name: "slotChar", type: "string", default: '"_"', required: false },
        { name: "autoClear", type: "boolean", default: "true", required: false },
        { name: "characterPattern", type: "string", default: '"[A-Za-z]"', required: false },
        { name: "keepBuffer", type: "boolean", default: "false", required: false },
        { name: "unmask", type: "boolean | undefined", required: false },
        { name: "readonly", type: "boolean | undefined", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "invalid", type: "boolean | undefined", required: false },
        { name: "showClear", type: "boolean", default: "false", required: false },
        { name: "type", type: "string", default: '"text"', required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "title", type: "string | undefined", required: false },
        { name: "autocomplete", type: "string | undefined", required: false },
        { name: "tabindex", type: "number | undefined", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
        { name: "ariaRequired", type: "boolean | undefined", required: false },
        { name: "required", type: "boolean", default: "false", required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "completeEvent", frameworkName: "onCompleteEvent", mechanism: "output" },
        {
          semanticId: "unmaskedChange",
          frameworkName: "onUnmaskedChange",
          mechanism: "output",
          payloadDescription: "The unmasked value.",
        },
        {
          semanticId: "keydown",
          frameworkName: "onKeydown",
          mechanism: "output",
          payloadDescription: "The KeyboardEvent.",
        },
        {
          semanticId: "input",
          frameworkName: "onInput",
          mechanism: "output",
          payloadDescription: "The input Event.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "output" },
        { semanticId: "complete", frameworkName: "onComplete", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "value", type: "string | null | undefined", required: false },
        { name: "mask", type: "string", required: false },
        { name: "slotChar", type: "string | undefined", default: '"_"', required: false },
        { name: "autoClear", type: "boolean | undefined", default: "true", required: false },
        {
          name: "characterPattern",
          type: "string | undefined",
          default: '"[A-Za-z]"',
          required: false,
        },
        { name: "keepBuffer", type: "boolean | undefined", default: "false", required: false },
        { name: "unmask", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "variant", type: '"filled" | "outlined" | undefined', required: false },
        { name: "size", type: '"small" | "large" | undefined', required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UInputMaskChangeEvent.",
        },
        {
          semanticId: "complete",
          frameworkName: "onComplete",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } when the mask is filled.",
        },
      ],
    },
    vue: {
      props: [
        { name: "slotChar", type: "String", default: '"_"', required: false },
        { name: "id", type: "String", default: "null", required: false },
        { name: "mask", type: "String", default: "null", required: false },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "autoClear", type: "Boolean", default: "true", required: false },
        { name: "unmask", type: "Boolean", default: "false", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "complete",
          frameworkName: "complete",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } when the mask is filled.",
        },
        {
          semanticId: "keydown",
          frameworkName: "keydown",
          mechanism: "emit",
          payloadDescription: "The keydown event.",
        },
        {
          semanticId: "keypress",
          frameworkName: "keypress",
          mechanism: "emit",
          payloadDescription: "The keypress event.",
        },
        {
          semanticId: "paste",
          frameworkName: "paste",
          mechanism: "emit",
          payloadDescription: "The paste event.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-label", "aria-labelledby", "aria-required", "aria-invalid"],
  },
  style: { componentName: "inputmask" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/input-mask/input-mask.ts",
      "packages/ng/src/input-mask/input-mask-style.ts",
    ],
  },
};
