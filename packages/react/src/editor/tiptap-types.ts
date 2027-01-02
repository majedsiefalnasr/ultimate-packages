/* eslint-disable @typescript-eslint/ban-ts-comment -- `@ts-expect-error` would fail when the peers are installed */
// Tiptap is an optional peer. Every type the Editor takes from it goes through
// this file: `@ts-ignore` lets a consumer without Tiptap type-check with
// `skipLibCheck: false` (the types become `any`), and with it they stay exact.
/** @ts-ignore optional peer */
import type * as Core from "@tiptap/core";
/** @ts-ignore optional peer */
import type * as StarterKit from "@tiptap/starter-kit";
/** @ts-ignore optional peer */
import type * as TextStyle from "@tiptap/extension-text-style";
/** @ts-ignore optional peer */
import type * as TextAlign from "@tiptap/extension-text-align";
/** @ts-ignore optional peer */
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
