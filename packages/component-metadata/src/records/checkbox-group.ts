import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Vue: packages/vue/src/checkbox-group/BaseCheckboxGroup.ts, packages/vue/src/checkbox-group/CheckboxGroup.vue
 *
 * CheckboxGroup exists only in Vue, as a part of the Checkbox family (see the Checkbox record). It declares `name`
 * and `invalid` and no events, and provides itself to the checkboxes inside it.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const CHECKBOX_GROUP_METADATA: ComponentMetadata = {
  name: "CheckboxGroup",
  category: "Form",
  description: "A group that shares a name and invalid state with the checkboxes inside it.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/checkbox-group/BaseCheckboxGroup.ts",
    },
  },
  api: {
    vue: {
      props: [
        { name: "name", type: "String", default: "undefined", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "checkboxgroup" },
};
