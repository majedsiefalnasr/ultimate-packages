import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/galleria/galleria.ts
 * - React: packages/react/src/galleria/galleria.tsx
 * - Vue: packages/vue/src/galleria/BaseGalleria.ts, packages/vue/src/galleria/Galleria.vue
 *
 * The Vue file `GalleriaContent.vue` is an internal part of the family; its props are not recorded.
 * All three frameworks declare `value`, `activeIndex` (default 0), `showItemNavigators` (true), `showThumbnails`
 * (true), `circular`, `autoplayInterval` (0, no autoplay) and `fullScreen`. React also declares `itemTemplate`,
 * `thumbnailTemplate`, `fullScreenActive` and `className`; Vue also declares `fullScreenActive`. The active index
 * is reported by `activeIndexChange` (Angular), `onActiveIndexChange` (React) and `update:activeIndex` (Vue); React
 * and Vue also report the full-screen state with `onFullScreenActiveChange` and `update:fullScreenActive`.
 * Accessibility: the root sets `role="region"`; the full-screen mask sets `role="dialog"`; the buttons set
 * `aria-label` (`Close`, `Previous`, `Next`); thumbnails set `role="button"` and `aria-current`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const GALLERIA_METADATA: ComponentMetadata = {
  name: "Galleria",
  category: "Media",
  description:
    "An item viewer with thumbnails, previous and next buttons, autoplay and an optional full-screen overlay.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/galleria/galleria.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/galleria/galleria.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/galleria/BaseGalleria.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "T[]", default: "[]", required: false },
        { name: "activeIndex", type: "number", default: "0", required: false },
        { name: "showItemNavigators", type: "boolean", default: "true", required: false },
        { name: "showThumbnails", type: "boolean", default: "true", required: false },
        { name: "circular", type: "boolean", default: "false", required: false },
        { name: "autoplayInterval", type: "number", default: "0", required: false },
        { name: "fullScreen", type: "boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "activeIndexChange",
          frameworkName: "activeIndexChange",
          mechanism: "output",
          payloadDescription: "The new active index.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T[]", required: false },
        { name: "activeIndex", type: "number | undefined", required: false },
        { name: "itemTemplate", type: "(item: T) => React.ReactNode", required: false },
        {
          name: "thumbnailTemplate",
          type: "((item: T) => React.ReactNode) | undefined",
          required: false,
        },
        {
          name: "showItemNavigators",
          type: "boolean | undefined",
          default: "true",
          required: false,
        },
        { name: "showThumbnails", type: "boolean | undefined", default: "true", required: false },
        { name: "circular", type: "boolean | undefined", default: "false", required: false },
        { name: "autoplayInterval", type: "number | undefined", default: "0", required: false },
        { name: "fullScreen", type: "boolean | undefined", default: "false", required: false },
        { name: "fullScreenActive", type: "boolean | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "activeIndexChange",
          frameworkName: "onActiveIndexChange",
          mechanism: "callback-prop",
          payloadDescription: "The new active index.",
        },
        {
          semanticId: "fullScreenActiveChange",
          frameworkName: "onFullScreenActiveChange",
          mechanism: "callback-prop",
          payloadDescription: "Whether the overlay is active.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "Array", default: "[]", required: false },
        { name: "activeIndex", type: "Number", default: "0", required: false },
        { name: "showItemNavigators", type: "Boolean", default: "true", required: false },
        { name: "showThumbnails", type: "Boolean", default: "true", required: false },
        { name: "circular", type: "Boolean", default: "false", required: false },
        { name: "autoplayInterval", type: "Number", default: "0", required: false },
        { name: "fullScreen", type: "Boolean", default: "false", required: false },
        { name: "fullScreenActive", type: "Boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "activeIndexChange",
          frameworkName: "update:activeIndex",
          mechanism: "emit",
          payloadDescription: "The new active index.",
        },
        {
          semanticId: "fullScreenActiveChange",
          frameworkName: "update:fullScreenActive",
          mechanism: "emit",
          payloadDescription: "Whether the overlay is active.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["region", "dialog", "button"],
    verifiedAriaAttributes: ["aria-label", "aria-current"],
  },
  style: { componentName: "galleria" },
};
