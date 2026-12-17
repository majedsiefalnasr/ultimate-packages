import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/tabs/tabs.ts
 * - React: packages/react/src/tabs/tab-view.tsx
 * - Vue: packages/vue/src/tabs/BaseTabs.ts, packages/vue/src/tabs/Tabs.vue
 *
 * Only the root component of each framework is recorded. Angular and Vue compose the family from `Tab`, `TabList`,
 * `TabPanel` and `TabPanels`, which declare `value` (required) and, for `Tab`, `disabled`; React's `TabPanel`
 * declares `header`, `disabled`, `closable` and `closeIcon`, and React also has a separate `TabMenu` component.
 * Angular declares `value` (a model), `selectOnFocus`, `tabindex` (0) and `showNavigators` (true); Vue declares
 * `value`, `lazy`, `scrollable`, `showNavigators`, `tabindex` and `selectOnFocus`; React declares `activeIndex`,
 * `tabIndex` (0) and `scrollable`. The selection is the two-way `value` model in Angular (`valueChange` is not declared as an output and is not recorded), `update:value` in Vue and
 * `onTabChange` (React); React also calls `onBeforeTabClose` (returning `false` cancels the close) and `onTabClose`.
 * Accessibility: the header sets `role="tablist"`, tabs `role="tab"` with `aria-selected` and `aria-disabled`, and
 * React panels `role="tabpanel"`; navigator and close buttons set `aria-label`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TABS_METADATA: ComponentMetadata = {
  name: "Tabs",
  category: "Navigation",
  description: "A tabbed view in which one tab at a time shows its panel.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/tabs/tabs.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/tabs/tab-view.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/tabs/BaseTabs.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "string | number | undefined", required: false },
        { name: "selectOnFocus", type: "boolean", default: "false", required: false },
        { name: "tabindex", type: "number", default: "0", required: false },
        { name: "showNavigators", type: "boolean", default: "true", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "activeIndex", type: "number | undefined", required: false },
        { name: "tabIndex", type: "number | undefined", default: "0", required: false },
        { name: "scrollable", type: "boolean | undefined", default: "false", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "tabClose",
          frameworkName: "onTabClose",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, index } after a tab closes.",
        },
        {
          semanticId: "tabChange",
          frameworkName: "onTabChange",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, index }.",
        },
        {
          semanticId: "beforeTabClose",
          frameworkName: "onBeforeTabClose",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, index }; return false to cancel.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "String | Number", default: "undefined", required: false },
        { name: "lazy", type: "Boolean", default: "false", required: false },
        { name: "scrollable", type: "Boolean", default: "false", required: false },
        { name: "showNavigators", type: "Boolean", default: "true", required: false },
        { name: "tabindex", type: "Number", default: "0", required: false },
        { name: "selectOnFocus", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "valueChange",
          frameworkName: "update:value",
          mechanism: "emit",
          payloadDescription: "The selected value.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["tablist", "tab", "tabpanel", "presentation"],
    verifiedAriaAttributes: ["aria-selected", "aria-disabled", "aria-label"],
  },
  style: { componentName: "tabs" },
};
