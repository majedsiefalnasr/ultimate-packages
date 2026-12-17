import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Vue: packages/vue/src/accordion-panel/BaseAccordionPanel.ts, packages/vue/src/accordion-panel/AccordionPanel.vue
 *
 * AccordionPanel exists only in Vue, as a part of the Accordion family (see the Accordion record). It declares
 * `value` and `disabled` and no events, and provides itself to its header and content.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ACCORDION_PANEL_METADATA: ComponentMetadata = {
  name: "AccordionPanel",
  category: "Container",
  description: "One panel of an accordion, holding a header and its content.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/accordion-panel/BaseAccordionPanel.ts",
    },
  },
  api: {
    vue: {
      props: [
        { name: "value", type: "String | Number", default: "undefined", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "accordion" },
};
