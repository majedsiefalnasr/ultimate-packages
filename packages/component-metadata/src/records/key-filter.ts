import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/key-filter/key-filter.ts
 *
 * KeyFilter is an Angular attribute directive (`[uKeyFilter]`). Its `pattern` input is bound through the
 * alias `uKeyFilter`; `validateOnly` defaults to false. No outputs, role or aria attribute.
 * Vue ships a directive (`UKeyFilter`) and React a hook (`useKeyFilter`); neither is a component with props
 * that `drift:check` can read, so they are not recorded.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const KEY_FILTER_METADATA: ComponentMetadata = {
  name: "KeyFilter",
  category: "Misc",
  description: "A directive that limits which characters can be typed or pasted into an input.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/key-filter/key-filter.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "uKeyFilter", type: "RegExp | UKeyFilterPattern | undefined", required: false },
        { name: "validateOnly", type: "boolean", default: "false", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "keyfilter" },
};
