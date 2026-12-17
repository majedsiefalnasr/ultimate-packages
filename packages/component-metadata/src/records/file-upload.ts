import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/file-upload/file-upload.ts
 * - React: packages/react/src/file-upload/file-upload.tsx
 * - Vue: packages/vue/src/file-upload/BaseFileUpload.ts, packages/vue/src/file-upload/FileUpload.vue
 *
 * All three frameworks declare `name`, `url`, `method` (default `POST`, or `PUT`), `multiple`, `accept`, `disabled`,
 * `auto`, `withCredentials`, `maxFileSize`, `fileLimit`, `customUpload`, `chooseLabel` (`Choose`), `uploadLabel`
 * (`Upload`), `cancelLabel` (`Cancel`) and `emptyMessage` (`Drag and drop files here to upload.`). React also
 * declares `className`. Events: select, progress, upload, error, clear and remove (`onSelect`, `onProgress`,
 * `onUpload`, `onError`, `onClear`, `onRemove` in Angular and React; the same names in lower case in Vue). The
 * custom upload handler is the Angular output `uploadHandler`, the React callback `onUploadHandler` and the Vue
 * emit `upload-handler`. The React default for `name` is `files`.
 * Accessibility: the remove button sets `aria-label="Remove file"`.
 *
 * Deliberately not recorded: slots and projected templates, and the base-component inputs `pt`,
 * `ptOptions`, `unstyled` and `dt` that Angular and Vue inherit.
 */
