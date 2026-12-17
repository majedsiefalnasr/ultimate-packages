import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/image/image.ts
 * - React: packages/react/src/image/image.tsx
 * - Vue: packages/vue/src/image/BaseImage.ts, packages/vue/src/image/Image.vue
 *
 * All three frameworks declare `src`, `alt`, `width`, `height` and `preview` (default false); React also declares
 * `className`. Angular emits `onShow`, `onHide` and `onImageError`, React calls the same callback props and Vue
 * emits `show`, `hide` and `imageError`.
 * Accessibility: the preview dialog sets `role="dialog"` and `aria-modal`, and its controls set `aria-label`
 * in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const IMAGE_METADATA: ComponentMetadata = {
  name: "Image",
  category: "Media",
  description: "An image that can open in a full-screen preview with zoom and rotate controls.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/image/image.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/image/image.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/image/BaseImage.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "src", type: "string | undefined", required: false },
        { name: "alt", type: "string | undefined", required: false },
        { name: "width", type: "string | undefined", required: false },
        { name: "height", type: "string | undefined", required: false },
        { name: "preview", type: "boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "output" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "output" },
        {
          semanticId: "imageError",
          frameworkName: "onImageError",
          mechanism: "output",
          payloadDescription: "The error Event of the image.",
        },
      ],
    },
    react: {
      props: [
        { name: "src", type: "string | undefined", required: false },
        { name: "alt", type: "string | undefined", required: false },
        { name: "width", type: "string | undefined", required: false },
        { name: "height", type: "string | undefined", required: false },
        { name: "preview", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
        {
          semanticId: "imageError",
          frameworkName: "onImageError",
          mechanism: "callback-prop",
          payloadDescription: "The React error event of the image.",
        },
      ],
    },
    vue: {
      props: [
        { name: "src", type: "String", default: "null", required: false },
        { name: "alt", type: "String", default: "null", required: false },
        { name: "width", type: "String", default: "null", required: false },
        { name: "height", type: "String", default: "null", required: false },
        { name: "preview", type: "Boolean", default: "false", required: false },
      ],
      events: [
        { semanticId: "show", frameworkName: "show", mechanism: "emit" },
        { semanticId: "hide", frameworkName: "hide", mechanism: "emit" },
        {
          semanticId: "imageError",
          frameworkName: "imageError",
          mechanism: "emit",
          payloadDescription: "The error event of the image.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["dialog"],
    verifiedAriaAttributes: ["aria-modal", "aria-label"],
  },
  style: { componentName: "image" },
};
