import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/image-compare/image-compare.ts
 * - Vue: packages/vue/src/image-compare/BaseImageCompare.ts, packages/vue/src/image-compare/ImageCompare.vue
 *
 * ImageCompare has no React implementation. Angular and Vue declare `tabindex`, `ariaLabelledby` and
 * `ariaLabel`; Vue defaults `tabindex` to 0. Neither framework declares an event.
 * Accessibility: the root sets `aria-label` and `aria-labelledby` in both sources.
 * Pass-through sections: Angular `host`, `root` and `slider`; Vue `root` and `slider`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const IMAGE_COMPARE_METADATA: ComponentMetadata = {
  name: "ImageCompare",
  category: "Media",
  description:
    "Two images stacked with a slider that reveals more of one or the other, with direction-aware clipping.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/image-compare/image-compare.ts",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/image-compare/BaseImageCompare.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "tabindex", type: "number | undefined", required: false },
        { name: "ariaLabelledby", type: "string | undefined", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "tabindex", type: "Number", default: "0", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-label", "aria-labelledby"],
  },
  style: { componentName: "imagecompare" },
};
