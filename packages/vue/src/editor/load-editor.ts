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

/**
 * Default extensions merged with consumer ones: a consumer extension replaces
 * the default of the same name, including members of the bundled kits.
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
    mods.StarterKit.configure({
      link: {
        openOnClick: false,
        isAllowedUri: (url, ctx) =>
          ctx.defaultValidate(url) && sanitizeEditorUrl(url, "link") !== null,
      },
      ...disabled,
    }),
    mods.TextStyleKit.configure(disabled),
    mods.TextAlign.configure({ types: ["heading", "paragraph"] }),
    mods.Image,
  ];
  return [...defaults.filter((extension) => !overridden.has(extension.name)), ...userExtensions];
}

/** Data images are kept only when the consumer configured `Image` with `allowBase64`. */
export function allowsDataImages(editor: Editor): boolean {
  return editor.extensionManager.extensions.some(
    (extension) => extension.name === "image" && extension.options.allowBase64 === true
  );
}

// These write the `textStyle` mark, which can be turned off separately from them.
const TEXT_STYLE_COMMANDS = ["setFontFamily", "setColor", "setBackgroundColor"];

/**
 * Whether a toolbar command can run. `false` once the extensions turn its feature
 * off; `true` while the editor is still loading.
 */
export function supportsCommand(editor: Editor | null, command: string): boolean {
  if (!editor) return true;
  if (TEXT_STYLE_COMMANDS.includes(command) && !editor.schema.marks["textStyle"]) return false;
  return command in editor.commands;
}
