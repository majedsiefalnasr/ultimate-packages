import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/steps/steps.ts
 * - React: packages/react/src/steps/steps.tsx
 * - Vue: packages/vue/src/steps/BaseSteps.ts, packages/vue/src/steps/Steps.vue
 *
 * All three frameworks declare `model` (the items) and `readonly` (default true). Angular and React declare
 * `activeIndex` (default 0); Vue declares `activeStep` (default 0). React also declares `className`. Angular
 * emits `onSelect`, React calls the `onSelect` callback prop, and Vue emits `select` (`Steps.vue`), each with
 * { originalEvent, item, index }. Vue also emits `update:activeStep` when a click moves the active step.
 * Angular adds `styleClass` and `style`; React forwards the other native attributes to the root (ticket #272).
 * Accessibility: the active step sets `aria-current="step"` and items set `aria-disabled` in all three
 * sources.
 *
 * Deliberately not recorded: slots and projected templates, the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const STEPS_METADATA: ComponentMetadata = {
  name: "Steps",
  category: "Navigation",
  description: "A row of numbered steps that shows progress through a sequence of menu items.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/steps/steps.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/steps/steps.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/steps/BaseSteps.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "model", type: "UStepsItem[]", default: "[]", required: false },
        { name: "activeIndex", type: "number", default: "0", required: false },
        { name: "readonly", type: "boolean", default: "true", required: false },
        { name: "styleClass", type: "string | undefined", required: false },
        { name: "style", type: "Record<string, string> | null | undefined", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "output",
          payloadDescription: "{ originalEvent, item, index } with the MouseEvent.",
        },
      ],
    },
    react: {
      props: [
        { name: "model", type: "UStepsItem[] | undefined", default: "[]", required: false },
        { name: "activeIndex", type: "number | undefined", default: "0", required: false },
        { name: "readonly", type: "boolean | undefined", default: "true", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, item, index } with the React.SyntheticEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "model", type: "Array", default: "[]", required: false },
        { name: "readonly", type: "Boolean", default: "true", required: false },
        { name: "activeStep", type: "Number", default: "0", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, item, index } with the native event.",
        },
        {
          semanticId: "activeStepChange",
          frameworkName: "update:activeStep",
          mechanism: "emit",
          payloadDescription: "The index of the clicked step, when it was not already active.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-current", "aria-disabled"],
  },
  style: { componentName: "steps" },
};
