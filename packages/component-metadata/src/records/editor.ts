import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #255, ADR-110 amending ADR-055):
 * - Angular: packages/ng/src/editor/editor.ts (`UEditor` class, `input()`/`output()` signal API)
 * - React: packages/react/src/editor/editor.tsx (`UEditorProps` interface)
 * - Vue: packages/vue/src/editor/BaseEditor.ts (`createBaseEditor` props)
 *   and packages/vue/src/editor/Editor.vue (`emits` declaration)
 *
 * The six optional `@tiptap/*` peer dependencies (`^3.35.3`) are loaded lazily
 * via `load-editor.ts` (and `U_EDITOR_LOADER` in Angular) and approved under
 * ADR-055 / ADR-110. Events omit Quill's `delta` object; empty documents emit
 * `htmlValue: null` in Angular/React and `""` in Vue (with `isEmpty` tracking).
 * Native DOM passthrough events (`onFocus`/`onBlur` in Angular, `focus`/`blur`
 * in Vue) are excluded from `events` per `check-api-drift.mjs`.
 */
export const EDITOR_METADATA: ComponentMetadata = {
  name: "Editor",
  category: "Form",
  description:
    "A rich-text editor built on Tiptap 3 with lazy optional peer loading, an inline URL input bar (no window.prompt), and Prime-compatible formatting controls. Migrating from Prime: `modules`/`formats` are replaced by `extensions` (a same-named extension replaces the default), `getQuill()` by `getEditor()`, text-change events carry no `delta`, and Quill formula/video embeds are not supported. A toolbar control is disabled when `extensions` turn its feature off. Data images are kept only with `Image.configure({ allowBase64: true })`. The default link extension limits URLs to http, https, mailto and relative URLs, including in loaded and pasted content, so other schemes (for example `tel:`) are dropped. Consumer-provided link extensions or custom link validation can change that policy. Editor is not an HTML sanitizer: sanitize untrusted HTML in the consuming application.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/editor/editor.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/editor/editor.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/editor/BaseEditor.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "readonly", type: "boolean", default: "false", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "showHeader", type: "boolean", default: "true", required: false },
        {
          name: "toolbarLabel",
          type: "string",
          default: '"Editor toolbar"',
          required: false,
        },
        {
          name: "editorLabel",
          type: "string",
          default: '"Rich text editor"',
          required: false,
        },
        { name: "extensions", type: "AnyExtension[] | undefined", required: false },
        {
          name: "editorStyle",
          type: "Record<string, string | number> | null | undefined",
          required: false,
        },
      ],
      events: [
        {
          semanticId: "init",
          frameworkName: "onInit",
          mechanism: "output",
          payloadDescription: "UEditorInitEvent: { editor: Editor }",
        },
        {
          semanticId: "text-change",
          frameworkName: "onTextChange",
          mechanism: "output",
          payloadDescription:
            'UEditorTextChangeEvent: { htmlValue: string | null; textValue: string; source: "user"; instance: Editor }',
        },
        {
          semanticId: "selection-change",
          frameworkName: "onSelectionChange",
          mechanism: "output",
          payloadDescription:
            'UEditorSelectionChangeEvent: { range: { from: number; to: number }; source: "user"; instance: Editor }',
        },
      ],
    },
    react: {
      props: [
        { name: "value", type: "string | null | undefined", required: false },
        { name: "defaultValue", type: "string | null | undefined", required: false },
        { name: "readOnly", type: "boolean", default: "false", required: false },
        { name: "placeholder", type: "string | undefined", required: false },
        { name: "showHeader", type: "boolean", default: "true", required: false },
        { name: "headerTemplate", type: "React.ReactNode", required: false },
        {
          name: "toolbarLabel",
          type: "string",
          default: '"Editor toolbar"',
          required: false,
        },
        {
          name: "editorLabel",
          type: "string",
          default: '"Rich text editor"',
          required: false,
        },
        { name: "extensions", type: "AnyExtension[] | undefined", required: false },
        { name: "editorStyle", type: "React.CSSProperties | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [
        {
          semanticId: "init",
          frameworkName: "onLoad",
          mechanism: "callback-prop",
          payloadDescription: "(editor: Editor) => void",
        },
        {
          semanticId: "text-change",
          frameworkName: "onTextChange",
          mechanism: "callback-prop",
          payloadDescription:
            'UEditorTextChangeEvent: { htmlValue: string | null; textValue: string; source: "user"; instance: Editor }',
        },
        {
          semanticId: "selection-change",
          frameworkName: "onSelectionChange",
          mechanism: "callback-prop",
          payloadDescription:
            'UEditorSelectionChangeEvent: { range: { from: number; to: number }; source: "user"; instance: Editor }',
        },
        {
          semanticId: "focus",
          frameworkName: "onFocus",
          mechanism: "callback-prop",
          payloadDescription: 'UEditorFocusEvent: { source: "user"; instance: Editor }',
        },
        {
          semanticId: "blur",
          frameworkName: "onBlur",
          mechanism: "callback-prop",
          payloadDescription: 'UEditorFocusEvent: { source: "user"; instance: Editor }',
        },
      ],
    },
    vue: {
      props: [
        { name: "modelValue", type: "String", required: false },
        { name: "defaultValue", type: "String", required: false },
        { name: "placeholder", type: "String", required: false },
        { name: "readonly", type: "Boolean", default: "false", required: false },
        { name: "extensions", type: "Array", required: false },
        { name: "editorStyle", type: "String | Object", required: false },
        { name: "showHeader", type: "Boolean", default: "true", required: false },
        {
          name: "toolbarLabel",
          type: "String",
          default: '"Editor toolbar"',
          required: false,
        },
        {
          name: "editorLabel",
          type: "String",
          default: '"Rich text editor"',
          required: false,
        },
      ],
      events: [
        {
          semanticId: "update-model-value",
          frameworkName: "update:modelValue",
          mechanism: "emit",
          payloadDescription: "Updated HTML string (empty string when document is empty).",
        },
        {
          semanticId: "value-change",
          frameworkName: "value-change",
          mechanism: "emit",
          payloadDescription: "Updated HTML string (empty string when document is empty).",
        },
        {
          semanticId: "init",
          frameworkName: "load",
          mechanism: "emit",
          payloadDescription: "{ instance: Editor }",
        },
        {
          semanticId: "text-change",
          frameworkName: "text-change",
          mechanism: "emit",
          payloadDescription:
            '{ htmlValue: string; textValue: string; source: "user"; instance: Editor }',
        },
        {
          semanticId: "selection-change",
          frameworkName: "selection-change",
          mechanism: "emit",
          payloadDescription:
            '{ range: { from: number; to: number }; source: "user"; instance: Editor }',
        },
      ],
    },
  },
  accessibility: {
    verifiedRoles: ["toolbar", "textbox", "alert"],
    verifiedAriaAttributes: ["aria-label", "aria-multiline", "aria-pressed", "aria-readonly"],
  },
  style: {
    componentName: "editor",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/editor/editor.ts",
      "packages/ng/src/editor/editor-style.ts",
    ],
  },
};
