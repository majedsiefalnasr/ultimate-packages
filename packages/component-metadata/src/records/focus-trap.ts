import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #257):
 * - Angular: packages/ng-core/src/focus-trap/focus-trap.ts (`UFocusTrap` `@Directive`, selector `[uFocusTrap]`)
 * - React: packages/react-core/src/focus-trap/focus-trap.tsx (`FocusTrap` component via `forwardRef`)
 * - Vue: packages/vue-core/src/focus-trap/focus-trap.ts (`focusTrapDirective`, `FocusTrapBindingValue`)
 *
 * FocusTrap is implemented in the framework core packages (`@ultimate/*-core`). Angular traps focus
 * with `keydown.tab`/`keydown.shift.tab` host listeners plus two hidden sentinel spans that redirect
 * outside focus back into the host. React renders two hidden sentinel spans with `forwardRef`
 * exposing `{ props, getInk, getTarget }`. Vue is a custom directive using two hidden sentinel
 * spans, a `MutationObserver` for focus recovery after child removal, `focusin`/`focusout`
 * callbacks, and `el.$focustrap.autoFocus()`.
 *
 * Deliberately not recorded: Prime's `pt`/`ptOptions`/`unstyled`/`dt` (working-log ruling 2026-11-20:
 * not applicable here; NG/Vue `pt`/`ptOptions` are reference defects and `unstyled`/`dt` are absent
 * across all three frameworks).
 */
export const FOCUS_TRAP_METADATA: ComponentMetadata = {
  name: "FocusTrap",
  category: "Misc",
  description:
    "Keeps keyboard focus inside a container by wrapping Tab navigation at its boundaries and redirecting outside focus back in. An attribute directive in Angular and Vue; a wrapper component in React.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng-core",
      sourcePath: "packages/ng-core/src/focus-trap/focus-trap.ts",
    },
    react: {
      packageName: "@ultimate/react-core",
      sourcePath: "packages/react-core/src/focus-trap/focus-trap.tsx",
    },
    vue: {
      packageName: "@ultimate/vue-core",
      sourcePath: "packages/vue-core/src/focus-trap/focus-trap.ts",
    },
  },
  api: {
    ng: {
      props: [
        {
          name: "uFocusTrapDisabled",
          type: "boolean",
          default: "false",
          required: false,
          description: "Disables focus trapping when true.",
        },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "children",
          type: "React.ReactNode",
          required: true,
        },
        {
          name: "autoFocus",
          type: "boolean",
          default: "false",
          required: false,
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          required: false,
        },
        {
          name: "autoFocusSelector",
          type: "string",
          default: '""',
          required: false,
        },
        {
          name: "firstFocusableSelector",
          type: "string",
          default: '""',
          required: false,
        },
        {
          name: "lastFocusableSelector",
          type: "string",
          default: '""',
          required: false,
        },
        {
          name: "tabIndex",
          type: "number",
          default: "0",
          required: false,
        },
      ],
      events: [],
    },
    vue: {
      props: [
        {
          name: "disabled",
          type: "boolean",
          required: false,
        },
        {
          name: "autoFocus",
          type: "boolean",
          required: false,
        },
        {
          name: "autoFocusSelector",
          type: "string",
          required: false,
        },
        {
          name: "firstFocusableSelector",
          type: "string",
          required: false,
        },
        {
          name: "lastFocusableSelector",
          type: "string",
          required: false,
        },
        {
          name: "tabIndex",
          type: "number",
          required: false,
        },
        {
          name: "onFocusIn",
          type: "(event: FocusEvent) => void",
          required: false,
        },
        {
          name: "onFocusOut",
          type: "(event: FocusEvent) => void",
          required: false,
        },
      ],
      events: [],
    },
  },
};
