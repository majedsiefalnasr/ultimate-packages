import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #274, updated from #289):
 * - Angular: packages/ng/src/terminal/terminal.ts
 * - React: packages/react/src/terminal/terminal.tsx
 * - Vue: packages/vue/src/terminal/BaseTerminal.ts, packages/vue/src/terminal/Terminal.vue
 *
 * All three frameworks declare `welcomeMessage` and `prompt` (default "$"); Angular also declares
 * `autofocus` (default false); React also declares `className`, `unstyled`, `pt` and `ptOptions`.
 * No framework declares an event; Vue also ships `terminal-event-bus.ts`, which is not recorded.
 * Accessibility: the command response element sets `aria-live="polite"` in all three sources.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const TERMINAL_METADATA: ComponentMetadata = {
  name: "Terminal",
  category: "Misc",
  description:
    "A command-line style surface that shows a prompt and the responses to entered commands.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/terminal/terminal.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/terminal/terminal.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/terminal/BaseTerminal.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "welcomeMessage", type: "string | undefined", required: false },
        { name: "prompt", type: "string", default: '"$"', required: false },
        { name: "autofocus", type: "boolean", default: "false", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "welcomeMessage", type: "string | undefined", required: false },
        { name: "prompt", type: "string | undefined", default: '"$"', required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [
        { name: "welcomeMessage", type: "String", default: "undefined", required: false },
        { name: "prompt", type: "String", default: '"$"', required: false },
      ],
      events: [],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-live"],
  },
  style: { componentName: "terminal" },
};
