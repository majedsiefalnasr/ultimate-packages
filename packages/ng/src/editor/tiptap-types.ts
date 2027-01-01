// Tiptap is an optional peer. Every type the Editor takes from it goes through
// this file. A consumer without Tiptap can still type-check with
// `skipLibCheck: false` (the types become `any`) because
// `scripts/guard-optional-peer-types.mjs` guards the imports after packaging.
import type * as Core from "@tiptap/core";
import type * as StarterKit from "@tiptap/starter-kit";
import type * as TextStyle from "@tiptap/extension-text-style";
import type * as TextAlign from "@tiptap/extension-text-align";
import type * as Image from "@tiptap/extension-image";

export type Editor = Core.Editor;
export type AnyExtension = Core.AnyExtension;
export type Extensions = Core.Extensions;

/** Loaded Tiptap 3 optional peer modules used by `UEditor`. */
export interface LoadedEditorModules {
  Editor: typeof Core.Editor;
  StarterKit: typeof StarterKit.default;
  TextStyleKit: typeof TextStyle.TextStyleKit;
  TextAlign: typeof TextAlign.default;
  Image: typeof Image.default;
}
