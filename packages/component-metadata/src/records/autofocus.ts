import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/autofocus/auto-focus.ts
 *
 * AutoFocus is an Angular attribute directive (`[uAutoFocus]`). Its only input is bound through the alias
 * `uAutoFocus` and defaults to false. No outputs, role or aria attribute. React and Vue have no AutoFocus.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const AUTO_FOCUS_METADATA: ComponentMetadata = {
  name: "AutoFocus",
  category: "Misc",
  description: "A directive that moves focus to its host element when it renders.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/autofocus/auto-focus.ts" },
  },
  api: {
    ng: {
      props: [{ name: "uAutoFocus", type: "boolean", default: "false", required: false }],
      events: [],
    },
  },
  style: { componentName: "autofocus" },
};
