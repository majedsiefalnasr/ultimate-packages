# Editor styles

ID: uixstyles.editor

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Editor (ProseMirror / Tiptap).

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/editor only; exports the named string constant style with no imports or runtime logic. Covers .u-editor, .u-editor-toolbar, .u-editor-formats, .u-editor-toolbar-button, .u-editor-toolbar-select, .u-editor-toolbar-color, .u-editor-input-bar, .u-editor-input-field, .u-editor-content, .u-editor-readonly, and ProseMirror content selectors (.ProseMirror, .is-editor-empty) using 30 dt('...') calls across 12 unique editor.* tokens.

## Public exports

@ultimate/uix-styles/editor#style

## Owned source and evidence

packages/uix-styles/src/editor/index.ts

```text
packages/uix-styles/src/editor/index.ts: export const style = /*css*/ `
packages/uix-styles/src/editor/index.ts: .u-editor
packages/uix-styles/src/editor/index.ts: dt('editor.toolbar.background')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The style constant is implemented in source; product behavior was not tested."
  }
]
```
