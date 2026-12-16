import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/scroll-top/scroll-top.ts
 * - React: packages/react/src/scroll-top/scroll-top.tsx
 * - Vue: packages/vue/src/scroll-top/BaseScrollTop.ts, packages/vue/src/scroll-top/ScrollTop.vue
 *
 * All three frameworks declare `target` (`window` or `parent`, default `window`), `threshold` (default 400),
 * `behavior` (`auto` or `smooth`, default `smooth`) and `buttonAriaLabel` (default "Scroll to top"); React
 * also declares `className`. The button shows when the scroll offset exceeds `threshold`. Angular emits the
 * `onShow` and `onHide` outputs, React calls the `onShow` and `onHide` callback props, and Vue emits `show`
 * and `hide` (`ScrollTop.vue`).
 * Accessibility: the rendered button sets `aria-label` from `buttonAriaLabel` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const SCROLL_TOP_METADATA: ComponentMetadata = {
  name: "ScrollTop",
  category: "Misc",
  description: "A floating button that appears after the user scrolls and scrolls back to the top.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/scroll-top/scroll-top.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/scroll-top/scroll-top.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/scroll-top/BaseScrollTop.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "target", type: '"window" | "parent"', default: '"window"', required: false },
        { name: "threshold", type: "number", default: "400", required: false },
        { name: "behavior", type: '"auto" | "smooth"', default: '"smooth"', required: false },
        { name: "buttonAriaLabel", type: "string", default: '"Scroll to top"', required: false },
      ],
      events: [
        {
          semanticId: "show",
          frameworkName: "onShow",
          mechanism: "output",
          payloadDescription: "No payload; emitted when the button becomes visible.",
        },
        {
          semanticId: "hide",
          frameworkName: "onHide",
          mechanism: "output",
          payloadDescription: "No payload; emitted when the button is hidden.",
        },
      ],
    },
    react: {
      props: [
        {
          name: "target",
          type: '"window" | "parent" | undefined',
          default: '"window"',
          required: false,
        },
        { name: "threshold", type: "number | undefined", default: "400", required: false },
        {
          name: "behavior",
          type: '"auto" | "smooth" | undefined',
          default: '"smooth"',
          required: false,
        },
        {
          name: "buttonAriaLabel",
          type: "string | undefined",
          default: '"Scroll to top"',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "show",
          frameworkName: "onShow",
          mechanism: "callback-prop",
          payloadDescription: "No arguments.",
        },
        {
          semanticId: "hide",
          frameworkName: "onHide",
          mechanism: "callback-prop",
          payloadDescription: "No arguments.",
        },
      ],
    },
    vue: {
      props: [
        { name: "target", type: "String", default: '"window"', required: false },
        { name: "threshold", type: "Number", default: "400", required: false },
        { name: "behavior", type: "String", default: '"smooth"', required: false },
        { name: "buttonAriaLabel", type: "String", default: '"Scroll to top"', required: false },
      ],
      events: [
        {
          semanticId: "show",
          frameworkName: "show",
          mechanism: "emit",
          payloadDescription: "No payload.",
        },
        {
          semanticId: "hide",
          frameworkName: "hide",
          mechanism: "emit",
          payloadDescription: "No payload.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-label"],
  },
  style: { componentName: "scroll-top" },
};
