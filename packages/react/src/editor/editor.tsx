import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import type { AnyExtension, Editor } from "./tiptap-types";
import { editorStyleModule } from "./editor-style";
import {
  allowsDataImages,
  buildEditorExtensions,
  loadEditor,
  sanitizeEditorUrl,
  supportsCommand,
} from "./load-editor";

export interface UEditorTextChangeEvent {
  htmlValue: string | null;
  textValue: string;
  source: "user";
  instance: Editor;
}

export interface UEditorSelectionChangeEvent {
  range: { from: number; to: number };
  source: "user";
  instance: Editor;
}

export interface UEditorFocusEvent {
  source: "user";
  instance: Editor;
}

export interface UEditorProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onFocus" | "onBlur" | "defaultValue" | "onLoad"
> {
  /** Controlled HTML value. */
  value?: string | null;
  /** Initial uncontrolled HTML value. */
  defaultValue?: string | null;
  /** Makes the editor non-editable and sets `aria-readonly="true"`. */
  readOnly?: boolean;
  /** Placeholder text surfaced via `data-placeholder` on the editing element. */
  placeholder?: string;
  /** Show or hide the toolbar header. Defaults to `true`. */
  showHeader?: boolean;
  /** Custom toolbar content rendered inside the header. */
  headerTemplate?: React.ReactNode;
  /** Accessible name for the toolbar landmark. */
  toolbarLabel?: string;
  /** Accessible name of the editing surface. */
  editorLabel?: string;
  /** Tiptap extensions merged with the defaults; a same-named extension replaces the default. */
  extensions?: AnyExtension[];
  /** Inline styles applied to the content surface. */
  editorStyle?: React.CSSProperties;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the editor's elements by section: root, toolbar, formats, content, etc. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
  /** Fired once Tiptap finishes loading and mounting. */
  onLoad?: (editor: Editor) => void;
  /** Fired when document content changes. Empty documents report `htmlValue: null`. */
  onTextChange?: (event: UEditorTextChangeEvent) => void;
  /** Fired when selection changes. */
  onSelectionChange?: (event: UEditorSelectionChangeEvent) => void;
  /** Fired when the editor receives focus. */
  onFocus?: (event: UEditorFocusEvent) => void;
  /** Fired when the editor loses focus. */
  onBlur?: (event: UEditorFocusEvent) => void;
}

/** Imperative handle exposed on a `UEditor` ref. */
export interface UEditorHandle {
  getEditor(): Editor | null;
  getElement(): HTMLDivElement | null;
  getContent(): HTMLDivElement | null;
  getToolbar(): HTMLDivElement | null;
  focus(): void;
}

const ALIGNMENTS = [
  { value: "left", label: "Align left", text: "L" },
  { value: "center", label: "Align center", text: "C" },
  { value: "right", label: "Align right", text: "R" },
  { value: "justify", label: "Justify", text: "J" },
] as const;

type UEditorCommand =
  "bold" | "italic" | "underline" | "orderedList" | "bulletList" | "codeBlock" | "clean";

const INSTALL_HINT =
  "npm install @tiptap/core @tiptap/pm @tiptap/starter-kit @tiptap/extension-text-style @tiptap/extension-text-align @tiptap/extension-image";

const MISSING_PEER = `[@ultimate/react] UEditor requires the optional Tiptap 3 peer dependencies (@tiptap/core, @tiptap/pm, @tiptap/starter-kit, @tiptap/extension-text-style, @tiptap/extension-text-align, @tiptap/extension-image ^3.35.3), which could not be loaded. Install them with: ${INSTALL_HINT}`;

/**
 * Ultimate-owned `UEditor` built on Tiptap 3 (ADR-110, amending ADR-055).
 * Optional peers are loaded lazily via `load-editor.ts` so consumers who do not
 * use Editor pay nothing. Editor is NOT an HTML sanitizer: sanitize untrusted
 * HTML in the consuming application before storing or rendering it outside Editor.
 */
