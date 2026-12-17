import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Vue: packages/vue/src/accordion-content/BaseAccordionContent.ts, packages/vue/src/accordion-content/AccordionContent.vue
 *
 * AccordionContent exists only in Vue, as a part of the Accordion family (see the Accordion record). It declares no
 * props and no events; it reads the open state from the injected panel.
 * Accessibility: the root sets `role="region"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ACCORDION_CONTENT_METADATA: ComponentMetadata = {
  name: "AccordionContent",
  category: "Container",
  description: "The collapsible content region of an accordion panel.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/accordion-content/BaseAccordionContent.ts",
    },
  },
  api: {
    vue: {
      props: [],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["region"],
  },
  style: { componentName: "accordion" },
};
