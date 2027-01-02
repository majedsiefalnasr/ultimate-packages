import { afterEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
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

import { UEditor } from "./index";
import { sanitizeEditorUrl } from "./load-editor";

const editorOf = (wrapper: { vm: unknown }): Editor | null =>
  (wrapper.vm as { getEditor: () => Editor | null }).getEditor();

async function mountEditor(props: Record<string, unknown> = {}, slots?: Record<string, unknown>) {
  const wrapper = mount(UEditor, { props, slots: slots as never });
  await flushPromises();
  return wrapper;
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

describe("sanitizeEditorUrl", () => {
  it("allows http, https, mailto, and relative URLs", () => {
    expect(sanitizeEditorUrl("https://example.com", "link")).toBe("https://example.com");
    expect(sanitizeEditorUrl("http://example.com/a", "link")).toBe("http://example.com/a");
    expect(sanitizeEditorUrl("mailto:user@example.com", "link")).toBe("mailto:user@example.com");
    expect(sanitizeEditorUrl("/docs", "link")).toBe("/docs");
    expect(sanitizeEditorUrl("#section", "link")).toBe("#section");
  });

  it("rejects javascript:, vbscript:, and data:text/html schemes", () => {
    expect(sanitizeEditorUrl("javascript:alert(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("  JaVaScRiPt:alert(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("vbscript:msgbox(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("data:text/html,<script>alert(1)</script>", "link")).toBeNull();
    expect(sanitizeEditorUrl("javascript:alert(1)", "image")).toBeNull();
    expect(sanitizeEditorUrl("data:text/html,<h1>x</h1>", "image")).toBeNull();
  });
});

describe("UEditor (Vue, Tiptap 3)", () => {
  it("mounts Tiptap lazily, emits load with instance, and exposes getEditor()", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>Hello</p>" });
    expect(loadEditorMock).toHaveBeenCalledTimes(1);
    const loaded = wrapper.emitted("load");
    expect(loaded).toHaveLength(1);
    const editor = editorOf(wrapper);
    expect(editor).toBeInstanceOf(Editor);
    expect((loaded?.[0]?.[0] as { instance: Editor }).instance).toBe(editor);
    expect(editor?.getHTML()).toContain("Hello");
    wrapper.unmount();
  });

  it("logs a clear error and does not throw when optional peers cannot load", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    loadEditorMock.mockRejectedValueOnce(new Error("Cannot find module '@tiptap/core'"));
    const wrapper = await mountEditor();
    expect(wrapper.emitted("load")).toBeUndefined();
    expect(editorOf(wrapper)).toBeNull();
    expect(errSpy).toHaveBeenCalled();
    expect(String(errSpy.mock.calls[0]?.[0])).toContain("@tiptap/core");
    errSpy.mockRestore();
    wrapper.unmount();
  });

  it("keeps every control disabled until the editor has loaded", async () => {
    const wrapper = mount(UEditor, {
      props: { extensions: [StarterKit.configure({ link: false })] },
    });
    const disabled = (label: string) =>
      wrapper.get(`[aria-label="${label}"]`).attributes("disabled") !== undefined;
    const controls = wrapper.findAll(
      '[role="toolbar"] button, [role="toolbar"] select, [role="toolbar"] input'
    );
    expect(controls.every((control) => control.attributes("disabled") !== undefined)).toBe(true);
    await flushPromises();
    expect(disabled("Link")).toBe(true);
    expect(disabled("Image")).toBe(false);
    expect(disabled("Clear formatting")).toBe(false);
    wrapper.unmount();
  });

  it("ignores a late peer resolution after unmount", async () => {
    let resolveLoad!: (v: unknown) => void;
    loadEditorMock.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveLoad = resolve;
      }) as never
    );
    const wrapper = mount(UEditor);
    wrapper.unmount();
    resolveLoad({ Editor, StarterKit, TextStyleKit, TextAlign, Image });
    await flushPromises();
    expect(wrapper.emitted("load")).toBeUndefined();
  });

  it("updates editor when modelValue changes and emits '' for empty document", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>Initial</p>" });
    await wrapper.setProps({ modelValue: "<p>Updated</p>" });
    await flushPromises();
    expect(editorOf(wrapper)?.getHTML()).toContain("Updated");

    const editor = editorOf(wrapper)!;
    editor.commands.clearContent(true);
    await flushPromises();
    const updates = wrapper.emitted("update:modelValue");
    expect(updates?.[updates.length - 1]?.[0]).toBe("");
    wrapper.unmount();
  });

  it("applies readonly via setEditable and sets aria-readonly on the surface", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>Read</p>", readonly: true });
    const editor = editorOf(wrapper)!;
    expect(editor.isEditable).toBe(false);
    expect(wrapper.find(".ProseMirror").attributes("aria-readonly")).toBe("true");
    await wrapper.setProps({ readonly: false });
    await flushPromises();
    expect(editor.isEditable).toBe(true);
    wrapper.unmount();
  });

  it("renders default toolbar with accessible roles and aria-pressed state", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>Hello</p>" });
    const toolbar = wrapper.find('[role="toolbar"]');
    expect(toolbar.exists()).toBe(true);
    const boldBtn = wrapper.find('button[aria-label="Bold"]');
    expect(boldBtn.exists()).toBe(true);
    expect(boldBtn.attributes("aria-pressed")).toBe("false");
    expect(wrapper.find(".ProseMirror").attributes("role")).toBe("textbox");
    expect(wrapper.find(".ProseMirror").attributes("aria-multiline")).toBe("true");
    expect(wrapper.find(".ProseMirror").attributes("aria-label")).toBe("Rich text editor");
    await wrapper.setProps({ editorLabel: "Notes" });
    expect(wrapper.find(".ProseMirror").attributes("aria-label")).toBe("Notes");
    wrapper.unmount();
  });

  it("hides toolbar when showHeader is false and supports custom toolbar slot", async () => {
    const hidden = await mountEditor({ showHeader: false });
    expect(hidden.find('[role="toolbar"]').exists()).toBe(false);
    hidden.unmount();

    const custom = await mountEditor(
      {},
      {
        toolbar: () =>
          defineComponent({ render: () => h("span", { class: "custom-tb" }, "Custom") }),
      }
    );
    expect(custom.find('[role="toolbar"]').exists()).toBe(true);
    expect(custom.find('button[aria-label="Bold"]').exists()).toBe(false);
    custom.unmount();
  });

  it("uses the inline toolbar input bar for Link and rejects javascript: URLs (D-4)", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>Click me</p>" });
    const editor = editorOf(wrapper)!;
    editor.commands.selectAll();

    await wrapper.find('button[aria-label="Link"]').trigger("click");
    const input = wrapper.find('input[aria-label="Link URL"]');
    expect(input.exists()).toBe(true);

    await input.setValue("javascript:alert(1)");
    await wrapper.find('button[aria-label="Apply URL"]').trigger("click");
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    expect(editor.getHTML()).not.toContain("javascript:");

    await input.setValue("https://example.com");
    await wrapper.find('button[aria-label="Apply URL"]').trigger("click");
    expect(editor.getHTML()).toContain('href="https://example.com"');
    wrapper.unmount();
  });

  it("inserts valid images via the inline toolbar input bar and rejects unsafe schemes", async () => {
    const wrapper = await mountEditor({ modelValue: "<p></p>" });
    const editor = editorOf(wrapper)!;

    await wrapper.find('button[aria-label="Image"]').trigger("click");
    const input = wrapper.find('input[aria-label="Image URL"]');
    expect(input.exists()).toBe(true);

    await input.setValue("data:text/html,<script>alert(1)</script>");
    await wrapper.find('button[aria-label="Apply URL"]').trigger("click");
    expect(wrapper.find('[role="alert"]').exists()).toBe(true);
    expect(editor.getHTML()).not.toContain("<img");

    await input.setValue("https://example.com/pic.png");
    await wrapper.find('button[aria-label="Apply URL"]').trigger("click");
    expect(editor.getHTML()).toContain('src="https://example.com/pic.png"');
    wrapper.unmount();
  });

  it("emits text-change without Quill delta, plus selection-change, focus, and blur", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>A</p>" });
    const editor = editorOf(wrapper)!;
    editor.commands.insertContent("B");
    editor.commands.focus();
    editor.commands.blur();
    await flushPromises();

    const tc = wrapper.emitted("text-change");
    expect(tc?.length).toBeGreaterThan(0);
    const payload = tc?.[0]?.[0] as Record<string, unknown>;
    expect(payload).toHaveProperty("htmlValue");
    expect(payload).toHaveProperty("textValue");
    expect(payload).toHaveProperty("source");
    expect(payload).toHaveProperty("instance");
    expect(payload).not.toHaveProperty("delta");

    expect(wrapper.emitted("selection-change")?.length).toBeGreaterThan(0);
    wrapper.unmount();
  });

  it("strips active XSS content across hostile HTML inputs", async () => {
    const hostile = [
      `<p>a<img src="x" onerror="alert(1)"></p>`,
      `<p>a</p><script>alert(1)</script>`,
      `<p><a href="javascript:alert(1)">l</a></p>`,
      `<p><a href="https://x.test/&quot;&gt;&lt;img src=x onerror=alert(1)&gt;">l</a></p>`,
      `<pre data-language="&quot;&gt;&lt;img src=x onerror=alert(1)&gt;"><code>x</code></pre>`,
    ];
    const wrapper = await mountEditor();
    const editor = editorOf(wrapper)!;
    for (const html of hostile) {
      editor.commands.setContent(html);
      const out = editor.getHTML();
      const tpl = document.createElement("template");
      tpl.innerHTML = out;
      expect(tpl.content.querySelectorAll("script,[onerror]").length).toBe(0);
      for (const el of tpl.content.querySelectorAll("[href],[src]")) {
        const v = el.getAttribute("href") ?? el.getAttribute("src") ?? "";
        expect(/^\s*javascript:/i.test(v)).toBe(false);
      }
    }
    wrapper.unmount();
  });
});

