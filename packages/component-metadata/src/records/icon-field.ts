import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/icon-field/icon-field.ts
 * - Vue: packages/vue/src/icon-field/BaseIconField.ts, packages/vue/src/icon-field/IconField.vue
 *
 * Angular declares `iconPosition` (`left` or `right`, default `left`); Vue declares no props. No framework
 * declares an event. React (`packages/react/src/icon-field/icon-field.tsx`) is deliberately not recorded:
 * that file exports two `*Props` types (`UIconFieldProps`, `UInputIconProps`) and `drift:check` accepts
 * exactly one per file.
 * The companion InputIcon sub-part (`BaseInputIcon.ts`, `InputIcon.vue`) belongs to this family; it sets
 * `aria-hidden` on its own element, which is not recorded as an IconField root fact.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ICON_FIELD_METADATA: ComponentMetadata = {
  name: "IconField",
  category: "Form",
  description: "A wrapper that positions an icon inside an input, on the left or the right.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/icon-field/icon-field.ts" },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/icon-field/BaseIconField.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "iconPosition", type: '"left" | "right"', default: '"left"', required: false },
      ],
      events: [],
    },
    vue: {
      props: [],
      events: [],
    },
  },
  style: { componentName: "iconfield" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/icon-field/icon-field.ts",
      "packages/ng/src/icon-field/icon-field-style.ts",
    ],
  },
};
