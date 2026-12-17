import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/block-ui/block-ui.ts
 * - React: packages/react/src/block-ui/block-ui.tsx
 * - Vue: packages/vue/src/block-ui/BaseBlockUI.ts, packages/vue/src/block-ui/BlockUI.vue
 *
 * All three frameworks declare `blocked`, `autoZIndex` (default true), `baseZIndex` (default 0) and
 * `fullScreen`; Angular also declares `target`, and React declares `children`, `template`, `unstyled`,
 * `pt` and `ptOptions`. Angular emits the `onBlocked` and `onUnblocked` outputs, React calls the
 * `onBlocked` and `onUnblocked` callback props, and Vue emits `blocked` and `unblocked` (`BlockUI.vue`).
 * Accessibility: the root sets `aria-busy` from `blocked` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const BLOCK_UI_METADATA: ComponentMetadata = {
  name: "BlockUI",
  category: "Misc",
  description:
    "A mask that blocks interaction with a region, or the whole screen, while it is busy.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/block-ui/block-ui.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/block-ui/block-ui.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/block-ui/BaseBlockUI.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "blocked", type: "boolean", default: "false", required: false },
        { name: "autoZIndex", type: "boolean", default: "true", required: false },
        { name: "baseZIndex", type: "number", default: "0", required: false },
        { name: "fullScreen", type: "boolean", default: "false", required: false },
        { name: "target", type: "UBlockableUI | null | undefined", required: false },
      ],
      events: [
        {
          semanticId: "blocked",
          frameworkName: "onBlocked",
          mechanism: "output",
          payloadDescription: "No payload.",
        },
        {
          semanticId: "unblocked",
          frameworkName: "onUnblocked",
          mechanism: "output",
          payloadDescription: "No payload.",
        },
      ],
    },
    react: {
      props: [
        { name: "blocked", type: "boolean | undefined", default: "false", required: false },
        { name: "autoZIndex", type: "boolean | undefined", default: "true", required: false },
        { name: "baseZIndex", type: "number | undefined", default: "0", required: false },
        { name: "fullScreen", type: "boolean | undefined", default: "false", required: false },
        { name: "children", type: "React.ReactNode", required: false },
        {
          name: "template",
          type: "React.ReactNode | ((props: UBlockUIProps) => React.ReactNode) | undefined",
          required: false,
        },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "blocked",
          frameworkName: "onBlocked",
          mechanism: "callback-prop",
          payloadDescription: "No arguments.",
        },
        {
          semanticId: "unblocked",
          frameworkName: "onUnblocked",
          mechanism: "callback-prop",
          payloadDescription: "No arguments.",
        },
      ],
    },
    vue: {
      props: [
        { name: "blocked", type: "Boolean", default: "false", required: false },
        { name: "fullScreen", type: "Boolean", default: "false", required: false },
        { name: "baseZIndex", type: "Number", default: "0", required: false },
        { name: "autoZIndex", type: "Boolean", default: "true", required: false },
      ],
      events: [
        {
          semanticId: "blocked",
          frameworkName: "blocked",
          mechanism: "emit",
          payloadDescription: "No payload.",
        },
        {
          semanticId: "unblocked",
          frameworkName: "unblocked",
          mechanism: "emit",
          payloadDescription: "No payload.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-busy"],
  },
  style: { componentName: "blockui" },
};
