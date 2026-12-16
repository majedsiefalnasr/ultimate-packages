import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/toolbar/toolbar.ts
 * - React: packages/react/src/toolbar/toolbar.tsx
 * - Vue: packages/vue/src/toolbar/BaseToolbar.ts, packages/vue/src/toolbar/Toolbar.vue
 *
 * Angular declares `ariaLabelledBy` and takes the regions as `start`, `center` and `end` templates. React
 * declares `ariaLabelledBy`, the `start`, `center` and `end` regions, `children`, `className`, `style`,
 * `unstyled`, `pt` and `ptOptions`. Vue declares `ariaLabelledby` (lower-case b) and takes the regions as
 * slots. No framework declares an event.
 * Accessibility: the root sets `role="toolbar"` and `aria-labelledby` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TOOLBAR_METADATA: ComponentMetadata = {
  name: "Toolbar",
  category: "Container",
  description: "A container that arranges content in start, center and end regions.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/toolbar/toolbar.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/toolbar/toolbar.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/toolbar/BaseToolbar.ts" },
  },
  api: {
    ng: {
      props: [{ name: "ariaLabelledBy", type: "string | undefined", required: false }],
      events: [],
    },
    react: {
      props: [
        { name: "ariaLabelledBy", type: "string | undefined", required: false },
        { name: "start", type: "UToolbarRegion | undefined", required: false },
        { name: "center", type: "UToolbarRegion | undefined", required: false },
        { name: "end", type: "UToolbarRegion | undefined", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "style", type: "React.CSSProperties | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [{ name: "ariaLabelledby", type: "String", default: "null", required: false }],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["toolbar"],
    verifiedAriaAttributes: ["aria-labelledby"],
  },
  style: { componentName: "toolbar" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/toolbar/toolbar.ts",
      "packages/ng/src/toolbar/toolbar-style.ts",
    ],
  },
};
