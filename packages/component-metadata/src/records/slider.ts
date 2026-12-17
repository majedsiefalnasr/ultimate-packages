import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/slider/slider.ts
 * - React: packages/react/src/slider/slider.tsx
 * - Vue: packages/vue/src/slider/BaseSlider.ts, packages/vue/src/slider/Slider.vue
 *
 * All three frameworks declare `min` (default 0), `max` (100), `orientation` (`horizontal`), `step`, `range`,
 * `invalid` and a tab index. The value comes from the base editable holder in Angular and Vue, which is not
 * recorded; React declares `value` (a number or an array) and `onChange`. Angular emits `onChange` and
 * `onSlideEnd`, React calls the `onChange` and `onSlideEnd` callback props, and Vue emits `change` and
 * `slideend` (`Slider.vue`), each with { originalEvent, value }.
 * Accessibility: each handle sets `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`,
 * `aria-orientation`, `aria-label` and `aria-labelledby` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SLIDER_METADATA: ComponentMetadata = {
  name: "Slider",
  category: "Form",
  description:
    "A track with one handle, or two for a range, that selects a number by dragging or with the keyboard.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/slider/slider.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/slider/slider.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/slider/BaseSlider.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "min", type: "number", default: "0", required: false },
        { name: "max", type: "number", default: "100", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          required: false,
        },
        { name: "step", type: "number | undefined", required: false },
        { name: "range", type: "boolean", default: "false", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "tabindex", type: "number", default: "0", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } with a number or a pair for a range.",
        },
        {
          semanticId: "slideEnd",
          frameworkName: "onSlideEnd",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } when a drag ends.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "number | number[]", required: false },
        { name: "min", type: "number | undefined", default: "0", required: false },
        { name: "max", type: "number | undefined", default: "100", required: false },
        { name: "step", type: "number | undefined", required: false },
        { name: "range", type: "boolean | undefined", default: "false", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical" | undefined',
          default: '"horizontal"',
          required: false,
        },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "tabIndex", type: "number | undefined", default: "0", required: false },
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
          payloadDescription: "A USliderChangeEvent.",
        },
        {
          semanticId: "slideEnd",
          frameworkName: "onSlideEnd",
          mechanism: "callback-prop",
          payloadDescription: "A USliderChangeEvent when a drag ends.",
        },
      ],
    },
    vue: {
      props: [
        { name: "min", type: "Number", default: "0", required: false },
        { name: "max", type: "Number", default: "100", required: false },
        { name: "orientation", type: "String", default: '"horizontal"', required: false },
        { name: "step", type: "Number", default: "null", required: false },
        { name: "range", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "tabindex", type: "Number", default: "0", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with a number or a pair for a range.",
        },
        {
          semanticId: "slideEnd",
          frameworkName: "slideend",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } when a drag ends.",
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
      "aria-orientation",
      "aria-label",
      "aria-labelledby",
    ],
  },
  style: { componentName: "slider" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/slider/slider.ts",
      "packages/ng/src/slider/slider-style.ts",
    ],
  },
};
