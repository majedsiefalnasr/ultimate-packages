import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/style-class/style-class.ts
 *
 * StyleClass is an Angular attribute directive (`[uStyleClass]`). Its target selector input is bound
 * through the alias `uStyleClass`. No outputs, role or aria attribute.
 * Vue and React ship their own `style-class.ts`, which are not components with props that `drift:check`
 * can read, so they are not recorded.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const STYLE_CLASS_METADATA: ComponentMetadata = {
  name: "StyleClass",
  category: "Misc",
  description: "A directive that toggles CSS classes on a target element when its host is clicked.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/style-class/style-class.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "uStyleClass", type: "string | undefined", required: false },
        { name: "enterFromClass", type: "string | undefined", required: false },
        { name: "enterActiveClass", type: "string | undefined", required: false },
        { name: "enterToClass", type: "string | undefined", required: false },
        { name: "leaveFromClass", type: "string | undefined", required: false },
        { name: "leaveActiveClass", type: "string | undefined", required: false },
        { name: "leaveToClass", type: "string | undefined", required: false },
        { name: "toggleClass", type: "string | undefined", required: false },
        { name: "hideOnOutsideClick", type: "boolean", default: "false", required: false },
        { name: "hideOnEscape", type: "boolean", default: "false", required: false },
        { name: "hideOnResize", type: "boolean", default: "false", required: false },
        { name: "resizeSelector", type: "string | undefined", required: false },
      ],
      events: [],
    },
  },
  style: { componentName: "styleclass" },
};
