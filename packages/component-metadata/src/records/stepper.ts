import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #271):
 * - Angular: packages/ng/src/stepper/stepper.ts
 * - React: packages/react/src/stepper/stepper.tsx
 * - Vue: packages/vue/src/stepper/BaseStepper.ts, packages/vue/src/stepper/Stepper.vue
 *
 * Only root props and events are recorded. React's StepperPanel additionally accepts a headerTemplate
 * and static or render-function children with prevCallback and nextCallback. Angular's value model
 * has no separately declared output. Vue emits update:value and React calls onChangeStep.
 * Each tab's aria-controls identifies its panel and each panel's aria-labelledby references its tab.
 * The active header wrapper sets aria-current="step".
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const STEPPER_METADATA: ComponentMetadata = {
  name: "Stepper",
  category: "Navigation",
  description: "A step sequence in which one step at a time is active and shows its panel.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/stepper/stepper.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/stepper/stepper.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/stepper/BaseStepper.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "number | undefined", required: false },
        { name: "linear", type: "boolean", default: "false", required: false },
        { name: "motionOptions", type: "MotionOptions | undefined", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "activeStep", type: "number | undefined", required: false },
        { name: "linear", type: "boolean | undefined", default: "false", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical" | undefined',
          default: "horizontal",
          required: false,
        },
        {
          name: "headerPosition",
          type: '"top" | "right" | "bottom" | "left" | undefined',
          default: "right",
          required: false,
        },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "changeStep",
          frameworkName: "onChangeStep",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, index }.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "String | Number", default: "undefined", required: false },
        { name: "linear", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "update:value",
          mechanism: "emit",
          payloadDescription: "The active step value.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["tablist", "tab", "tabpanel", "presentation"],
    verifiedAriaAttributes: ["aria-current", "aria-controls", "aria-labelledby", "aria-hidden"],
  },
  style: { componentName: "stepper" },
};
