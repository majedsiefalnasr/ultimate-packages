/** Loaded Tiptap 3 optional peer modules used by `UEditor`. */
export interface LoadedEditorModules {
  Editor: typeof import("@tiptap/core").Editor;
  StarterKit: typeof import("@tiptap/starter-kit").default;
  TextStyleKit: typeof import("@tiptap/extension-text-style").TextStyleKit;
  TextAlign: typeof import("@tiptap/extension-text-align").default;
  Image: typeof import("@tiptap/extension-image").default;
}

/**
 * Lazy loader for the optional Tiptap 3 peers; isolated so tests can control
 * timing and failure without bundling Tiptap into consumers who do not use `UEditor`.
 */
export async function loadEditor(): Promise<LoadedEditorModules> {
  const [core, starterKit, textStyle, textAlign, image] = await Promise.all([
    import("@tiptap/core"),
    import("@tiptap/starter-kit"),
    import("@tiptap/extension-text-style"),
    import("@tiptap/extension-text-align"),
    import("@tiptap/extension-image"),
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

/**
 * Validate a URL entered through the inline toolbar input bar (D-4).
 * Rejects `javascript:`, `vbscript:`, `data:text/html`, and unknown schemes.
 */
export function sanitizeEditorUrl(raw: string, kind: "link" | "image"): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (kind === "image" && SAFE_IMAGE_DATA.test(trimmed)) return trimmed;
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
