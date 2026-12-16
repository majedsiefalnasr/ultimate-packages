import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/animate-on-scroll/animate-on-scroll.ts
 *
 * AnimateOnScroll is an Angular attribute directive (`[uAnimateOnScroll]`) declaring `enterClass`,
 * `leaveClass`, `root`, `rootMargin`, `threshold` (default 0.5) and `once` (default false). No outputs, role
 * or aria attribute. Vue ships `animateOnScrollDirective` (`packages/vue/src/animate-on-scroll/animate-on-scroll.ts`),
 * which is not recorded. React has no AnimateOnScroll.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const ANIMATE_ON_SCROLL_METADATA: ComponentMetadata = {
  name: "AnimateOnScroll",
  category: "Misc",
  description:
    "A directive that adds or removes CSS classes when its host enters or leaves the viewport.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/animate-on-scroll/animate-on-scroll.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "enterClass", type: "string | undefined", required: false },
        { name: "leaveClass", type: "string | undefined", required: false },
        { name: "root", type: "HTMLElement | null", default: "null", required: false },
        { name: "rootMargin", type: "string | undefined", required: false },
        { name: "threshold", type: "number", default: "0.5", required: false },
        { name: "once", type: "boolean", default: "false", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "animateonscroll" },
};
