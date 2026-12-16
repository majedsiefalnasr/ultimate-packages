import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/rating/rating.ts
 * - React: packages/react/src/rating/rating.tsx
 * - Vue: packages/vue/src/rating/BaseRating.ts, packages/vue/src/rating/Rating.vue, packages/vue/src/rating/rating-icons.ts
 *
 * All three frameworks declare `stars` (default 5), `readonly` or `readOnly`, `invalid`, `name`, `onIcon` and
 * `offIcon`. The value comes from the base editable holder in Angular and Vue, which is not recorded; React
 * declares `value`. Angular emits `onRate` (also `onFocus` and `onBlur`, native passthrough outputs that are not
 * recorded), React calls the `onChange` callback prop, and Vue emits `rate` (`Rating.vue`). React's `onIcon`
 * and `onIconProps` props are not recorded: `drift:check` reads every React `on*` member as an event, so they
 * are listed in `scripts/drift-exclusions.json`.
 * Accessibility: Angular and React stars set `aria-label`, `aria-invalid` and `aria-hidden` on icons; React
 * stars also set `role="radio"` and `aria-checked`; Vue sets `role="group"`, `aria-labelledby`, per-star
 * `aria-label`, `aria-invalid` and `aria-hidden`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const RATING_METADATA: ComponentMetadata = {
  name: "Rating",
  category: "Form",
  description: "A row of stars that selects a whole-number rating.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/rating/rating.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/rating/rating.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/rating/BaseRating.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "readonly", type: "boolean", default: "false", required: false },
        { name: "stars", type: "number", default: "5", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "required", type: "boolean", default: "false", required: false },
        { name: "invalid", type: "boolean", default: "false", required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
        { name: "iconOnClass", type: "string | undefined", required: false },
        { name: "iconOnStyle", type: "Record<string, string> | null | undefined", required: false },
        { name: "iconOffClass", type: "string | undefined", required: false },
        {
          name: "iconOffStyle",
          type: "Record<string, string> | null | undefined",
          required: false,
        },
      ],
      events: [
        {
          semanticId: "rate",
          frameworkName: "onRate",
          mechanism: "output",
          payloadDescription: "{ originalEvent, value } with the chosen star count.",
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "number | null | undefined", default: "null", required: false },
        { name: "stars", type: "number | undefined", default: "5", required: false },
        { name: "readOnly", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "invalid", type: "boolean | undefined", default: "false", required: false },
        { name: "cancel", type: "boolean | undefined", default: "false", required: false },
        { name: "name", type: "string | undefined", required: false },
        { name: "offIcon", type: "URatingIcon | undefined", required: false },
        { name: "cancelIcon", type: "URatingIcon | undefined", required: false },
        { name: "offIconProps", type: "URatingIconProps | undefined", required: false },
        { name: "cancelIconProps", type: "URatingIconProps | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A URatingChangeEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "stars", type: "Number", default: "5", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "invalid", type: "Boolean", default: "false", required: false },
        { name: "name", type: "String", default: "null", required: false },
        { name: "onIcon", type: "String", default: "undefined", required: false },
        { name: "offIcon", type: "String", default: "undefined", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
      ],
      events: [
        {
          semanticId: "rate",
          frameworkName: "rate",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, value } with the chosen star count.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["radio", "group"],
    verifiedAriaAttributes: [
      "aria-label",
      "aria-invalid",
      "aria-hidden",
      "aria-checked",
      "aria-labelledby",
    ],
  },
  style: { componentName: "rating" },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/rating/rating.ts",
      "packages/ng/src/rating/rating-style.ts",
    ],
  },
};
