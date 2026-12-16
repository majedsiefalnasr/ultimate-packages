import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/chip/chip.ts
 * - React: packages/react/src/chip/chip.tsx
 * - Vue: packages/vue/src/chip/BaseChip.ts, packages/vue/src/chip/Chip.vue
 *
 * Angular declares `label`, `icon`, `image`, `alt`, `disabled`, `removable`, `removeAriaLabel`, `removeIcon`
 * and the outputs `onRemove` and `onImageError`. React declares the same props, a `template` prop, the
 * callback props `onRemove` and `onImageError`, and `unstyled`, `pt` and `ptOptions`. Vue declares the same
 * eight props and emits `remove` and `imageError` (`Chip.vue`).
 * Accessibility: the root sets `aria-label` from `label`, and the remove control is a `role="button"` element
 * with `aria-label` from `removeAriaLabel`, in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const CHIP_METADATA: ComponentMetadata = {
  name: "Chip",
  category: "Misc",
  description: "A compact element that shows a label, icon or image and can be removed.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/chip/chip.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/chip/chip.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/chip/BaseChip.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "label", type: "string | undefined", required: false },
        { name: "icon", type: "string | undefined", required: false },
        { name: "image", type: "string | undefined", required: false },
        { name: "alt", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "removable", type: "boolean", default: "false", required: false },
        { name: "removeAriaLabel", type: "string", default: '"Remove"', required: false },
        { name: "removeIcon", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "remove",
          frameworkName: "onRemove",
          mechanism: "output",
          payloadDescription: "The native MouseEvent of the remove click.",
        },
        {
          semanticId: "imageError",
          frameworkName: "onImageError",
          mechanism: "output",
          payloadDescription: "The native error Event of the image.",
        },
      ],
    },
    react: {
      props: [
        { name: "label", type: "string | undefined", required: false },
        { name: "icon", type: "string | undefined", required: false },
        { name: "image", type: "string | undefined", required: false },
        { name: "alt", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", required: false },
        { name: "removable", type: "boolean | undefined", required: false },
        {
          name: "removeAriaLabel",
          type: "string | undefined",
          default: '"Remove"',
          required: false,
        },
        { name: "removeIcon", type: "string | React.ReactNode | undefined", required: false },
        {
          name: "template",
          type: "React.ReactNode | ((props: UChipProps) => React.ReactNode) | undefined",
          required: false,
        },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "remove",
          frameworkName: "onRemove",
          mechanism: "callback-prop",
          payloadDescription: "React.MouseEvent | React.KeyboardEvent",
        },
        {
          semanticId: "imageError",
          frameworkName: "onImageError",
          mechanism: "callback-prop",
          payloadDescription: "React.SyntheticEvent<HTMLImageElement>",
        },
      ],
    },
    vue: {
      props: [
        { name: "label", type: "String | Number", default: "null", required: false },
        { name: "icon", type: "String", default: "null", required: false },
        { name: "image", type: "String", default: "null", required: false },
        { name: "alt", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "removable", type: "Boolean", default: "false", required: false },
        { name: "removeAriaLabel", type: "String", default: '"Remove"', required: false },
        { name: "removeIcon", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "remove",
          frameworkName: "remove",
          mechanism: "emit",
          payloadDescription: "The native event that triggered the removal.",
        },
        {
          semanticId: "imageError",
          frameworkName: "imageError",
          mechanism: "emit",
          payloadDescription: "The native error Event of the image.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["button"],
    verifiedAriaAttributes: ["aria-label"],
  },
  style: { componentName: "chip" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: ["packages/ng/src/chip/chip.ts", "packages/ng/src/chip/chip-style.ts"],
  },
};
