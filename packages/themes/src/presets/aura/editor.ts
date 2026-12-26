/**
 * Ultimate Aura-derived editor component tokens.
 *
 * Ported (Option B — reference, not verbatim copy) from
 * `@primeuix/themes@2.0.3`'s Aura preset editor module
 * (`dist/aura/editor/index.mjs`). Top-level sections `toolbar`, `toolbarItem`,
 * `overlay`, `overlayOption`, and `content` are transcribed as-is from the
 * extracted upstream source.
 *
 * Upstream's editor module has NO `colorScheme` split — mode-awareness flows
 * transitively through the semantic references, which ARE mode-split in
 * `base.ts`. It is therefore typed with a flat local `EditorComponentTokens`.
 */
export interface EditorComponentTokens {
  toolbar?: Record<string, unknown>;
  toolbarItem?: Record<string, unknown>;
  overlay?: Record<string, unknown>;
  overlayOption?: Record<string, unknown>;
  content?: Record<string, unknown>;
}

export const editor: EditorComponentTokens = {
  toolbar: {
    background: "{content.background}",
    borderColor: "{content.border.color}",
    borderRadius: "{content.border.radius}",
  },
  toolbarItem: {
    color: "{text.muted.color}",
    hoverColor: "{text.color}",
    activeColor: "{primary.color}",
  },
  overlay: {
    background: "{overlay.select.background}",
    borderColor: "{overlay.select.border.color}",
    borderRadius: "{overlay.select.border.radius}",
    color: "{overlay.select.color}",
    shadow: "{overlay.select.shadow}",
    padding: "{list.padding}",
  },
  overlayOption: {
    focusBackground: "{list.option.focus.background}",
    color: "{list.option.color}",
    focusColor: "{list.option.focus.color}",
    padding: "{list.option.padding}",
    borderRadius: "{list.option.border.radius}",
  },
  content: {
    background: "{content.background}",
    borderColor: "{content.border.color}",
    color: "{content.color}",
    borderRadius: "{content.border.radius}",
  },
};
