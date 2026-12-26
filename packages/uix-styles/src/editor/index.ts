export const style = /*css*/ `
    .u-editor {
        display: block;
    }

    .u-editor-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.25rem 0.5rem;
        padding: 0.5rem;
        background: dt('editor.toolbar.background');
        border: 1px solid dt('editor.toolbar.border.color');
        border-start-start-radius: dt('editor.toolbar.border.radius');
        border-start-end-radius: dt('editor.toolbar.border.radius');
    }

    .u-editor-formats {
        display: inline-flex;
        align-items: center;
        gap: 0.125rem;
    }

    .u-editor-toolbar-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 1.75rem;
        height: 1.75rem;
        padding: 0 0.375rem;
        border: 0;
        border-radius: dt('editor.overlay.option.border.radius');
        background: transparent;
        color: dt('editor.toolbar.item.color');
        font-size: 0.875rem;
        line-height: 1;
        cursor: pointer;
    }

    .u-editor-toolbar-button:hover {
        color: dt('editor.toolbar.item.hover.color');
    }

    .u-editor-toolbar-button[aria-pressed='true'] {
        color: dt('editor.toolbar.item.active.color');
        background: dt('editor.overlay.option.focus.background');
    }

    .u-editor-toolbar-select {
        height: 1.75rem;
        padding: 0 0.375rem;
        border: 1px solid dt('editor.toolbar.border.color');
        border-radius: dt('editor.overlay.option.border.radius');
        background: dt('editor.toolbar.background');
        color: dt('editor.toolbar.item.color');
        font-size: 0.8125rem;
    }

    .u-editor-toolbar-color {
        width: 1.75rem;
        height: 1.75rem;
        padding: 0.125rem;
        border: 1px solid dt('editor.toolbar.border.color');
        border-radius: dt('editor.overlay.option.border.radius');
        background: dt('editor.toolbar.background');
        cursor: pointer;
    }

    .u-editor-input-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.375rem;
        width: 100%;
        padding-top: 0.375rem;
        border-top: 1px solid dt('editor.toolbar.border.color');
    }

    .u-editor-input-field {
        flex: 1 1 12rem;
        min-width: 8rem;
        height: 1.75rem;
        padding: 0 0.5rem;
        border: 1px solid dt('editor.toolbar.border.color');
        border-radius: dt('editor.overlay.option.border.radius');
        background: dt('editor.content.background');
        color: dt('editor.content.color');
        font-size: 0.8125rem;
    }

    .u-editor-content {
        background: dt('editor.content.background');
        border: 1px solid dt('editor.content.border.color');
        color: dt('editor.content.color');
        border-end-start-radius: dt('editor.content.border.radius');
        border-end-end-radius: dt('editor.content.border.radius');
    }

    .u-editor-toolbar + .u-editor-content {
        border-top: 0;
    }

    .u-editor-content .ProseMirror {
        min-height: 8rem;
        padding: 0.75rem 1rem;
        outline: none;
    }

    .u-editor-content .ProseMirror p.is-editor-empty:first-child::before,
    .u-editor-content[data-empty='true'] .ProseMirror::before {
        content: attr(data-placeholder);
        color: dt('editor.toolbar.item.color');
        pointer-events: none;
        float: inline-start;
        height: 0;
    }

    .u-editor-content .ProseMirror > * + * {
        margin-top: 0.5em;
    }

    .u-editor-content .ProseMirror blockquote {
        margin: 0.5em 0;
        padding-inline-start: 0.75rem;
        border-inline-start: 3px solid dt('editor.content.border.color');
    }

    .u-editor-content .ProseMirror pre {
        padding: 0.5rem 0.75rem;
        border-radius: dt('editor.content.border.radius');
        background: dt('editor.overlay.option.focus.background');
        overflow-x: auto;
    }

    .u-editor-content .ProseMirror img {
        max-width: 100%;
        height: auto;
    }

    .u-editor-readonly .ProseMirror {
        cursor: default;
    }
`;