export const UEditor = React.forwardRef<UEditorHandle, UEditorProps>(function UEditor(props, ref) {
  const {
    value,
    defaultValue,
    readOnly = false,
    placeholder,
    showHeader = true,
    headerTemplate,
    toolbarLabel = "Editor toolbar",
    editorLabel = "Rich text editor",
    extensions,
    className,
    style,
    editorStyle,
    unstyled,
    pt,
    ptOptions,
    onLoad,
    onTextChange,
    onSelectionChange,
    onFocus,
    onBlur,
    ...rest
  } = props;

  const { cx } = useComponentBase({
    componentName: "editor",
    styleModule: editorStyleModule,
    unstyled,
  });
  const { ptm } = createPassThrough("editor", { props: { ...props, pt, ptOptions } });
  const mergeProps = useMergeProps();

  const rootRef = React.useRef<HTMLDivElement>(null);
  const toolbarRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const editorRef = React.useRef<Editor | null>(null);
  const applyingExternalRef = React.useRef(false);

  const callbacksRef = React.useRef({
    onLoad,
    onTextChange,
    onSelectionChange,
    onFocus,
    onBlur,
  });
  callbacksRef.current = { onLoad, onTextChange, onSelectionChange, onFocus, onBlur };

  const initialRef = React.useRef({ value, defaultValue, readOnly, placeholder, extensions });
  initialRef.current = { value, defaultValue, readOnly, placeholder, extensions };

  const [isEmpty, setIsEmpty] = React.useState(true);
  const [, setToolbarTick] = React.useState(0);
  const [inputBarMode, setInputBarMode] = React.useState<"link" | "image" | null>(null);
  const [inputBarUrl, setInputBarUrl] = React.useState("");
  const [inputBarError, setInputBarError] = React.useState("");

  const bumpToolbar = React.useCallback(() => {
    setToolbarTick((t) => t + 1);
  }, []);

  const labelRef = React.useRef(editorLabel);
  labelRef.current = editorLabel;

  const syncSurfaceAttributes = React.useCallback(
    (editor: Editor | null, ro: boolean, ph?: string) => {
      if (!editor || editor.isDestroyed) return;
      const el = editor.view?.dom;
      if (!el) return;
      el.setAttribute("role", "textbox");
      el.setAttribute("aria-multiline", "true");
      el.setAttribute("aria-label", labelRef.current);
      if (ro) {
        el.setAttribute("aria-readonly", "true");
      } else {
        el.removeAttribute("aria-readonly");
      }
      if (ph) {
        el.setAttribute("data-placeholder", ph);
      } else {
        el.removeAttribute("data-placeholder");
      }
    },
    []
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;

    loadEditor().then(
      (mods) => {
        if (cancelled || !contentRef.current) return;
        if (editorRef.current) {
          editorRef.current.destroy();
          editorRef.current = null;
        }
        const init = initialRef.current;
        const extensions = buildEditorExtensions(mods, init.extensions);
        const initialContent = init.value ?? init.defaultValue ?? "";

        const editor = new mods.Editor({
          element: contentRef.current,
          extensions,
          content: initialContent,
          editable: !init.readOnly,
          editorProps: {
            attributes: {
              role: "textbox",
              "aria-multiline": "true",
              "aria-label": labelRef.current,
              ...(init.readOnly ? { "aria-readonly": "true" } : {}),
              ...(init.placeholder ? { "data-placeholder": init.placeholder } : {}),
            },
          },
          onUpdate: ({ editor: instance }) => {
            if (applyingExternalRef.current) return;
            setIsEmpty(instance.isEmpty);
            bumpToolbar();
            const htmlValue = instance.isEmpty ? null : instance.getHTML();
            const textValue = instance.getText();
            callbacksRef.current.onTextChange?.({
              htmlValue,
              textValue,
              source: "user",
              instance,
            });
          },
          // Every transaction, so stored marks (Mod-B on a caret) reach aria-pressed.
          onTransaction: bumpToolbar,
          onSelectionUpdate: ({ editor: instance }) => {
            callbacksRef.current.onSelectionChange?.({
              range: { from: instance.state.selection.from, to: instance.state.selection.to },
              source: "user",
              instance,
            });
          },
          onFocus: ({ editor: instance }) => {
            callbacksRef.current.onFocus?.({ source: "user", instance });
          },
          onBlur: ({ editor: instance }) => {
            callbacksRef.current.onBlur?.({ source: "user", instance });
          },
        });

        editorRef.current = editor;
        setIsEmpty(editor.isEmpty);
        bumpToolbar();
        syncSurfaceAttributes(editor, init.readOnly, init.placeholder);
        callbacksRef.current.onLoad?.(editor);
      },
      () => {
        if (!cancelled) console.error(MISSING_PEER);
      }
    );

    return () => {
      cancelled = true;
      if (editorRef.current) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, [bumpToolbar, syncSurfaceAttributes]);

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor || editor.isDestroyed || value === undefined) return;
    const normalized = value ?? "";
    const current = editor.isEmpty ? "" : editor.getHTML();
    if (current === normalized) return;
    applyingExternalRef.current = true;
    editor.commands.setContent(normalized, { emitUpdate: false });
    setIsEmpty(editor.isEmpty);
    bumpToolbar();
    applyingExternalRef.current = false;
  }, [value, bumpToolbar]);

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor || editor.isDestroyed) return;
    editor.setEditable(!readOnly, false);
    syncSurfaceAttributes(editor, readOnly, placeholder);
  }, [readOnly, placeholder, editorLabel, syncSurfaceAttributes]);

  React.useImperativeHandle(ref, () => ({
    getEditor: () => editorRef.current,
    getElement: () => rootRef.current,
    getContent: () => contentRef.current,
    getToolbar: () => toolbarRef.current,
    focus: () => {
      editorRef.current?.commands.focus();
    },
  }));

  const editor = editorRef.current;
  const activeHeading = !editor
    ? "paragraph"
    : editor.isActive("heading", { level: 1 })
      ? "1"
      : editor.isActive("heading", { level: 2 })
        ? "2"
        : "paragraph";
  const activeFont = editor ? (editor.getAttributes("textStyle")?.fontFamily as string) || "" : "";
  const activeAlign = !editor
    ? "left"
    : editor.isActive({ textAlign: "center" })
      ? "center"
      : editor.isActive({ textAlign: "right" })
        ? "right"
        : editor.isActive({ textAlign: "justify" })
          ? "justify"
          : "left";

  const isFormatActive = (name: UEditorCommand | "link") =>
    Boolean(editor && editor.isActive(name));

  const supports = (command: string) => supportsCommand(editor, command);

  const runCommand = (name: UEditorCommand) => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    const chain = instance.chain().focus();
    switch (name) {
      case "bold":
        chain.toggleBold().run();
        break;
      case "italic":
        chain.toggleItalic().run();
        break;
      case "underline":
        chain.toggleUnderline().run();
        break;
      case "orderedList":
        chain.toggleOrderedList().run();
        break;
      case "bulletList":
        chain.toggleBulletList().run();
        break;
      case "codeBlock":
        chain.toggleCodeBlock().run();
        break;
      case "clean":
        chain.unsetAllMarks().clearNodes().run();
        break;
    }
    bumpToolbar();
  };

  const onHeadingChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    const val = event.target.value;
    if (val === "paragraph") {
      instance.chain().focus().setParagraph().run();
    } else {
      instance
        .chain()
        .focus()
        .setHeading({ level: Number(val) as 1 | 2 })
        .run();
    }
    bumpToolbar();
  };

  const onFontChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    const val = event.target.value;
    if (!val) {
      instance.chain().focus().unsetFontFamily().run();
    } else {
      instance.chain().focus().setFontFamily(val).run();
    }
    bumpToolbar();
  };

  const onColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    instance.chain().focus().setColor(event.target.value).run();
    bumpToolbar();
  };

  const onBackgroundChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    instance.chain().focus().setBackgroundColor(event.target.value).run();
    bumpToolbar();
  };

  const setAlign = (align: string) => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    instance.chain().focus().setTextAlign(align).run();
    bumpToolbar();
  };

  const openInputBar = (mode: "link" | "image") => {
    setInputBarMode(mode);
    setInputBarError("");
    if (mode === "link" && editorRef.current) {
      setInputBarUrl((editorRef.current.getAttributes("link")?.href as string) || "");
    } else {
      setInputBarUrl("");
    }
  };

  const closeInputBar = () => {
    setInputBarMode(null);
    setInputBarUrl("");
    setInputBarError("");
  };

  const applyInputBar = () => {
    const instance = editorRef.current;
    if (!instance?.isEditable || !inputBarMode) return;
    const safe = sanitizeEditorUrl(inputBarUrl, inputBarMode, allowsDataImages(instance));
    if (
      safe !== null &&
      inputBarMode === "link" &&
      instance.state.selection.empty &&
      !instance.isActive("link")
    ) {
      setInputBarError("Select the text to link.");
      return;
    }
    const applied =
      safe !== null &&
      (inputBarMode === "link"
        ? instance.chain().focus().extendMarkRange("link").setLink({ href: safe }).run()
        : instance.chain().focus().setImage({ src: safe }).run());
    if (!applied) {
      setInputBarError("Enter a valid, safe URL (http, https, mailto, or relative path).");
      return;
    }
    closeInputBar();
    bumpToolbar();
  };

  const removeLink = () => {
    const instance = editorRef.current;
    if (!instance?.isEditable) return;
    instance.chain().focus().unsetLink().run();
    closeInputBar();
    bumpToolbar();
  };

  const rootClasses = [cx("root"), readOnly && !unstyled ? "u-editor-readonly" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} {...mergeProps({ className: rootClasses, style }, rest, ptm("root"))}>
      {showHeader && (
        <div
          ref={toolbarRef}
          role="toolbar"
          aria-label={toolbarLabel}
          {...mergeProps({ className: cx("toolbar") }, ptm("toolbar"))}
        >
          {headerTemplate ?? (
            <>
              <span {...mergeProps({ className: cx("formats") }, ptm("formats"))}>
                <select
                  {...mergeProps(
                    {
                      className: cx("select"),
                      disabled: readOnly || !supports("setHeading"),
                      "aria-label": "Heading level",
                      value: activeHeading,
                      onChange: onHeadingChange,
                    },
                    ptm("header")
                  )}
                >
                  <option value="paragraph">Normal</option>
                  <option value="1">Heading</option>
                  <option value="2">Subheading</option>
                </select>
                <select
                  {...mergeProps(
                    {
                      className: cx("select"),
                      disabled: readOnly || !supports("setFontFamily"),
                      "aria-label": "Font family",
                      value: activeFont,
                      onChange: onFontChange,
                    },
                    ptm("font")
                  )}
                >
                  <option value="">Sans Serif</option>
                  <option value="Georgia, serif">Serif</option>
                  <option value="monospace">Monospace</option>
                </select>
              </span>

              <span {...mergeProps({ className: cx("formats") }, ptm("formats"))}>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("toggleBold"),
                      "aria-label": "Bold",
                      "aria-pressed": isFormatActive("bold"),
                      onClick: () => runCommand("bold"),
                    },
                    ptm("bold")
                  )}
                >
                  B
                </button>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("toggleItalic"),
                      "aria-label": "Italic",
                      "aria-pressed": isFormatActive("italic"),
                      onClick: () => runCommand("italic"),
                    },
                    ptm("italic")
                  )}
                >
                  I
                </button>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("toggleUnderline"),
                      "aria-label": "Underline",
                      "aria-pressed": isFormatActive("underline"),
                      onClick: () => runCommand("underline"),
                    },
                    ptm("underline")
                  )}
                >
                  U
                </button>
              </span>

              <span {...mergeProps({ className: cx("formats") }, ptm("formats"))}>
                <input
                  {...mergeProps(
                    {
                      type: "color",
                      className: cx("colorInput"),
                      disabled: readOnly || !supports("setColor"),
                      "aria-label": "Text color",
                      onChange: onColorChange,
                    },
                    ptm("color")
                  )}
                />
                <input
                  {...mergeProps(
                    {
                      type: "color",
                      className: cx("colorInput"),
                      disabled: readOnly || !supports("setBackgroundColor"),
                      "aria-label": "Background color",
                      onChange: onBackgroundChange,
                    },
                    ptm("background")
                  )}
                />
              </span>

              <span {...mergeProps({ className: cx("formats") }, ptm("formats"))}>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("toggleOrderedList"),
                      "aria-label": "Ordered list",
                      "aria-pressed": isFormatActive("orderedList"),
                      onClick: () => runCommand("orderedList"),
                    },
                    ptm("list")
                  )}
                >
                  1.
                </button>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("toggleBulletList"),
                      "aria-label": "Bullet list",
                      "aria-pressed": isFormatActive("bulletList"),
                      onClick: () => runCommand("bulletList"),
                    },
                    ptm("list")
                  )}
                >
                  •
                </button>
                {ALIGNMENTS.map((option) => (
                  <button
                    key={option.value}
                    {...mergeProps(
                      {
                        type: "button",
                        className: cx("button"),
                        disabled: readOnly || !supports("setTextAlign"),
                        "aria-label": option.label,
                        "aria-pressed": activeAlign === option.value,
                        onClick: () => setAlign(option.value),
                      },
                      ptm("align")
                    )}
                  >
                    {option.text}
                  </button>
                ))}
              </span>

              <span {...mergeProps({ className: cx("formats") }, ptm("formats"))}>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("setLink"),
                      "aria-label": "Link",
                      "aria-pressed": isFormatActive("link"),
                      onClick: () => openInputBar("link"),
                    },
                    ptm("link")
                  )}
                >
                  Link
                </button>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("setImage"),
                      "aria-label": "Image",
                      onClick: () => openInputBar("image"),
                    },
                    ptm("image")
                  )}
                >
                  Img
                </button>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly || !supports("toggleCodeBlock"),
                      "aria-label": "Code block",
                      "aria-pressed": isFormatActive("codeBlock"),
                      onClick: () => runCommand("codeBlock"),
                    },
                    ptm("codeBlock")
                  )}
                >
                  &lt;/&gt;
                </button>
              </span>

              <span {...mergeProps({ className: cx("formats") }, ptm("formats"))}>
                <button
                  {...mergeProps(
                    {
                      type: "button",
                      className: cx("button"),
                      disabled: readOnly,
                      "aria-label": "Clear formatting",
                      onClick: () => runCommand("clean"),
                    },
                    ptm("clean")
                  )}
                >
                  Tx
                </button>
              </span>

              {inputBarMode && !readOnly && (
                <div className={cx("inputBar")}>
                  <input
                    type="url"
                    className={cx("inputField")}
                    aria-label={inputBarMode === "link" ? "Link URL" : "Image URL"}
                    placeholder={
                      inputBarMode === "link"
                        ? "https://example.com"
                        : "https://example.com/image.png"
                    }
                    value={inputBarUrl}
                    onChange={(e) => {
                      setInputBarUrl(e.target.value);
                      setInputBarError("");
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        applyInputBar();
                      } else if (e.key === "Escape") {
                        closeInputBar();
                      }
                    }}
                  />
                  <button
                    type="button"
                    className={cx("button")}
                    aria-label="Apply URL"
                    onClick={applyInputBar}
                  >
                    Apply
                  </button>
                  {inputBarMode === "link" && isFormatActive("link") && (
                    <button
                      type="button"
                      className={cx("button")}
                      aria-label="Remove link"
                      onClick={removeLink}
                    >
                      Remove
                    </button>
                  )}
                  <button
                    type="button"
                    className={cx("button")}
                    aria-label="Cancel"
                    onClick={closeInputBar}
                  >
                    Cancel
                  </button>
                  {inputBarError && <span role="alert">{inputBarError}</span>}
                </div>
              )}
            </>
          )}
        </div>
      )}

      <div
        ref={contentRef}
        {...mergeProps(
          {
            className: cx("content"),
            style: editorStyle,
            "data-empty": isEmpty ? "true" : undefined,
          },
          ptm("content")
        )}
      />
    </div>
  );
});
