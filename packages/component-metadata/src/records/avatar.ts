import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/avatar/avatar.ts (UAvatar class, `input()`/`output()` signal API)
 * - React: packages/react/src/avatar/avatar.tsx (UAvatarProps interface)
 * - Vue: packages/vue/src/avatar/BaseAvatar.ts (createBaseAvatar's `props` object)
 *   and packages/vue/src/avatar/Avatar.vue (real `emits` declaration)
 *
 * Events, verified per framework: Angular's `onImageError` is an `output()`,
 * React's `onImageError` is a callback prop and Vue's `Avatar.vue` declares
 * `emits: ["error"]`. All three report a failed image load, modeled as the
 * "error" EventFact.
 *
 * Accessibility: the `aria-label` attribute is set from `ariaLabel` in all
 * three sources, and `aria-labelledby` from `ariaLabelledby` in Vue only. No
 * source sets a role.
 *
 * Deliberately not recorded: the default content slot, and the base-component
 * inputs `pt`, `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const AVATAR_METADATA: ComponentMetadata = {
  name: "Avatar",
  category: "Misc",
  description:
    "Represents a person or entity with a text label, an icon or an image; a failed image load is reported through an error event.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/avatar/avatar.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/avatar/avatar.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/avatar/BaseAvatar.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "label", type: "string | undefined", required: false },
        { name: "icon", type: "string | undefined", required: false },
        { name: "image", type: "string | undefined", required: false },
        {
          name: "size",
          type: '"normal" | "large" | "xlarge"',
          default: '"normal"',
          required: false,
        },
        { name: "shape", type: '"square" | "circle"', default: '"square"', required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "error",
          frameworkName: "onImageError",
          mechanism: "output",
          payloadDescription: "The native error Event of the image.",
        },
      ],
    },
    react: {
      props: [
        { name: "label", type: "string | undefined", required: false },
        { name: "icon", type: "string | React.ReactNode | undefined", required: false },
        { name: "image", type: "string | undefined", required: false },
        { name: "imageAlt", type: "string | undefined", required: false },
        { name: "imageFallback", type: "string | undefined", required: false },
        { name: "size", type: '"normal" | "large" | "xlarge" | undefined', required: false },
        { name: "shape", type: '"square" | "circle" | undefined', required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "error",
          frameworkName: "onImageError",
          mechanism: "callback-prop",
          payloadDescription: "React.SyntheticEvent<HTMLImageElement, Event>",
        },
      ],
    },
    vue: {
      props: [
        { name: "label", type: "String", default: "null", required: false },
        { name: "icon", type: "String", default: "null", required: false },
        { name: "image", type: "String", default: "null", required: false },
        { name: "size", type: "String", default: '"normal"', required: false },
        { name: "shape", type: "String", default: '"square"', required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "error",
          frameworkName: "error",
          mechanism: "emit",
          payloadDescription: "The native error Event of the image.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: [],
    verifiedAriaAttributes: ["aria-label", "aria-labelledby"],
  },
  style: {
    componentName: "avatar",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/avatar/avatar.ts",
      "packages/ng/src/avatar/avatar-style.ts",
    ],
  },
};
