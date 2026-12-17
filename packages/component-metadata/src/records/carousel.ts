import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/carousel/carousel.ts
 * - React: packages/react/src/carousel/carousel.tsx
 * - Vue: packages/vue/src/carousel/BaseCarousel.ts, packages/vue/src/carousel/Carousel.vue
 *
 * All three frameworks declare `value`, `numVisible` (default 1), `numScroll` (1), `circular`, `showIndicators`
 * (true), `showNavigators` (true), `autoplayInterval` (0, no autoplay) and `orientation` (`horizontal`). React and
 * Vue also declare `page` (default 0 in Vue); React declares `itemTemplate` and `className`. Page changes are
 * reported by `onPage` (Angular), `onPageChange` (React) and `page-change` (Vue); Vue also emits `update:page`.
 * Accessibility: the root sets `role="region"` and `aria-live` (`polite` while autoplay is on, otherwise `off`);
 * items set `role="group"` and `aria-hidden`; the buttons set `aria-label` (`Previous`, `Next`, `Page N`) and the
 * current indicator sets `aria-current="page"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const CAROUSEL_METADATA: ComponentMetadata = {
  name: "Carousel",
  category: "Media",
  description:
    "A region that shows a window of items with previous and next buttons, page indicators and optional autoplay.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/carousel/carousel.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/carousel/carousel.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/carousel/BaseCarousel.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "value", type: "T[]", default: "[]", required: false },
        { name: "numVisible", type: "number", default: "1", required: false },
        { name: "numScroll", type: "number", default: "1", required: false },
        { name: "circular", type: "boolean", default: "false", required: false },
        { name: "showIndicators", type: "boolean", default: "true", required: false },
        { name: "showNavigators", type: "boolean", default: "true", required: false },
        { name: "autoplayInterval", type: "number", default: "0", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          required: false,
        },
      ],
      events: [
        {
          semanticId: "page",
          frameworkName: "onPage",
          mechanism: "output",
          payloadDescription: "{ page } with the new page index.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "T[]", required: false },
        {
          name: "itemTemplate",
          type: "(item: T, index: number) => React.ReactNode",
          required: false,
        },
        { name: "numVisible", type: "number | undefined", default: "1", required: false },
        { name: "numScroll", type: "number | undefined", default: "1", required: false },
        { name: "circular", type: "boolean | undefined", default: "false", required: false },
        { name: "showIndicators", type: "boolean | undefined", default: "true", required: false },
        { name: "showNavigators", type: "boolean | undefined", default: "true", required: false },
        { name: "autoplayInterval", type: "number | undefined", default: "0", required: false },
        {
          name: "orientation",
          type: '"horizontal" | "vertical" | undefined',
          default: '"horizontal"',
          required: false,
        },
        { name: "page", type: "number | undefined", required: false },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "page",
          frameworkName: "onPageChange",
          mechanism: "callback-prop",
          payloadDescription: "{ page } with the new page index.",
        },
      ],
    },
    vue: {
      props: [
        { name: "value", type: "Array", default: "[]", required: false },
        { name: "page", type: "Number", default: "0", required: false },
        { name: "numVisible", type: "Number", default: "1", required: false },
        { name: "numScroll", type: "Number", default: "1", required: false },
        { name: "circular", type: "Boolean", default: "false", required: false },
        { name: "showIndicators", type: "Boolean", default: "true", required: false },
        { name: "showNavigators", type: "Boolean", default: "true", required: false },
        { name: "autoplayInterval", type: "Number", default: "0", required: false },
        { name: "orientation", type: "String", default: '"horizontal"', required: false },
      ],
      events: [
        {
          semanticId: "pageUpdate",
          frameworkName: "update:page",
          mechanism: "emit",
          payloadDescription: "The new page index.",
        },
        {
          semanticId: "page",
          frameworkName: "page-change",
          mechanism: "emit",
          payloadDescription: "{ page } with the new page index.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["region", "group"],
    verifiedAriaAttributes: ["aria-live", "aria-hidden", "aria-label", "aria-current"],
  },
  style: { componentName: "carousel" },
};
