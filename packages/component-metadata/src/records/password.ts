import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/password/password.ts
 * - React: packages/react/src/password/password.tsx
 * - Vue: packages/vue/src/password/BasePassword.ts, packages/vue/src/password/Password.vue
 *
 * All three frameworks declare `feedback` (default true), `toggleMask` (false), the four labels (`promptLabel`,
 * `weakLabel`, `mediumLabel`, `strongLabel`) and the two regexes (`mediumRegex`, `strongRegex`). Angular also
 * declares `ariaLabel`, `inputId` and `placeholder`; React declares `value`, `fluid`, `className` and `inputRef`;
 * Vue declares `placeholder`, `disabled`, `inputId`, `ariaLabel`, `ariaLabelledby` and `appendTo` (default `body`).
 * React calls `onChange`, `onFocus` and `onBlur`; Vue emits `change`. The native `focus` and `blur` events are
 * not recorded for Angular and Vue.
 * Accessibility: the toggle sets `role="button"` and `aria-label` ("Show Password", "Hide Password") in all
 * three sources; the Vue input sets `aria-labelledby`, `aria-label`, `aria-haspopup`, `aria-expanded` and
 * `aria-controls`, and its overlay sets `role="dialog"` and `aria-live`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const PASSWORD_METADATA: ComponentMetadata = {
  name: "Password",
  category: "Form",
  description: "A password input with an optional strength meter and a show/hide toggle.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/password/password.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/password/password.tsx",
    },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/password/BasePassword.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "ariaLabel", type: "string | undefined", required: false },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "feedback", type: "boolean", default: "true", required: false },
        { name: "toggleMask", type: "boolean", default: "false", required: false },
        { name: "promptLabel", type: "string", default: '"Enter a password"', required: false },
        { name: "weakLabel", type: "string", default: '"Weak"', required: false },
        { name: "mediumLabel", type: "string", default: '"Medium"', required: false },
        { name: "strongLabel", type: "string", default: '"Strong"', required: false },
        {
          name: "mediumRegex",
          type: "string",
          default:
            '"^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,})"',
          required: false,
        },
        {
          name: "strongRegex",
          type: "string",
          default: '"^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})"',
          required: false,
        },
      ],
      events: [],
    },
    react: {
      props: [
        { name: "value", type: "string | undefined", default: '""', required: false },
        { name: "feedback", type: "boolean | undefined", default: "true", required: false },
        { name: "toggleMask", type: "boolean | undefined", default: "false", required: false },
        {
          name: "promptLabel",
          type: "string | undefined",
          default: '"Enter a password"',
          required: false,
        },
        { name: "weakLabel", type: "string | undefined", default: '"Weak"', required: false },
        { name: "mediumLabel", type: "string | undefined", default: '"Medium"', required: false },
        { name: "strongLabel", type: "string | undefined", default: '"Strong"', required: false },
        { name: "mediumRegex", type: "string | undefined", required: false },
        { name: "strongRegex", type: "string | undefined", required: false },
        { name: "fluid", type: "boolean | undefined", default: "false", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLInputElement> | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "The React change event of the input.",
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: "The React focus event of the input.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "The React blur event of the input.",
        },
      ],
    },
    vue: {
      props: [
        { name: "feedback", type: "Boolean", default: "true", required: false },
        { name: "toggleMask", type: "Boolean", default: "false", required: false },
        { name: "promptLabel", type: "String", default: '"Enter a password"', required: false },
        { name: "weakLabel", type: "String", default: '"Weak"', required: false },
        { name: "mediumLabel", type: "String", default: '"Medium"', required: false },
        { name: "strongLabel", type: "String", default: '"Strong"', required: false },
        {
          name: "mediumRegex",
          type: "String",
          default:
            '"^(((?=.*[a-z])(?=.*[A-Z]))|((?=.*[a-z])(?=.*[0-9]))|((?=.*[A-Z])(?=.*[0-9])))(?=.{6,})"',
          required: false,
        },
        {
          name: "strongRegex",
          type: "String",
          default: '"^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})"',
          required: false,
        },
        { name: "placeholder", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "inputId", type: "String", default: "null", required: false },
        { name: "ariaLabel", type: "String", default: "null", required: false },
        { name: "ariaLabelledby", type: "String", default: "null", required: false },
        { name: "appendTo", type: "String | Object", default: '"body"', required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "change",
          mechanism: "emit",
          payloadDescription: "The change event of the input.",
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["button", "dialog"],
    verifiedAriaAttributes: [
      "aria-label",
      "aria-labelledby",
      "aria-haspopup",
      "aria-expanded",
      "aria-controls",
      "aria-live",
    ],
  },
  style: { componentName: "password" },
};
