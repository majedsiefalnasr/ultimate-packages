import type { Editor, Extensions } from "@tiptap/core";

/** Loaded Tiptap 3 optional peer modules used by `UEditor`. */
export interface LoadedEditorModules {
  Editor: typeof import("@tiptap/core").Editor;
  StarterKit: typeof import("@tiptap/starter-kit").default;
  TextStyleKit: typeof import("@tiptap/extension-text-style").TextStyleKit;
  TextAlign: typeof import("@tiptap/extension-text-align").default;
  Image: typeof import("@tiptap/extension-image").default;
}

// Bundlers only tolerate an uninstalled optional peer when the `import()` carries its own `.catch()`.
function rethrow(error: unknown): never {
  throw error;
}

/**
 * Lazy loader for the optional Tiptap 3 peers; isolated so tests can control
 * timing and failure without bundling Tiptap into consumers who do not use `UEditor`.
 */
export async function loadEditor(): Promise<LoadedEditorModules> {
  const [core, starterKit, textStyle, textAlign, image] = await Promise.all([
    import("@tiptap/core").catch(rethrow),
    import("@tiptap/starter-kit").catch(rethrow),
    import("@tiptap/extension-text-style").catch(rethrow),
    import("@tiptap/extension-text-align").catch(rethrow),
    import("@tiptap/extension-image").catch(rethrow),
  ]);
  return {
    Editor: core.Editor,
    StarterKit: starterKit.default ?? starterKit.StarterKit,
    TextStyleKit: textStyle.TextStyleKit,
    TextAlign: textAlign.default ?? textAlign.TextAlign,
    Image: image.default ?? image.Image,
  };
}

const SAFE_IMAGE_DATA = /^data:image\/(?:png|jpe?g|gif|webp|avif);base64,/i;
const HAS_SCHEME = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
// Browsers drop tabs and newlines inside URLs, so `java\tscript:` would still execute.
const CONTROL_CHARS = /\p{Cc}/u;

/**
 * Validate a URL entered through the inline toolbar input bar (D-4).
 * Rejects `javascript:`, `vbscript:`, `data:text/html`, and unknown schemes.
 * Safe data images pass only when `allowDataImage` is set.
 */
export function sanitizeEditorUrl(
  raw: string,
  kind: "link" | "image",
  allowDataImage = false
): string | null {
  const trimmed = raw.trim();
  if (!trimmed || CONTROL_CHARS.test(trimmed)) return null;
  if (kind === "image" && allowDataImage && SAFE_IMAGE_DATA.test(trimmed)) return trimmed;
  if (!HAS_SCHEME.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol === "http:" || protocol === "https:") return trimmed;
    if (kind === "link" && protocol === "mailto:") return trimmed;
    return null;
  } catch {
    return null;
  }
}

const linkPolicy = {
  openOnClick: false,
  isAllowedUri: (url: string, ctx: { defaultValidate: (url: string) => boolean }) =>
    ctx.defaultValidate(url) && sanitizeEditorUrl(url, "link") !== null,
};

/**
 * Default extensions merged with consumer ones: a consumer extension replaces
 * the default of the same name, including members of the bundled kits. A
 * consumer `StarterKit` still gets the link policy, under its own link options.
 */
export function buildEditorExtensions(
  mods: LoadedEditorModules,
  userExtensions: Extensions = []
): Extensions {
  const overridden = new Set(userExtensions.map((extension) => extension.name));
  const disabled: Record<string, false> = Object.fromEntries(
    [...overridden].map((name) => [name, false])
  );
  const defaults: Extensions = [
    mods.StarterKit.configure({ link: linkPolicy, ...disabled }),
    mods.TextStyleKit.configure(disabled),
    mods.TextAlign.configure({ types: ["heading", "paragraph"] }),
    mods.Image,
  ];
  const consumer = userExtensions.map((extension) =>
    extension.name === "starterKit" && extension.options.link !== false
      ? extension.configure({ link: { ...linkPolicy, ...extension.options.link } })
      : extension
  );
  return [...defaults.filter((extension) => !overridden.has(extension.name)), ...consumer];
}

/** Data images are kept only when the consumer configured `Image` with `allowBase64`. */
export function allowsDataImages(editor: Editor): boolean {
  return editor.extensionManager.extensions.some(
    (extension) => extension.name === "image" && extension.options.allowBase64 === true
  );
}

/**
 * The command behind each toolbar control, checked against Tiptap command types.
 */
export const TOOLBAR_COMMANDS = {
  heading: "setHeading",
  fontFamily: "setFontFamily",
  bold: "toggleBold",
  italic: "toggleItalic",
  underline: "toggleUnderline",
  color: "setColor",
  backgroundColor: "setBackgroundColor",
  orderedList: "toggleOrderedList",
  bulletList: "toggleBulletList",
  align: "setTextAlign",
  link: "setLink",
  image: "setImage",
  codeBlock: "toggleCodeBlock",
  clean: "unsetAllMarks",
} as const satisfies Record<string, keyof Editor["commands"]>;

export type UEditorControl = keyof typeof TOOLBAR_COMMANDS;

// These write the `textStyle` mark, which can be turned off separately from them.
const TEXT_STYLE_CONTROLS: UEditorControl[] = ["fontFamily", "color", "backgroundColor"];

/**
 * Whether a toolbar control can act: the editor is loaded and its extensions
 * provide the control's command.
 */
export function supportsControl(editor: Editor | null, control: UEditorControl): boolean {
  if (!editor) return false;
  if (!Object.prototype.hasOwnProperty.call(TOOLBAR_COMMANDS, control)) return false;
  if (control === "heading" && !("setParagraph" in editor.commands)) return false;
  if (TEXT_STYLE_CONTROLS.includes(control) && !editor.schema.marks["textStyle"]) return false;
  return TOOLBAR_COMMANDS[control] in editor.commands;
}
