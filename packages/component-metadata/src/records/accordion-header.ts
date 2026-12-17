import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Vue: packages/vue/src/accordion-header/BaseAccordionHeader.ts, packages/vue/src/accordion-header/AccordionHeader.vue
 *
 * AccordionHeader exists only in Vue, as a part of the Accordion family (see the Accordion record). It declares no
 * props and no events; it reads the open and disabled state from the injected panel.
 * Accessibility: the root sets `role="button"`, `aria-expanded` and `aria-disabled`; the toggle icon sets
 * `aria-hidden`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ACCORDION_HEADER_METADATA: ComponentMetadata = {
  name: "AccordionHeader",
  category: "Container",
  description: "The clickable header of an accordion panel that toggles its content.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/accordion-header/BaseAccordionHeader.ts",
    },
  },
  api: {
    vue: {
      props: [],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["button"],
    verifiedAriaAttributes: ["aria-expanded", "aria-disabled", "aria-hidden"],
  },
  style: { componentName: "accordion" },
};
