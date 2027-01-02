import * as React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render } from "@testing-library/react";
import { Editor, Extension, type AnyExtension } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";

const loadEditorMock = vi.fn(async () => ({
  Editor,
  StarterKit,
  TextStyleKit,
  TextAlign,
  Image,
}));

vi.mock("./load-editor", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./load-editor")>();
  return {
    ...actual,
    loadEditor: () => loadEditorMock(),
  };
});

import { UEditor, type UEditorHandle } from "./index";
import { sanitizeEditorUrl } from "./load-editor";

async function renderEditor(
  props: React.ComponentProps<typeof UEditor> = {},
  ref?: React.Ref<UEditorHandle>
) {
  const utils = render(<UEditor ref={ref} {...props} />);
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
  return utils;
}

afterEach(() => {
  loadEditorMock.mockClear();
  loadEditorMock.mockImplementation(async () => ({
    Editor,
    StarterKit,
    TextStyleKit,
    TextAlign,
    Image,
  }));
});

describe("sanitizeEditorUrl (React)", () => {
  it("allows safe URLs and rejects javascript:/vbscript:/data:text/html", () => {
    expect(sanitizeEditorUrl("https://example.com", "link")).toBe("https://example.com");
    expect(sanitizeEditorUrl("/path", "link")).toBe("/path");
    expect(sanitizeEditorUrl("javascript:alert(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("data:text/html,<script>alert(1)</script>", "image")).toBeNull();
  });
});

describe("UEditor (React, Tiptap 3)", () => {
  it("mounts Tiptap lazily, calls onLoad, and exposes ref handle methods", async () => {
    const onLoad = vi.fn();
    const ref = React.createRef<UEditorHandle>();
    const { unmount } = await renderEditor({ value: "<p>Hello</p>", onLoad }, ref);

    expect(loadEditorMock).toHaveBeenCalledTimes(1);
    expect(onLoad).toHaveBeenCalledTimes(1);
    const editor = ref.current?.getEditor();
    expect(editor).toBeInstanceOf(Editor);
    expect(onLoad.mock.calls[0]?.[0]).toBe(editor);
    expect(ref.current?.getElement()).toBeTruthy();
    expect(ref.current?.getContent()).toBeTruthy();
    expect(ref.current?.getToolbar()).toBeTruthy();
    expect(editor?.getHTML()).toContain("Hello");
    unmount();
  });

  it("logs a clear error and does not throw when optional peers cannot load", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    loadEditorMock.mockRejectedValueOnce(new Error("Missing peer"));
    const onLoad = vi.fn();
    const ref = React.createRef<UEditorHandle>();
    const { unmount } = await renderEditor({ onLoad }, ref);
    expect(onLoad).not.toHaveBeenCalled();
    expect(ref.current?.getEditor()).toBeNull();
    expect(errSpy).toHaveBeenCalled();
    expect(String(errSpy.mock.calls[0]?.[0])).toContain("@tiptap/core");
    errSpy.mockRestore();
    unmount();
  });

  it("keeps every control disabled until the editor has loaded", async () => {
    const { getByLabelText, getByRole, unmount } = render(
      <UEditor extensions={[StarterKit.configure({ link: false })]} />
    );
    const controls = Array.from(
      getByRole("toolbar").querySelectorAll<HTMLButtonElement>("button, select, input")
    );
    expect(controls.every((control) => control.disabled)).toBe(true);
    await act(async () => {
      await Promise.resolve();
    });
    expect(getByLabelText("Link")).toHaveProperty("disabled", true);
    expect(getByLabelText("Image")).toHaveProperty("disabled", false);
    expect(getByLabelText("Clear formatting")).toHaveProperty("disabled", false);
    unmount();
  });

  it("ignores a late peer resolution after unmount", async () => {
    let resolveLoad!: (v: unknown) => void;
    loadEditorMock.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveLoad = resolve;
      }) as never
    );
    const onLoad = vi.fn();
    const { unmount } = render(<UEditor onLoad={onLoad} />);
    unmount();
    resolveLoad({ Editor, StarterKit, TextStyleKit, TextAlign, Image });
    await act(async () => {
      await Promise.resolve();
    });
    expect(onLoad).not.toHaveBeenCalled();
  });

  it("emits null for empty document on text change and syncs readOnly", async () => {
    const onTextChange = vi.fn();
    const ref = React.createRef<UEditorHandle>();
    const { rerender, container, unmount } = await renderEditor(
      { value: "<p>Hello</p>", onTextChange, readOnly: true },
      ref
    );
    const editor = ref.current!.getEditor()!;
    expect(editor.isEditable).toBe(false);
    expect(container.querySelector(".ProseMirror")?.getAttribute("aria-readonly")).toBe("true");
    expect(container.querySelector(".ProseMirror")?.getAttribute("aria-label")).toBe(
      "Rich text editor"
    );

    rerender(
      <UEditor ref={ref} value="<p>Hello</p>" onTextChange={onTextChange} readOnly={false} />
    );
    await act(async () => {});
    expect(editor.isEditable).toBe(true);

    act(() => {
      editor.commands.clearContent(true);
    });
    expect(onTextChange).toHaveBeenCalled();
    const last = onTextChange.mock.calls[onTextChange.mock.calls.length - 1]?.[0];
    expect(last.htmlValue).toBeNull();
    expect(last).not.toHaveProperty("delta");
    unmount();
  });

  it("supports showHeader=false and custom headerTemplate", async () => {
    const hidden = await renderEditor({ showHeader: false });
    expect(hidden.container.querySelector('[role="toolbar"]')).toBeNull();
    hidden.unmount();

    const custom = await renderEditor({
      headerTemplate: <span className="custom-header">Custom</span>,
    });
    expect(custom.container.querySelector(".custom-header")?.textContent).toBe("Custom");
    expect(custom.container.querySelector('button[aria-label="Bold"]')).toBeNull();
    custom.unmount();
  });

  it("uses the inline toolbar input bar for Link and rejects javascript: URLs (D-4)", async () => {
    const ref = React.createRef<UEditorHandle>();
    const { container, unmount } = await renderEditor({ value: "<p>Click me</p>" }, ref);
    const editor = ref.current!.getEditor()!;
    act(() => {
      editor.commands.selectAll();
    });

    fireEvent.click(container.querySelector('button[aria-label="Link"]')!);
    const input = container.querySelector('input[aria-label="Link URL"]') as HTMLInputElement;
    expect(input).toBeTruthy();

    fireEvent.change(input, { target: { value: "javascript:alert(1)" } });
    fireEvent.click(container.querySelector('button[aria-label="Apply URL"]')!);
    expect(container.querySelector('[role="alert"]')).toBeTruthy();
    expect(editor.getHTML()).not.toContain("javascript:");

    fireEvent.change(input, { target: { value: "https://example.com" } });
    fireEvent.click(container.querySelector('button[aria-label="Apply URL"]')!);
    expect(editor.getHTML()).toContain('href="https://example.com"');
    unmount();
  });

  it("strips active XSS content across hostile HTML inputs", async () => {
    const hostile = [
      `<p>a<img src="x" onerror="alert(1)"></p>`,
      `<p>a</p><script>alert(1)</script>`,
      `<p><a href="javascript:alert(1)">l</a></p>`,
      `<p><a href="https://x.test/&quot;&gt;&lt;img src=x onerror=alert(1)&gt;">l</a></p>`,
      `<pre data-language="&quot;&gt;&lt;img src=x onerror=alert(1)&gt;"><code>x</code></pre>`,
    ];
    const ref = React.createRef<UEditorHandle>();
    const { unmount } = await renderEditor({}, ref);
    const editor = ref.current!.getEditor()!;
    for (const html of hostile) {
      act(() => {
        editor.commands.setContent(html);
      });
      const tpl = document.createElement("template");
      tpl.innerHTML = editor.getHTML();
      expect(tpl.content.querySelectorAll("script,[onerror]").length).toBe(0);
      for (const el of tpl.content.querySelectorAll("[href],[src]")) {
        const v = el.getAttribute("href") ?? el.getAttribute("src") ?? "";
        expect(/^\s*javascript:/i.test(v)).toBe(false);
      }
    }
    unmount();
  });
});

