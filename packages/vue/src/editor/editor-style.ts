import { style as editorCss } from "@ultimate/uix-styles/editor";

const classes = {
  root: "u-editor u-component",
  toolbar: "u-editor-toolbar",
  formats: "u-editor-formats",
  content: "u-editor-content",
};

/** `createBaseComponent`-shaped style module for `UEditor`. */
export const editorStyleModule = { css: editorCss, classes };
