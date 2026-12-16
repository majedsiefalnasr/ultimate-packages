import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/input-group/input-group.ts
 * - Vue: packages/vue/src/input-group/BaseInputGroup.ts, packages/vue/src/input-group/InputGroup.vue
 *
 * The Angular `UInputGroup` root declares no prop, but its file also declares `UInputGroupAddon`, whose
 * `inlineStyle` input is recorded here because `drift:check` reads the whole file. Vue declares no props. No framework declares an event or sets a role or
 * aria attribute. React (`packages/react/src/input-group/input-group.tsx`) is deliberately not recorded:
 * that file exports two `*Props` types (`UInputGroupProps`, `UInputGroupAddonProps`) and `drift:check`
 * accepts exactly one per file.
 * The InputGroupAddon sub-part (Angular `UInputGroupAddon` with the `inlineStyle` input; React
 * `UInputGroupAddon`; Vue `BaseInputGroupAddon.ts`, `InputGroupAddon.vue`) belongs to this family and is
 * not recorded separately.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPUT_GROUP_METADATA: ComponentMetadata = {
  name: "InputGroup",
  category: "Form",
  description: "A wrapper that joins inputs, buttons and addons into one visual group.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/input-group/input-group.ts" },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/input-group/BaseInputGroup.ts",
    },
  },
  api: {
    ng: {
      props: [
        {
          name: "inlineStyle",
          type: "Record<string, unknown> | null | undefined",
          required: false,
        },
      ],
      events: [],
    },
    vue: {
      props: [],
      events: [],
    },
  },
  style: { componentName: "inputgroup" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/input-group/input-group.ts",
      "packages/ng/src/input-group/input-group-style.ts",
    ],
  },
};