describe("UEditor (Vue) review regressions", () => {
  it("lets consumer extensions override the defaults", async () => {
    const wrapper = await mountEditor({
      extensions: [StarterKit.configure({ heading: false }), Image.configure({ inline: true })],
    });
    const editor = editorOf(wrapper)!;
    expect(editor.extensionManager.extensions.filter((e) => e.name === "image")).toHaveLength(1);
    expect(editor.schema.nodes.heading).toBeUndefined();
    expect(editor.schema.nodes.image!.spec.inline).toBe(true);
    wrapper.unmount();
  });

  it("reflects stored marks in aria-pressed", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>a</p>" });
    editorOf(wrapper)!.commands.toggleBold();
    await flushPromises();
    expect(wrapper.find('[aria-label="Bold"]').attributes("aria-pressed")).toBe("true");
    wrapper.unmount();
  });

  it("offers Remove link only when the selection is a link", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>plain</p>" });
    await wrapper.find('[aria-label="Link"]').trigger("click");
    expect(wrapper.find('[aria-label="Remove link"]').exists()).toBe(false);
    wrapper.unmount();
  });

  it("exposes alignment as toggle buttons", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>a</p>" });
    const center = wrapper.find('[aria-label="Align center"]');
    await center.trigger("click");
    expect(center.attributes("aria-pressed")).toBe("true");
    expect(editorOf(wrapper)!.getHTML()).toContain("text-align: center");
    wrapper.unmount();
  });

  it("accepts data images only when the Image extension allows base64", async () => {
    const data = "data:image/png;base64,iVBORw0KGgo=";
    for (const [extensions, accepted] of [
      [undefined, false],
      [[Image.configure({ allowBase64: true })], true],
    ] as const) {
      const wrapper = await mountEditor({ extensions });
      await wrapper.find('[aria-label="Image"]').trigger("click");
      const field = wrapper.find('input[type="url"]');
      await field.setValue(data);
      await field.trigger("keydown.enter");
      expect(editorOf(wrapper)!.getHTML().includes("data:image")).toBe(accepted);
      expect(wrapper.find('[role="alert"]').exists()).toBe(!accepted);
      wrapper.unmount();
    }
  });

  it("rejects URLs containing control characters", () => {
    expect(sanitizeEditorUrl("java\tscript:alert(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("java\nscript:alert(1)", "image")).toBeNull();
  });

  it("renders no component classes anywhere when unstyled", async () => {
    const wrapper = await mountEditor({ unstyled: true });
    await wrapper.find('[aria-label="Link"]').trigger("click");
    expect(wrapper.html()).not.toMatch(/class="[^"]*u-editor/);
    wrapper.unmount();
  });

  it("keeps pasted hostile HTML inert", async () => {
    const wrapper = await mountEditor();
    const editor = editorOf(wrapper)!;
    editor.view.pasteHTML(
      `<p>a<img src=x onerror="alert(1)"><a href="javascript:alert(1)">l</a></p><script>alert(1)</script>`,
      new Event("paste") as ClipboardEvent
    );
    const tpl = document.createElement("template");
    tpl.innerHTML = editor.getHTML();
    expect(tpl.content.querySelectorAll("script,[onerror]")).toHaveLength(0);
    expect(tpl.content.querySelectorAll('[href^="javascript:"]')).toHaveLength(0);
    wrapper.unmount();
  });
});