describe("UEditor (React) review regressions", () => {
  const mountWithRef = async (props: React.ComponentProps<typeof UEditor> = {}) => {
    const ref = React.createRef<UEditorHandle>();
    const utils = await renderEditor(props, ref);
    return { ...utils, ref, editor: ref.current!.getEditor()! };
  };

  it("lets consumer extensions override the defaults", async () => {
    const { editor, unmount } = await mountWithRef({
      extensions: [StarterKit.configure({ heading: false }), Image.configure({ inline: true })],
    });
    expect(editor.extensionManager.extensions.filter((e) => e.name === "image")).toHaveLength(1);
    expect(editor.schema.nodes.heading).toBeUndefined();
    expect(editor.schema.nodes.image!.spec.inline).toBe(true);
    unmount();
  });

  it("reflects stored marks in aria-pressed", async () => {
    const { editor, getByLabelText, unmount } = await mountWithRef({ defaultValue: "<p>a</p>" });
    act(() => {
      editor.commands.toggleBold();
    });
    expect(getByLabelText("Bold").getAttribute("aria-pressed")).toBe("true");
    unmount();
  });

  it("exposes focus() on the handle and labels the toolbar", async () => {
    const { editor, ref, getByRole, unmount } = await mountWithRef();
    const focus = vi.spyOn(editor.view, "focus");
    act(() => ref.current!.focus());
    await act(() => new Promise((resolve) => requestAnimationFrame(() => resolve(undefined))));
    expect(focus).toHaveBeenCalled();
    expect(getByRole("toolbar").getAttribute("aria-label")).toBe("Editor toolbar");
    unmount();
  });

  it("exposes alignment as toggle buttons", async () => {
    const { editor, getByLabelText, unmount } = await mountWithRef({ defaultValue: "<p>a</p>" });
    act(() => {
      fireEvent.click(getByLabelText("Align center"));
    });
    expect(getByLabelText("Align center").getAttribute("aria-pressed")).toBe("true");
    expect(editor.getHTML()).toContain("text-align: center");
    unmount();
  });

  it.each([
    [undefined, false],
    [[Image.configure({ allowBase64: true })], true],
  ])("accepts data images only when Image allows base64", async (extensions, accepted) => {
    const { editor, container, getByLabelText, queryByRole, unmount } = await mountWithRef({
      extensions,
    });
    act(() => {
      fireEvent.click(getByLabelText("Image"));
    });
    const field = container.querySelector('input[type="url"]')!;
    act(() => {
      fireEvent.change(field, { target: { value: "data:image/png;base64,iVBORw0KGgo=" } });
    });
    act(() => {
      fireEvent.keyDown(field, { key: "Enter" });
    });
    expect(editor.getHTML().includes("data:image")).toBe(accepted);
    expect(queryByRole("alert") !== null).toBe(!accepted);
    unmount();
  });

  it("rejects URLs containing control characters", () => {
    expect(sanitizeEditorUrl("java\tscript:alert(1)", "link")).toBeNull();
  });

  it("renders no component classes anywhere when unstyled", async () => {
    const { container, getByLabelText, unmount } = await mountWithRef({ unstyled: true });
    act(() => {
      fireEvent.click(getByLabelText("Link"));
    });
    expect(container.innerHTML).not.toMatch(/class="[^"]*u-editor/);
    unmount();
  });

  it("keeps pasted hostile HTML inert", async () => {
    const { editor, unmount } = await mountWithRef();
    act(() => {
      editor.view.pasteHTML(
        `<p>a<img src=x onerror="alert(1)"><a href="javascript:alert(1)">l</a></p><script>alert(1)</script>`,
        new Event("paste") as ClipboardEvent
      );
    });
    const tpl = document.createElement("template");
    tpl.innerHTML = editor.getHTML();
    expect(tpl.content.querySelectorAll("script,[onerror]")).toHaveLength(0);
    expect(tpl.content.querySelectorAll('[href^="javascript:"]')).toHaveLength(0);
    unmount();
  });
});

