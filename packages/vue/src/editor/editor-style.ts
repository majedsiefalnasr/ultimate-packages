import { style as editorCss } from "@ultimate/uix-styles/editor";

const classes = {
  root: "u-editor u-component",
  toolbar: "u-editor-toolbar",
  formats: "u-editor-formats",
  button: "u-editor-toolbar-button",
  select: "u-editor-toolbar-select",
  colorInput: "u-editor-toolbar-color",
  inputBar: "u-editor-input-bar",
  inputField: "u-editor-input-field",
  content: "u-editor-content",
};

/** `createBaseComponent`-shaped style module for `UEditor`. */
export const editorStyleModule = { css: editorCss, classes };
