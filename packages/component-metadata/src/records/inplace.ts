import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289, updated for #259):
 * - Angular: packages/ng/src/inplace/inplace.ts
 * - React: packages/react/src/inplace/inplace.tsx
 * - Vue: packages/vue/src/inplace/BaseInplace.ts, packages/vue/src/inplace/Inplace.vue
 *
 * All three frameworks declare `active`, `disabled` and `preventClick`. Angular also exposes public
 * `activate()` and `deactivate()` methods; its built-in close button (`closable`, `closeIcon`,
 * `closeAriaLabel`, `closeicon` template) is omitted as intentional per ADR-112.
 * React also declares `closable`, `closeIcon`, `closeAriaLabel`, `tabIndex`, `ariaLabel`, `display`,
 * `children` (a render prop that receives a close callback), `unstyled`, `pt` and `ptOptions`,
 * and exposes `getElement()` via ref. `className` is inherited from `React.HTMLAttributes<HTMLDivElement>`.
 * Vue also declares `displayProps` and returns focus to the display element on close.
 * Angular emits `onActivate` and `onDeactivate` with the originating Event (or undefined). React calls the
 * `onOpen`, `onClose` and `onToggle` callback props. Vue emits `open`, `close` and `update:active`.
 * Accessibility: the display element sets `role="button"`, and the root sets `aria-live="polite"`, in all
 * three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const INPLACE_METADATA: ComponentMetadata = {
  name: "Inplace",
  category: "Misc",
  description: "A region that shows display content and switches to edit content on activation.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 2,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/inplace/inplace.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/inplace/inplace.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/inplace/BaseInplace.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "active", type: "boolean", default: "false", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "preventClick", type: "boolean", default: "false", required: false },
      ],
      events: [
        {
          semanticId: "open",
          frameworkName: "onActivate",
          mechanism: "output",
          payloadDescription: "The originating Event, or undefined.",
        },
        {
          semanticId: "close",
          frameworkName: "onDeactivate",
          mechanism: "output",
          payloadDescription: "The originating Event, or undefined.",
        },
      ],
    },
    react: {
      props: [
        { name: "active", type: "boolean | undefined", default: "false", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "preventClick", type: "boolean | undefined", default: "false", required: false },
        { name: "closable", type: "boolean | undefined", default: "false", required: false },
        { name: "closeIcon", type: "UIconSource | undefined", required: false },
        { name: "closeAriaLabel", type: "string | undefined", default: '"Close"', required: false },
        { name: "tabIndex", type: "number | undefined", default: "0", required: false },
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "display", type: "React.ReactNode", required: false },
        {
          name: "children",
          type: "(closeCallback: (event?: React.SyntheticEvent) => void) => React.ReactNode",
          required: false,
        },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "toggle",
          frameworkName: "onToggle",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent, value } where value is the new active state.",
        },
        {
          semanticId: "open",
          frameworkName: "onOpen",
          mechanism: "callback-prop",
          payloadDescription: "The React.SyntheticEvent that opened it, or undefined.",
        },
        {
          semanticId: "close",
          frameworkName: "onClose",
          mechanism: "callback-prop",
          payloadDescription: "The React.SyntheticEvent that closed it, or undefined.",
        },
      ],
    },
    vue: {
      props: [
        { name: "active", type: "Boolean", default: "false", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "preventClick", type: "Boolean", default: "false", required: false },
        { name: "displayProps", type: "Record<string, unknown>", required: false },
      ],
      events: [
        {
          semanticId: "open",
          frameworkName: "open",
          mechanism: "emit",
          payloadDescription: "The originating event.",
        },
        {
          semanticId: "close",
          frameworkName: "close",
          mechanism: "emit",
          payloadDescription: "The originating event.",
        },
        {
          semanticId: "activeChange",
          frameworkName: "update:active",
          mechanism: "emit",
          payloadDescription: "The new active state as a boolean.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["button"],
    verifiedAriaAttributes: ["aria-live"],
  },
  style: { componentName: "inplace" },
};