describe("UEditor (React) second review regressions", () => {
  const LINKED = '<p><a href="https://old.example">docs</a></p>';
  const mountWithRef = async (props: React.ComponentProps<typeof UEditor> = {}) => {
    const ref = React.createRef<UEditorHandle>();
    const utils = await renderEditor(props, ref);
    return { ...utils, ref, editor: ref.current!.getEditor()! };
  };

  it("does not let the toolbar edit a read-only editor", async () => {
    const { editor, container, getByLabelText, unmount } = await mountWithRef({
      defaultValue: "<p>a</p>",
      readOnly: true,
    });
    const controls = container.querySelectorAll<HTMLButtonElement>(
      '[role="toolbar"] button, [role="toolbar"] select, [role="toolbar"] input'
    );
    expect(controls.length).toBeGreaterThan(0);
    controls.forEach((control) => expect(control.disabled).toBe(true));
    fireEvent.change(getByLabelText("Heading level"), { target: { value: "1" } });
    expect(editor.getHTML()).toBe("<p>a</p>");
    unmount();
  });

  it("emits no change when readOnly is toggled", async () => {
    const onTextChange = vi.fn();
    const { rerender, unmount } = await mountWithRef({ defaultValue: "<p>a</p>", onTextChange });
    rerender(<UEditor defaultValue="<p>a</p>" onTextChange={onTextChange} readOnly />);
    rerender(<UEditor defaultValue="<p>a</p>" onTextChange={onTextChange} />);
    expect(onTextChange).not.toHaveBeenCalled();
    unmount();
  });

  it("changes the URL of the link under the caret", async () => {
    const { editor, getByLabelText, unmount } = await mountWithRef({ defaultValue: LINKED });
    act(() => {
      editor.commands.setTextSelection(3);
    });
    fireEvent.click(getByLabelText("Link"));
    fireEvent.change(getByLabelText("Link URL"), { target: { value: "https://new.example" } });
    fireEvent.click(getByLabelText("Apply URL"));
    expect(editor.getHTML()).toContain('href="https://new.example"');
    expect(editor.getHTML()).not.toContain("old.example");
    unmount();
  });

  it("asks for a selection instead of silently applying a link to nothing", async () => {
    const { editor, getByLabelText, getByRole, unmount } = await mountWithRef({
      defaultValue: "<p>plain</p>",
    });
    act(() => {
      editor.commands.setTextSelection(3);
    });
    fireEvent.click(getByLabelText("Link"));
    fireEvent.change(getByLabelText("Link URL"), { target: { value: "https://new.example" } });
    fireEvent.click(getByLabelText("Apply URL"));
    expect(getByRole("alert").textContent).toBe("Select the text to link.");
    unmount();
  });

  it("merges pass-through classes and handlers with the toolbar control's own", async () => {
    const onClick = vi.fn();
    const { editor, getByLabelText, unmount } = await mountWithRef({
      defaultValue: "<p>a</p>",
      pt: { bold: { className: "mine", onClick } },
    });
    act(() => {
      editor.commands.selectAll();
    });
    const bold = getByLabelText("Bold");
    expect(bold.className).toContain("u-editor-toolbar-button");
    expect(bold.className).toContain("mine");
    fireEvent.click(bold);
    expect(onClick).toHaveBeenCalled();
    expect(editor.getHTML()).toContain("<strong>a</strong>");
    unmount();
  });
});