export const FILE_UPLOAD_METADATA: ComponentMetadata = {
  name: "FileUpload",
  category: "Form",
  description: "A file picker with a drop zone that lists chosen files and can upload them.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/file-upload/file-upload.ts" },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/file-upload/file-upload.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/file-upload/BaseFileUpload.ts",
    },
  },
  api: {
    ng: {
      props: [
        { name: "name", type: "string | undefined", required: false },
        { name: "url", type: "string | undefined", required: false },
        { name: "method", type: '"POST" | "PUT"', default: '"POST"', required: false },
        { name: "multiple", type: "boolean", default: "false", required: false },
        { name: "accept", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean", default: "false", required: false },
        { name: "auto", type: "boolean", default: "false", required: false },
        { name: "withCredentials", type: "boolean", default: "false", required: false },
        { name: "maxFileSize", type: "number | undefined", required: false },
        { name: "fileLimit", type: "number | undefined", required: false },
        { name: "customUpload", type: "boolean", default: "false", required: false },
        { name: "chooseLabel", type: "string", default: '"Choose"', required: false },
        { name: "uploadLabel", type: "string", default: '"Upload"', required: false },
        { name: "cancelLabel", type: "string", default: '"Cancel"', required: false },
        {
          name: "emptyMessage",
          type: "string",
          default: '"Drag and drop files here to upload."',
          required: false,
        },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "output",
          payloadDescription: "A UFileUploadSelectEvent.",
        },
        {
          semanticId: "progress",
          frameworkName: "onProgress",
          mechanism: "output",
          payloadDescription: "A UFileUploadProgressEvent.",
        },
        {
          semanticId: "upload",
          frameworkName: "onUpload",
          mechanism: "output",
          payloadDescription: "A UFileUploadEvent.",
        },
        {
          semanticId: "error",
          frameworkName: "onError",
          mechanism: "output",
          payloadDescription: "A UFileUploadErrorEvent.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "output" },
        {
          semanticId: "remove",
          frameworkName: "onRemove",
          mechanism: "output",
          payloadDescription: "A UFileUploadRemoveEvent.",
        },
        {
          semanticId: "uploadHandler",
          frameworkName: "uploadHandler",
          mechanism: "output",
          payloadDescription: "A UFileUploadHandlerEvent with the files.",
        },
      ],
    },
    react: {
      props: [
        { name: "name", type: "string | undefined", default: '"files"', required: false },
        { name: "url", type: "string | undefined", required: false },
        { name: "method", type: '"POST" | "PUT" | undefined', default: '"POST"', required: false },
        { name: "multiple", type: "boolean | undefined", default: "false", required: false },
        { name: "accept", type: "string | undefined", required: false },
        { name: "disabled", type: "boolean | undefined", default: "false", required: false },
        { name: "auto", type: "boolean | undefined", default: "false", required: false },
        { name: "withCredentials", type: "boolean | undefined", default: "false", required: false },
        { name: "maxFileSize", type: "number | undefined", required: false },
        { name: "fileLimit", type: "number | undefined", required: false },
        { name: "customUpload", type: "boolean | undefined", default: "false", required: false },
        { name: "chooseLabel", type: "string | undefined", default: '"Choose"', required: false },
        { name: "uploadLabel", type: "string | undefined", default: '"Upload"', required: false },
        { name: "cancelLabel", type: "string | undefined", default: '"Cancel"', required: false },
        {
          name: "emptyMessage",
          type: "string | undefined",
          default: '"Drag and drop files here to upload."',
          required: false,
        },
        { name: "className", type: "string | undefined", required: false },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "onSelect",
          mechanism: "callback-prop",
          payloadDescription: "A UFileUploadSelectEvent.",
        },
        {
          semanticId: "progress",
          frameworkName: "onProgress",
          mechanism: "callback-prop",
          payloadDescription: "A UFileUploadProgressEvent.",
        },
        {
          semanticId: "upload",
          frameworkName: "onUpload",
          mechanism: "callback-prop",
          payloadDescription: "A UFileUploadEvent.",
        },
        {
          semanticId: "error",
          frameworkName: "onError",
          mechanism: "callback-prop",
          payloadDescription: "A UFileUploadErrorEvent.",
        },
        { semanticId: "clear", frameworkName: "onClear", mechanism: "callback-prop" },
        {
          semanticId: "remove",
          frameworkName: "onRemove",
          mechanism: "callback-prop",
          payloadDescription: "A UFileUploadRemoveEvent.",
        },
        {
          semanticId: "uploadHandler",
          frameworkName: "onUploadHandler",
          mechanism: "callback-prop",
          payloadDescription: "A UFileUploadHandlerEvent with the files.",
        },
      ],
    },
    vue: {
      props: [
        { name: "name", type: "String", default: '"files"', required: false },
        { name: "url", type: "String", default: "null", required: false },
        { name: "method", type: "String", default: '"POST"', required: false },
        { name: "multiple", type: "Boolean", default: "false", required: false },
        { name: "accept", type: "String", default: "null", required: false },
        { name: "disabled", type: "Boolean", default: "false", required: false },
        { name: "auto", type: "Boolean", default: "false", required: false },
        { name: "withCredentials", type: "Boolean", default: "false", required: false },
        { name: "maxFileSize", type: "Number", default: "null", required: false },
        { name: "fileLimit", type: "Number", default: "null", required: false },
        { name: "customUpload", type: "Boolean", default: "false", required: false },
        { name: "chooseLabel", type: "String", default: '"Choose"', required: false },
        { name: "uploadLabel", type: "String", default: '"Upload"', required: false },
        { name: "cancelLabel", type: "String", default: '"Cancel"', required: false },
        {
          name: "emptyMessage",
          type: "String",
          default: '"Drag and drop files here to upload."',
          required: false,
        },
      ],
      events: [
        {
          semanticId: "select",
          frameworkName: "select",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, files, currentFiles }.",
        },
        {
          semanticId: "progress",
          frameworkName: "progress",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, progress }.",
        },
        {
          semanticId: "upload",
          frameworkName: "upload",
          mechanism: "emit",
          payloadDescription: "{ files }.",
        },
        {
          semanticId: "error",
          frameworkName: "error",
          mechanism: "emit",
          payloadDescription: "{ files }.",
        },
        { semanticId: "clear", frameworkName: "clear", mechanism: "emit" },
        {
          semanticId: "remove",
          frameworkName: "remove",
          mechanism: "emit",
          payloadDescription: "{ originalEvent, file }.",
        },
        {
          semanticId: "uploadHandler",
          frameworkName: "upload-handler",
          mechanism: "emit",
          payloadDescription: "{ files } to upload.",
        },
      ],
    },
  },
  accessibility: {
    verifiedAriaAttributes: ["aria-label"],
  },
  style: { componentName: "fileupload" },
};
