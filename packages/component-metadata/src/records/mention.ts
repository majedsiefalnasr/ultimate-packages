import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - React: packages/react/src/mention/mention.tsx
 *
 * Mention exists only in React. It declares `value`, `defaultValue`, `suggestions`, `field`, `trigger` (default
 * `@`), `delay` (0), `autoHighlight` (true), `scrollHeight` (`200px`), `itemTemplate`, `headerTemplate`,
 * `footerTemplate`, `inputId`, `inputRef`, class and style props for the input and panel and `transitionOptions`,
 * and calls `onChange`, `onInput`, `onFocus`, `onBlur`, `onSearch`, `onSelect`, `onShow` and `onHide`. `unstyled`, `pt` and `ptOptions` are declared in the React props interface.
 * Accessibility: the textarea sets `aria-autocomplete`, `aria-haspopup`, `aria-expanded`, `aria-controls` and
 * `aria-activedescendant`, and options set `aria-selected`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const MENTION_METADATA: ComponentMetadata = {
  name: "Mention",
  category: "Form",
  description: "A textarea that suggests items when the user types a trigger character such as @.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/mention/mention.tsx" },
  },
  api: {
    react: {
      props: [
        { name: "value", type: "string | undefined", required: false },
        { name: "defaultValue", type: "string | undefined", required: false },
        { name: "suggestions", type: "T[] | undefined", required: false },
        { name: "field", type: "string | string[] | undefined", required: false },
        { name: "trigger", type: "string | string[] | undefined", default: '"@"', required: false },
        { name: "delay", type: "number | undefined", default: "0", required: false },
        { name: "autoHighlight", type: "boolean | undefined", default: "true", required: false },
        { name: "scrollHeight", type: "string | undefined", default: '"200px"', required: false },
        {
          name: "itemTemplate",
          type: "React.ReactNode | ((suggestion: T, options: UMentionItemTemplateOptions) => React.ReactNode) | undefined",
          required: false,
        },
        {
          name: "headerTemplate",
          type: "React.ReactNode | ((props: UMentionProps<T>) => React.ReactNode) | undefined",
          required: false,
        },
        {
          name: "footerTemplate",
          type: "React.ReactNode | ((props: UMentionProps<T>) => React.ReactNode) | undefined",
          required: false,
        },
        { name: "inputId", type: "string | undefined", required: false },
        { name: "inputRef", type: "React.Ref<HTMLTextAreaElement> | undefined", required: false },
        { name: "inputClassName", type: "string | undefined", required: false },
        { name: "inputStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "panelClassName", type: "string | undefined", required: false },
        { name: "panelStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "transitionOptions", type: "MotionOptions | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "change",
          frameworkName: "onChange",
          mechanism: "callback-prop",
          payloadDescription: "A UMentionChangeEvent.",
        },
        {
          semanticId: "input",
          frameworkName: "onInput",
          mechanism: "callback-prop",
          payloadDescription: "The React form event of the textarea.",
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: "The React focus event of the textarea.",
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: "The React blur event of the textarea.",
        },
        {
          semanticId: "search",
          frameworkName: "onSearch",
          mechanism: "callback-prop",
          payloadDescription: "A UMentionSearchEvent.",
        },
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "callback-prop",
          payloadDescription: "A UMentionSelectEvent.",
        },
        { semanticId: "show", frameworkName: "onShow", mechanism: "callback-prop" },
        { semanticId: "hide", frameworkName: "onHide", mechanism: "callback-prop" },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: [
      "aria-autocomplete",
      "aria-haspopup",
      "aria-expanded",
      "aria-controls",
      "aria-activedescendant",
      "aria-selected",
    ],
  },
  style: { componentName: "mention" },
};