describe("UEditor (Vue) second review regressions", () => {
  const LINKED = '<p><a href="https://old.example">docs</a></p>';

  it("does not let the toolbar edit a read-only editor", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>a</p>", readonly: true });
    const editor = editorOf(wrapper)!;
    for (const control of wrapper.findAll(
      '[role="toolbar"] button, [role="toolbar"] select, [role="toolbar"] input'
    )) {
      expect(control.attributes("disabled")).toBeDefined();
    }
    const vm = wrapper.vm as unknown as { runCommand(name: string): void };
    vm.runCommand("bulletList");
    expect(editor.getHTML()).toBe("<p>a</p>");
    wrapper.unmount();
  });

  it("emits no change when readonly is toggled", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>a</p>" });
    await wrapper.setProps({ readonly: true });
    await wrapper.setProps({ readonly: false });
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    expect(wrapper.emitted("text-change")).toBeUndefined();
    wrapper.unmount();
  });

  it("changes the URL of the link under the caret", async () => {
    const wrapper = await mountEditor({ modelValue: LINKED });
    const editor = editorOf(wrapper)!;
    editor.commands.setTextSelection(3);
    await wrapper.find('[aria-label="Link"]').trigger("click");
    await wrapper.find('[aria-label="Link URL"]').setValue("https://new.example");
    await wrapper.find('[aria-label="Apply URL"]').trigger("click");
    expect(editor.getHTML()).toContain('href="https://new.example"');
    expect(editor.getHTML()).not.toContain("old.example");
    wrapper.unmount();
  });

  it("asks for a selection instead of silently applying a link to nothing", async () => {
    const wrapper = await mountEditor({ modelValue: "<p>plain</p>" });
    editorOf(wrapper)!.commands.setTextSelection(3);
    await wrapper.find('[aria-label="Link"]').trigger("click");
    await wrapper.find('[aria-label="Link URL"]').setValue("https://new.example");
    await wrapper.find('[aria-label="Apply URL"]').trigger("click");
    expect(wrapper.find('[role="alert"]').text()).toBe("Select the text to link.");
    wrapper.unmount();
  });
});

