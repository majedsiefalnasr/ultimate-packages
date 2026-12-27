import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #261):
 * - Angular: packages/ng/src/message/message.ts
 * - React: packages/react/src/message/message.tsx
 * - Vue: packages/vue/src/message/BaseMessage.ts, packages/vue/src/message/Message.vue
 *
 * All three frameworks declare `severity` (default `info`), `closable`, `icon`, `closeIcon`, `life` and
 * `closeAriaLabel` (default "Close"). Angular also declares `text` and `escape` (default `true`); React also
 * declares `text`, `content`, `children`, `className`, `unstyled`, `pt` and `ptOptions`.
 * Angular emits the `onClose` output, React calls the `onClose` callback prop, and Vue emits `close` (`Message.vue`).
 * Accessibility: Angular and React set `role="alert"` and `aria-live="polite"` (React also sets `aria-atomic="true"`);
 * Vue sets `role="alert"`, `aria-live="assertive"` and `aria-atomic="true"`. The close button sets `aria-label` from
 * `closeAriaLabel`, and icons set `aria-hidden`, in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const MESSAGE_METADATA: ComponentMetadata = {
  name: "Message",
  category: "Misc",
  description: "An inline message with a severity, an optional icon and an optional close button.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/message/message.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/message/message.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/message/BaseMessage.ts" },
  },
  api: {
    ng: {
      props: [
        {
          name: "severity",
          type: '"success" | "info" | "warn" | "error" | "secondary" | "contrast"',
          default: '"info"',
          required: false,
        },
        { name: "text", type: "string | undefined", required: false },
        { name: "escape", type: "boolean", default: "true", required: false },
        { name: "closable", type: "boolean", default: "false", required: false },
        { name: "icon", type: "string | undefined", required: false },
        { name: "closeIcon", type: "string | undefined", required: false },
        { name: "life", type: "number | undefined", required: false },
        { name: "closeAriaLabel", type: "string", default: '"Close"', required: false },
      ],
      events: [
        {
          semanticId: "close",
          frameworkName: "onClose",
          mechanism: "output",
          payloadDescription: "{ originalEvent } with the native Event.",
        },
      ],
    },
    react: {
      props: [
        {
          name: "severity",
          type: '"success" | "info" | "warn" | "error" | "secondary" | "contrast" | undefined',
          default: '"info"',
          required: false,
        },
        { name: "closable", type: "boolean | undefined", default: "false", required: false },
        { name: "icon", type: "React.ReactNode", required: false },
        { name: "closeIcon", type: "React.ReactNode", required: false },
        { name: "life", type: "number | undefined", required: false },
        { name: "closeAriaLabel", type: "string | undefined", default: '"Close"', required: false },
        { name: "text", type: "React.ReactNode", required: false },
        {
          name: "content",
          type: "React.ReactNode | ((props: UMessageProps) => React.ReactNode)",
          required: false,
        },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "close",
          frameworkName: "onClose",
          mechanism: "callback-prop",
          payloadDescription: "{ originalEvent } with the React.SyntheticEvent.",
        },
      ],
    },
    vue: {
      props: [
        { name: "severity", type: "String", default: '"info"', required: false },
        { name: "closable", type: "Boolean", default: "false", required: false },
        { name: "life", type: "Number", default: "null", required: false },
        { name: "icon", type: "String", default: "undefined", required: false },
        { name: "closeIcon", type: "String", default: "undefined", required: false },
        { name: "closeAriaLabel", type: "String", default: '"Close"', required: false },
      ],
      events: [
        {
          semanticId: "close",
          frameworkName: "close",
          mechanism: "emit",
          payloadDescription: "{ originalEvent } with the native event.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["alert"],
    verifiedAriaAttributes: ["aria-live", "aria-atomic", "aria-label", "aria-hidden"],
  },
  style: { componentName: "message" },
};
