import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/button-group/button-group.ts
 * - React: packages/react/src/button-group/button-group.tsx
 * - Vue: packages/vue/src/button-group/BaseButtonGroup.ts, packages/vue/src/button-group/ButtonGroup.vue
 *
 * Angular and Vue declare no props. React declares `children` and `className`. No framework declares an event.
 * Accessibility: the root sets `role="group"` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const BUTTON_GROUP_METADATA: ComponentMetadata = {
  name: "ButtonGroup",
  category: "Misc",
  description: "A wrapper that visually joins adjacent buttons into one group.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/button-group/button-group.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/button-group/button-group.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/button-group/BaseButtonGroup.ts",
    },
  },
  api: {
    ng: {
      props: [],
      events: [],
    },
    react: {
      props: [
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["group"],
  },
  style: { componentName: "button-group" },
};
