import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/color-picker/color-picker.ts
 * - React: packages/react/src/color-picker/color-picker.tsx
 * - Vue: packages/vue/src/color-picker/BaseColorPicker.ts, packages/vue/src/color-picker/ColorPicker.vue
 *
 * All three frameworks declare `format` (default `hex`), `defaultColor` (`ff0000`), `inline`, `appendTo` and
 * `inputId`; Angular and Vue declare `autoZIndex` (true), `invalid` and a tab index; Angular also declares
 * `autofocus`, `motionOptions`, `required` and `name`; React declares `value`, `disabled`, `autoFocus`, `name`,
 * `inputRef`, class and style props for the input and panel, `tabIndex` and `transitionOptions`; Vue also
 * declares `baseZIndex`, `overlayClass`, `disabled`, `ariaLabel` (default `Select a color`) and `ariaLabelledby`.
 * All three emit or call `onChange`/`change`, `onShow`/`show` and `onHide`/`hide`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the preview input sets `aria-label`, `aria-labelledby`, `aria-haspopup` and `aria-expanded`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const COLOR_PICKER_METADATA: ComponentMetadata = {
  name: "ColorPicker",
  category: "Form",
  description:
    "A color selector with a saturation field and hue slider, shown inline or in a popup.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/color-picker/color-picker.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/color-picker/color-picker.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/color-picker/BaseColorPicker.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "inline", type: "boolean", default: "false", required: false },
        { name: "format", type: '"hex" | "rgb" | "hsb"', default: '"hex"', required: false },
        { name: "tabindex", type: "string | number | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "autoZIndex", type: "boolean", default: "true", required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
        { name: "defaultColor", type: "string", default: '"ff0000"', required: false },
        { name: "appendTo", type: "UColorPickerAppendTo | null | undefined", required: false },
        { name: "motionOptions", type: "MotionOptions | undefined", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "required", type: "boolean", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "A UColorPickerChangeEvent.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
      ],
    },
    react: {
      props: [
        { name: "value", type: "UColorPickerValue | null | undefined", required: false },
        {
          name: "format",
          type: '"hex" | "rgb" | "hsb" | undefined',
          default: '"hex"',
          required: false,
        },
        { name: "defaultColor", type: "string | undefined", default: '"ff0000"', required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "inline", type: "boolean | undefined", default: "false", required: false },
        {
          name: "appendTo",
          type: 'HTMLElement | "self" | (() => HTMLElement) | null | undefined',
          required: false,
        },
        { name: "autoFocus", type: "boolean | undefined", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
        { name: "inputClassName", type: "string | undefined", required: false },
        { name: "inputStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "panelClassName", type: "string | undefined", required: false },
        { name: "panelStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "tabIndex", type: "number | undefined", required: false },
        { name: "transitionOptions", type: "MotionOptions | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UColorPickerChangeEvent.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
    vue: {
      props: [
        { name: "defaultColor", type: "null", default: '"ff0000"', required: false },
        { name: "inline", type: "Boolean", default: "false", required: false },
        { name: "format", type: "String", default: '"hex"', required: false },
        { name: "tabindex", type: "String", default: "null", required: false },
        { name: "autoZIndex", type: "Boolean", default: "true", required: false },
        { name: "baseZIndex", type: "Number", default: "0", required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "overlayClass", type: "null", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "ariaLabel", type: "String", default: '"Select a color"', required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value, event }.",
        },
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-label", "aria-labelledby", "aria-haspopup", "aria-expanded"],
  },
  style: { componentName: "colorpicker" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/color-picker/color-picker.ts",
      "packages/ng/src/color-picker/color-picker-style.ts",
    ],
  },
};
