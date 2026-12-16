import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/stepper/stepper.ts
 * - React: packages/react/src/stepper/stepper.tsx
 * - Vue: packages/vue/src/stepper/BaseStepper.ts, packages/vue/src/stepper/Stepper.vue
 *
 * Only the root component of each framework is recorded. Angular and Vue compose the family from `Step`, `StepItem`,
 * `StepList`, `StepPanel`, `StepPanels` and `StepperSeparator`, which declare `value` (required) and, for `Step`,
 * `disabled`; React's `StepperPanel` declares `header`, `disabled` and `children` (static, or a render function
 * receiving `prevCallback` and `nextCallback`).
 * Angular declares `value` (a model) and `linear`; Vue declares `value` and `linear`; React declares `activeStep`
 * and `linear`. The active step is the two-way `value` model in Angular (no output is declared, so none is recorded), `update:value` in Vue and `onChangeStep`
 * (React, with `{ originalEvent, index }`).
 * Accessibility: the root sets `role="tablist"`, steps `role="tab"` and panels `role="tabpanel"`; the active
 * step sets `aria-current="step"`.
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
      ],
      events: [],
    },
    react: {
      props: [
        { name: "activeStep", type: "number | undefined", required: false },
        { name: "linear", type: "boolean | undefined", default: "false", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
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
    verifiedAriaAttributes: ["aria-current"],
  },
  style: { componentName: "stepper" },
};