describe("UEditor (Vue) disabled features", () => {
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
  const disabledLabels = (wrapper: Awaited<ReturnType<typeof mountEditor>>) =>
    TOOLBAR.filter(
      (label) => wrapper.find(`[aria-label="${label}"]`).attributes("disabled") !== undefined
    );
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
    const wrapper = await mountEditor({ extensions: [extension()] });
    expect(disabledLabels(wrapper)).toEqual(labels);
    wrapper.unmount();
  });

  it("keeps every control disabled when the peers cannot load", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    loadEditorMock.mockRejectedValueOnce(new Error("Missing peer"));
    const wrapper = await mountEditor();
    expect(disabledLabels(wrapper)).toEqual(TOOLBAR);
    wrapper.unmount();
  });
});

describe("UEditor (Vue) consumer StarterKit", () => {
  const linkOptions = (editor: Editor) =>
    editor.extensionManager.extensions.find((extension) => extension.name === "link")!.options;
  const mountKit = async (kit: ReturnType<typeof StarterKit.configure>) => {
    const wrapper = await mountEditor({
      extensions: [kit],
      modelValue: '<p><a href="ftp://files.example">a</a></p>',
    });
    return { wrapper, editor: editorOf(wrapper)! };
  };

  it("keeps the link policy when the consumer configures StarterKit", async () => {
    const mounted = await mountKit(StarterKit.configure({ heading: false }));
    const { editor } = mounted;
    expect(editor.getHTML()).toBe("<p>a</p>");
    expect(linkOptions(editor)["openOnClick"]).toBe(false);
    mounted.wrapper.unmount();
  });

  it("lets the consumer's own link options win", async () => {
    const mounted = await mountKit(StarterKit.configure({ link: { openOnClick: true } }));
    const { editor } = mounted;
    expect(linkOptions(editor)["openOnClick"]).toBe(true);
    expect(editor.getHTML()).toBe("<p>a</p>");
    mounted.wrapper.unmount();
  });
});
