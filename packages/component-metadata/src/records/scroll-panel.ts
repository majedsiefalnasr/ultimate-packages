import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #268):
 * - Angular: packages/ng/src/scroll-panel/scroll-panel.ts
 * - React: packages/react/src/scroll-panel/scroll-panel.tsx
 * - Vue: packages/vue/src/scroll-panel/BaseScrollPanel.ts, packages/vue/src/scroll-panel/ScrollPanel.vue
 *
 * All three frameworks declare `step` (default 5, the pixels scrolled per arrow-key repeat); React also
 * declares `className`, `children`, `unstyled`, `pt` and `ptOptions`, and passes other `div` attributes to
 * the root. No framework declares an event. Each exposes `scrollTop(value)` and `refresh()` as methods
 * (React also `getElement`, `getContent`, `getXBar` and `getYBar`); methods are not recorded.
 * Accessibility: both custom bars set `role="scrollbar"`, `aria-orientation`, `aria-valuenow` and
 * `aria-controls` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SCROLL_PANEL_METADATA: ComponentMetadata = {
  name: "ScrollPanel",
  category: "Container",
  description:
    "A scrollable container that replaces the native scrollbars with custom, keyboard-operable bars.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/scroll-panel/scroll-panel.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/scroll-panel/scroll-panel.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/scroll-panel/BaseScrollPanel.ts",
    },
  },
  api: {
    ng: {
      props: [{ name: "step", type: "number", default: "5", required: false }],
      events: [],
    },
    react: {
      props: [
        { name: "step", type: "number | undefined", default: "5", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [{ name: "step", type: "Number", default: "5", required: false }],
      events: [],
    },
  },
  accessibility: {
    verifiedRoles: ["scrollbar"],
    verifiedAriaAttributes: ["aria-orientation", "aria-valuenow", "aria-controls"],
  },
  style: { componentName: "scrollpanel" },
};