describe("UEditor (React) disabled features", () => {
  const TOOLBAR = [
    "Heading level",
    "Font family",
    "Bold",
    "Italic",
    "Underline",
    "Text color",
    "Background color",
    "Ordered list",
    "Bullet list",
    "Align left",
    "Align center",
    "Align right",
    "Justify",
    "Link",
    "Image",
    "Code block",
    "Clear formatting",
  ];
  const disabledLabels = (get: (label: string) => HTMLElement) =>
    TOOLBAR.filter((label) => get(label).hasAttribute("disabled"));
  const FEATURES: [string, () => AnyExtension, string[]][] = [
    ["heading", () => StarterKit.configure({ heading: false }), ["Heading level"]],
    [
      "paragraph",
      () =>
        StarterKit.configure({
          paragraph: false,
          orderedList: false,
          bulletList: false,
          listItem: false,
        }),
      ["Heading level", "Ordered list", "Bullet list"],
    ],
    ["fontFamily", () => TextStyleKit.configure({ fontFamily: false }), ["Font family"]],
    ["bold", () => StarterKit.configure({ bold: false }), ["Bold"]],
    ["italic", () => StarterKit.configure({ italic: false }), ["Italic"]],
    ["underline", () => StarterKit.configure({ underline: false }), ["Underline"]],
    ["color", () => TextStyleKit.configure({ color: false }), ["Text color"]],
    [
      "backgroundColor",
      () => TextStyleKit.configure({ backgroundColor: false }),
      ["Background color"],
    ],
    [
      "textStyle",
      () => TextStyleKit.configure({ textStyle: false }),
      ["Font family", "Text color", "Background color"],
    ],
    ["orderedList", () => StarterKit.configure({ orderedList: false }), ["Ordered list"]],
    ["bulletList", () => StarterKit.configure({ bulletList: false }), ["Bullet list"]],
    [
      "textAlign",
      () => Extension.create({ name: "textAlign" }),
      ["Align left", "Align center", "Align right", "Justify"],
    ],
    ["link", () => StarterKit.configure({ link: false }), ["Link"]],
    ["image", () => Extension.create({ name: "image" }), ["Image"]],
    ["codeBlock", () => StarterKit.configure({ codeBlock: false }), ["Code block"]],
  ];

  it.each(FEATURES)("disables only the controls of %s", async (_name, extension, labels) => {
    const { getByLabelText, unmount } = await renderEditor({ extensions: [extension()] });
    expect(disabledLabels(getByLabelText)).toEqual(labels);
    unmount();
  });

  it("keeps every control disabled when the peers cannot load", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    loadEditorMock.mockRejectedValueOnce(new Error("Missing peer"));
    const { getByLabelText, unmount } = await renderEditor();
    expect(disabledLabels(getByLabelText)).toEqual(TOOLBAR);
    unmount();
  });
});

describe("UEditor (React) consumer StarterKit", () => {
  const linkOptions = (editor: Editor) =>
    editor.extensionManager.extensions.find((extension) => extension.name === "link")!.options;
  const mountKit = async (kit: ReturnType<typeof StarterKit.configure>) => {
    const ref = React.createRef<UEditorHandle>();
    const utils = await renderEditor(
      { extensions: [kit], defaultValue: '<p><a href="ftp://files.example">a</a></p>' },
      ref
    );
    return { editor: ref.current!.getEditor()!, ...utils };
  };

  it("keeps the link policy when the consumer configures StarterKit", async () => {
    const mounted = await mountKit(StarterKit.configure({ heading: false }));
    const { editor } = mounted;
    expect(editor.getHTML()).toBe("<p>a</p>");
    expect(linkOptions(editor)["openOnClick"]).toBe(false);
    mounted.unmount();
  });

  it("lets the consumer's own link options win", async () => {
    const mounted = await mountKit(StarterKit.configure({ link: { openOnClick: true } }));
    const { editor } = mounted;
    expect(linkOptions(editor)["openOnClick"]).toBe(true);
    expect(editor.getHTML()).toBe("<p>a</p>");
    mounted.unmount();
  });
});
