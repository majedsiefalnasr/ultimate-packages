import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #251, ADR-109):
 * - Angular: packages/ng/src/chart/chart.ts (UChart class, `input()` signal API)
 * - React: packages/react/src/chart/chart.tsx (UChartProps interface)
 * - Vue: packages/vue/src/chart/BaseChart.ts (createBaseChart's `props` object)
 *   and packages/vue/src/chart/Chart.vue (real `emits` declaration)
 *
 * Events, verified per framework:
 * - Angular's `UChart` declares one `output()`, `onDataSelect`, carrying
 *   `{ originalEvent, element, dataset }`; modeled as the "select" EventFact.
 * - Vue's `Chart.vue` declares `emits: ["select", "loaded"]`. `select` is the
 *   same concept as Angular's `onDataSelect`; `loaded` fires only with a real
 *   Chart.js instance (Spec A1-d) and is Vue-only.
 * - React's `UChart` has no event prop: a click is read through the ref
 *   handle's `getChart()` (D-5, ADR-109), so no EventFact is recorded.
 *
 * Deliberately not recorded: `generateLegend()` (absent from Chart.js 4,
 * ADR-109 D-1), and the methods `getCanvas`, `getChart`, `getBase64Image`,
 * `refresh` and `reinit` (the schema models props and events only). The
 * base-component inputs `pt`, `ptOptions`, `unstyled` and `dt` are inherited
 * by Angular and Vue; React declares `pt`, `ptOptions` and `unstyled` itself.
 * The optional peer `chart.js` (^4.5) is approved by ADR-055.
 */
export const CHART_METADATA: ComponentMetadata = {
  name: "Chart",
  category: "Data",
  description:
    "A Chart.js wrapper that draws a chart into a labelled canvas. chart.js is an optional peer dependency imported lazily; the chart is recreated when type, data, options or plugins change.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/chart/chart.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/chart/chart.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/chart/BaseChart.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "type", type: "string | undefined", required: false },
        { name: "data", type: "unknown", required: false },
        { name: "options", type: "unknown", required: false },
        { name: "plugins", type: "unknown[]", default: "[]", required: false },
        { name: "width", type: "string | undefined", required: false },
        { name: "height", type: "string | undefined", required: false },
        { name: "responsive", type: "boolean", default: "true", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "onDataSelect",
          mechanism: "output",
          payloadDescription:
            "UChartSelectEvent: { originalEvent: Event; element: unknown; dataset: unknown }",
        },
      ],
    },
    react: {
      props: [
        { name: "type", type: "string | undefined", required: false },
        { name: "data", type: "unknown", required: false },
        { name: "options", type: "unknown", required: false },
        { name: "plugins", type: "unknown[] | undefined", required: false },
        { name: "width", type: "string | number | undefined", required: false },
        { name: "height", type: "string | number | undefined", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "type", type: "String", required: false },
        { name: "data", type: "null", required: false },
        { name: "options", type: "null", required: false },
        { name: "plugins", type: "null", required: false },
        { name: "width", type: "Number", default: "300", required: false },
        { name: "height", type: "Number", default: "150", required: false },
        { name: "canvasProps", type: "null", default: "null", required: false },
        { name: "ariaLabel", type: "String", required: false },
        { name: "ariaLabelledBy", type: "String", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "select",
          mechanism: "emit",
          payloadDescription:
            "{ originalEvent: Event; element: unknown; dataset: unknown } for a click that hits a data element.",
        },
        {
          semanticId: "loaded",
          frameworkName: "loaded",
          mechanism: "emit",
          payloadDescription: "The Chart.js instance, emitted only when chart.js loaded.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["img"],
    verifiedAriaAttributes: ["aria-label", "aria-labelledby"],
  },
  style: {
    componentName: "chart",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/chart/chart.ts",
      "packages/ng/src/chart/chart-style.ts",
    ],
  },
};
