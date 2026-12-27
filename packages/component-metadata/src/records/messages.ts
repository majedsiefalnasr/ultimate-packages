import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #262, spec #167):
 * - React: packages/react/src/messages/messages.tsx (`UMessagesProps`, `UMessagesHandle`)
 *
 * Messages is React-only (PrimeNG removed plural `Messages` in v20 and PrimeVue does not ship it;
 * their unified `Message` covers the same use case). It renders an in-flow stack of notices with
 * an imperative ref API (`show`, `replace`, `remove`, `clear`, `getElement`), `@ultimate/uix-motion`
 * enter/exit transitions, and `pt`/`ptOptions`/`unstyled` support (ADR-077, ADR-085).
 *
 * `UMessagesProps` extends `Omit<React.HTMLAttributes<HTMLDivElement>, "onClick">`, so native HTML
 * container attributes (`id`, `className`, `style`, etc.) are inherited.
 * Accessibility: each notice renders `role="alert"`, `aria-live="assertive"`, and
 * `aria-atomic="true"`; the close button is a native `<button type="button">` with `aria-label`
 * (default `"Close"`); the close icon wrapper and default severity icons set `aria-hidden="true"`.
 */
export const MESSAGES_METADATA: ComponentMetadata = {
  name: "Messages",
  category: "Misc",
  description:
    "An in-flow multi-notice container for React with an imperative ref API (show, replace, remove, clear, getElement), per-message severity/summary/detail/custom content, timers, transitions, and pass-through support.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/messages/messages.tsx",
    },
  },
  api: {
    react: {
      props: [
        { name: "transitionOptions", type: "MotionOptions | undefined", required: false },
        {
          name: "pt",
          type: "PassThrough<UMessagesPassThroughOptions> | undefined",
          required: false,
        },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
      ],
      events: [
        {
          semanticId: "remove",
          frameworkName: "onRemove",
          mechanism: "callback-prop",
          payloadDescription: "UMessagesMessage removed by close button, expiry, or remove().",
        },
        {
          semanticId: "click",
          frameworkName: "onClick",
          mechanism: "callback-prop",
          payloadDescription: "UMessagesMessage that was clicked.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["alert"],
    verifiedAriaAttributes: ["aria-live", "aria-atomic", "aria-label", "aria-hidden"],
  },
  style: { componentName: "messages" },
};
