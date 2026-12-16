import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Vue: packages/vue/src/inline-message/BaseInlineMessage.ts, packages/vue/src/inline-message/InlineMessage.vue
 *
 * InlineMessage exists only in Vue. It declares `severity` (default `error`) and `icon`, and emits no event.
 * Accessibility: the root sets `role="alert"` and `aria-live` in the Vue source.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INLINE_MESSAGE_METADATA: ComponentMetadata = {
  name: "InlineMessage",
  category: "Misc",
  description: "A compact message with a severity icon, shown next to the field it describes.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/inline-message/BaseInlineMessage.ts",
    },
  },
  api: {
    vue: {
      props: [
        { name: "severity", type: "String", default: '"error"', required: false },
        { name: "icon", type: "String", required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["alert"],
    verifiedAriaAttributes: ["aria-live"],
  },
  style: { componentName: "inlinemessage" },
};
