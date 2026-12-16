import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/meter-group/meter-group.ts
 * - React: packages/react/src/meter-group/meter-group.tsx
 * - Vue: packages/vue/src/meter-group/BaseMeterGroup.ts, packages/vue/src/meter-group/MeterGroup.vue
 *
 * All three frameworks declare `value` (the list of items), `min` (default 0), `max` (default 100) and
 * `orientation` (default `horizontal`); React also declares `className`. No framework declares an event.
 * Accessibility: the root sets `role="meter"`, `aria-valuemin`, `aria-valuemax` and `aria-valuenow` in all
 * three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const METER_GROUP_METADATA: ComponentMetadata = {
  name: "MeterGroup",
  category: "Data",
  description:
    "A bar that shows several values as proportions of a total, horizontally or vertically.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/meter-group/meter-group.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/meter-group/meter-group.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/meter-group/BaseMeterGroup.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "UMeterItem[]", default: "[]", required: false },
        { name: "min", type: "number", default: "0", required: false },
        { name: "max", type: "number", default: "100", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          required: false,
        },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "UMeterItem[] | undefined", default: "[]", required: false },
        { name: "min", type: "number | undefined", default: "0", required: false },
        { name: "max", type: "number | undefined", default: "100", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical" | undefined',
          default: '"horizontal"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "value", type: "Array", default: "[]", required: false },
        { name: "min", type: "Number", default: "0", required: false },
        { name: "max", type: "Number", default: "100", required: false },
        { name: "orientation", type: "String", default: '"horizontal"', required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["meter"],
    verifiedAriaAttributes: ["aria-valuemin", "aria-valuemax", "aria-valuenow"],
  },
  style: { componentName: "metergroup" },
};
