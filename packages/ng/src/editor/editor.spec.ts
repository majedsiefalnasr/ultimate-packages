import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Editor, Extension, type AnyExtension } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import { UEditor, U_EDITOR_LOADER } from "./index";
import { sanitizeEditorUrl } from "./load-editor";

const realMods = async () => ({
  Editor,
  StarterKit,
  TextStyleKit,
  TextAlign,
  Image,
});

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("sanitizeEditorUrl (Angular)", () => {
  it("allows safe URLs and rejects javascript:/vbscript:/data:text/html", () => {
    expect(sanitizeEditorUrl("https://example.com", "link")).toBe("https://example.com");
    expect(sanitizeEditorUrl("/path", "link")).toBe("/path");
    expect(sanitizeEditorUrl("mailto:a@b.com", "link")).toBe("mailto:a@b.com");
    expect(sanitizeEditorUrl("javascript:alert(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("vbscript:msgbox(1)", "link")).toBeNull();
    expect(sanitizeEditorUrl("data:text/html,<script>alert(1)</script>", "image")).toBeNull();
    expect(sanitizeEditorUrl("data:image/png;base64,AAAA", "image")).toBeNull();
    expect(sanitizeEditorUrl("data:image/png;base64,AAAA", "image", true)).toBe(
      "data:image/png;base64,AAAA"
    );
    expect(sanitizeEditorUrl("java\tscript:alert(1)", "link")).toBeNull();
  });
});

describe("UEditor (Angular, Tiptap 3)", () => {
  const loaderSpy = vi.fn(realMods);

  beforeEach(() => {
    loaderSpy.mockReset();
    loaderSpy.mockImplementation(realMods);
    TestBed.configureTestingModule({
      providers: [{ provide: U_EDITOR_LOADER, useValue: loaderSpy }],
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("mounts Tiptap lazily, emits onInit, and exposes getEditor()", async () => {
    const fixture = TestBed.createComponent(UEditor);
    const onInit = vi.fn();
    fixture.componentInstance.onInit.subscribe(onInit);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();

    expect(loaderSpy).toHaveBeenCalledTimes(1);
    expect(onInit).toHaveBeenCalledTimes(1);
    const editor = fixture.componentInstance.getEditor();
    expect(editor).toBeInstanceOf(Editor);
    expect(onInit.mock.calls[0]?.[0].editor).toBe(editor);
    fixture.destroy();
  });

  it("logs a clear error and does not throw when optional peers cannot load", async () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    loaderSpy.mockRejectedValueOnce(new Error("Missing peer"));
    const fixture = TestBed.createComponent(UEditor);
    const onInit = vi.fn();
    fixture.componentInstance.onInit.subscribe(onInit);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();

    expect(onInit).not.toHaveBeenCalled();
    expect(fixture.componentInstance.getEditor()).toBeNull();
    expect(errSpy).toHaveBeenCalled();
    expect(String(errSpy.mock.calls[0]?.[0])).toContain("@tiptap/core");
    fixture.destroy();
  });

  it("keeps every control disabled until the editor has loaded", async () => {
    const fixture = TestBed.createComponent(UEditor);
    fixture.componentRef.setInput("extensions", [StarterKit.configure({ link: false })]);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const disabled = (label: string) =>
      host.querySelector(`[aria-label="${label}"]`)!.hasAttribute("disabled");
    const controls = Array.from(
      host.querySelectorAll(
        '[role="toolbar"] button, [role="toolbar"] select, [role="toolbar"] input'
      )
    );
    expect(controls.every((control) => control.hasAttribute("disabled"))).toBe(true);
    await flush();
    fixture.detectChanges();
    expect(disabled("Link")).toBe(true);
    expect(disabled("Image")).toBe(false);
    expect(disabled("Clear formatting")).toBe(false);
    fixture.destroy();
  });

  it("ignores a late peer resolution after destroy", async () => {
    let resolveLoad!: (v: Awaited<ReturnType<typeof realMods>>) => void;
    loaderSpy.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveLoad = resolve;
      })
    );
    const fixture = TestBed.createComponent(UEditor);
    const onInit = vi.fn();
    fixture.componentInstance.onInit.subscribe(onInit);
    fixture.detectChanges();
    fixture.destroy();

    resolveLoad(await realMods());
    await flush();
    expect(onInit).not.toHaveBeenCalled();
  });

  it("supports ControlValueAccessor writeValue, disabled state, and empty-as-null emit", async () => {
    @Component({
      standalone: true,
      imports: [ReactiveFormsModule, UEditor],
      template: `<u-editor [formControl]="ctrl"></u-editor>`,
    })
    class Host {
      ctrl = new FormControl<string | null>("<p>Initial</p>");
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();

    const editorEl = fixture.nativeElement.querySelector(".ProseMirror") as HTMLElement;
    expect(editorEl.innerHTML).toContain("Initial");
    expect(editorEl.getAttribute("aria-label")).toBe("Rich text editor");

    fixture.componentInstance.ctrl.setValue("<p>Updated</p>");
    fixture.detectChanges();
    expect(editorEl.innerHTML).toContain("Updated");

    fixture.componentInstance.ctrl.disable();
    fixture.detectChanges();
    expect(editorEl.getAttribute("aria-readonly")).toBe("true");

    fixture.componentInstance.ctrl.enable();
    fixture.detectChanges();
    expect(editorEl.getAttribute("aria-readonly")).toBeNull();

    const cmp = fixture.debugElement.children[0].componentInstance as UEditor;
    cmp.getEditor()!.commands.clearContent(true);
    fixture.detectChanges();
    expect(fixture.componentInstance.ctrl.value).toBeNull();
    fixture.destroy();
  });

  it("uses the inline toolbar input bar for Link and rejects javascript: URLs (D-4)", async () => {
    const fixture = TestBed.createComponent(UEditor);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();

    const editor = fixture.componentInstance.getEditor()!;
    editor.commands.setContent("<p>Click me</p>");
    editor.commands.selectAll();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('button[aria-label="Link"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    const input = el.querySelector('input[aria-label="Link URL"]') as HTMLInputElement;
    expect(input).toBeTruthy();

    input.value = "javascript:alert(1)";
    input.dispatchEvent(new Event("input"));
    fixture.detectChanges();
    (el.querySelector('button[aria-label="Apply URL"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('[role="alert"]')).toBeTruthy();
    expect(editor.getHTML()).not.toContain("javascript:");

    input.value = "https://example.com";
    input.dispatchEvent(new Event("input"));
    fixture.detectChanges();
    (el.querySelector('button[aria-label="Apply URL"]') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(editor.getHTML()).toContain('href="https://example.com"');
    fixture.destroy();
  });

  it("strips active XSS content across hostile HTML inputs", async () => {
    const hostile = [
      `<p>a<img src="x" onerror="alert(1)"></p>`,
      `<p>a</p><script>alert(1)</script>`,
      `<p><a href="javascript:alert(1)">l</a></p>`,
      `<p><a href="https://x.test/&quot;&gt;&lt;img src=x onerror=alert(1)&gt;">l</a></p>`,
      `<pre data-language="&quot;&gt;&lt;img src=x onerror=alert(1)&gt;"><code>x</code></pre>`,
    ];
    const fixture = TestBed.createComponent(UEditor);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();

    const editor = fixture.componentInstance.getEditor()!;
    for (const html of hostile) {
      editor.commands.setContent(html);
      const tpl = document.createElement("template");
      tpl.innerHTML = editor.getHTML();
      expect(tpl.content.querySelectorAll("script,[onerror]").length).toBe(0);
      for (const node of tpl.content.querySelectorAll("[href],[src]")) {
        const v = node.getAttribute("href") ?? node.getAttribute("src") ?? "";
        expect(/^\s*javascript:/i.test(v)).toBe(false);
      }
    }
    fixture.destroy();
  });
});

describe("UEditor (Angular) review regressions", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: U_EDITOR_LOADER, useValue: realMods }],
    });
  });

  async function mount(inputs: Record<string, unknown> = {}) {
    const fixture = TestBed.createComponent(UEditor);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const byLabel = (label: string) => host.querySelector<HTMLElement>(`[aria-label="${label}"]`)!;
    return { fixture, host, byLabel, editor: fixture.componentInstance.getEditor()! };
  }

  it("lets consumer extensions override the defaults", async () => {
    const { fixture, editor } = await mount({
      extensions: [StarterKit.configure({ heading: false }), Image.configure({ inline: true })],
    });
    expect(editor.extensionManager.extensions.filter((e) => e.name === "image")).toHaveLength(1);
    expect(editor.schema.nodes["heading"]).toBeUndefined();
    expect(editor.schema.nodes["image"]!.spec.inline).toBe(true);
    fixture.destroy();
  });

  it("reflects stored marks in aria-pressed and labels the toolbar", async () => {
    const { fixture, byLabel, editor, host } = await mount();
    editor.commands.toggleBold();
    fixture.detectChanges();
    expect(byLabel("Bold").getAttribute("aria-pressed")).toBe("true");
    expect(host.querySelector('[role="toolbar"]')!.getAttribute("aria-label")).toBe(
      "Editor toolbar"
    );
    fixture.destroy();
  });

  it("exposes alignment as toggle buttons", async () => {
    const { fixture, byLabel, editor } = await mount();
    byLabel("Align center").click();
    fixture.detectChanges();
    expect(byLabel("Align center").getAttribute("aria-pressed")).toBe("true");
    expect(editor.getHTML()).toContain("text-align: center");
    fixture.destroy();
  });

  it.each([
    [undefined, false],
    [[Image.configure({ allowBase64: true })], true],
  ])("accepts data images only when Image allows base64", async (extensions, accepted) => {
    const { fixture, host, byLabel, editor } = await mount({ extensions });
    byLabel("Image").click();
    fixture.detectChanges();
    const field = host.querySelector<HTMLInputElement>('input[type="url"]')!;
    field.value = "data:image/png;base64,iVBORw0KGgo=";
    field.dispatchEvent(new Event("input"));
    byLabel("Apply URL").click();
    fixture.detectChanges();
    expect(editor.getHTML().includes("data:image")).toBe(accepted);
    expect(host.querySelector('[role="alert"]') !== null).toBe(!accepted);
    fixture.destroy();
  });

  it("renders no component classes anywhere when unstyled", async () => {
    const { fixture, host, byLabel } = await mount({ unstyled: true });
    byLabel("Link").click();
    fixture.detectChanges();
    expect(host.outerHTML).not.toMatch(/class="[^"]*u-editor/);
    fixture.destroy();
  });

  it("keeps pasted hostile HTML inert", async () => {
    const { fixture, editor } = await mount();
    editor.view.pasteHTML(
      `<p>a<img src=x onerror="alert(1)"><a href="javascript:alert(1)">l</a></p><script>alert(1)</script>`,
      new Event("paste") as ClipboardEvent
    );
    const tpl = document.createElement("template");
    tpl.innerHTML = editor.getHTML();
    expect(tpl.content.querySelectorAll("script,[onerror]")).toHaveLength(0);
    expect(tpl.content.querySelectorAll('[href^="javascript:"]')).toHaveLength(0);
    fixture.destroy();
  });
});

describe("UEditor (Angular) second review regressions", () => {
  const LINKED = '<p><a href="https://old.example">docs</a></p>';
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: U_EDITOR_LOADER, useValue: realMods }],
    });
  });

  async function mount(content: string, inputs: Record<string, unknown> = {}) {
    const fixture = TestBed.createComponent(UEditor);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    fixture.componentInstance.writeValue(content);
    const onChange = vi.fn();
    fixture.componentInstance.registerOnChange(onChange);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;
    const byLabel = <T extends HTMLElement = HTMLElement>(label: string) =>
      host.querySelector<T>(`[aria-label="${label}"]`)!;
    const click = (label: string) => {
      byLabel(label).click();
      fixture.detectChanges();
    };
    const type = (label: string, value: string) => {
      const input = byLabel<HTMLInputElement>(label);
      input.value = value;
      input.dispatchEvent(new Event("input"));
      fixture.detectChanges();
    };
    const editor = fixture.componentInstance.getEditor()!;
    return { fixture, host, byLabel, click, type, editor, onChange };
  }

  it("does not let the toolbar edit a read-only editor", async () => {
    const { fixture, host, byLabel, editor } = await mount("<p>a</p>", { readonly: true });
    const controls = host.querySelectorAll<HTMLButtonElement>(
      '[role="toolbar"] button, [role="toolbar"] select, [role="toolbar"] input'
    );
    expect(controls.length).toBeGreaterThan(0);
    controls.forEach((control) => expect(control.disabled).toBe(true));
    const heading = byLabel<HTMLSelectElement>("Heading level");
    heading.value = "1";
    heading.dispatchEvent(new Event("change"));
    expect(editor.getHTML()).toBe("<p>a</p>");
    fixture.destroy();
  });

  it("reports no change when readonly or the form's disabled state is toggled", async () => {
    const { fixture, onChange } = await mount("<p>a</p>");
    fixture.componentRef.setInput("readonly", true);
    fixture.detectChanges();
    fixture.componentRef.setInput("readonly", false);
    fixture.detectChanges();
    fixture.componentInstance.setDisabledState(true);
    fixture.componentInstance.setDisabledState(false);
    expect(onChange).not.toHaveBeenCalled();
    fixture.destroy();
  });

  it("changes the URL of the link under the caret", async () => {
    const { fixture, click, type, editor } = await mount(LINKED);
    editor.commands.setTextSelection(3);
    click("Link");
    type("Link URL", "https://new.example");
    click("Apply URL");
    expect(editor.getHTML()).toContain('href="https://new.example"');
    expect(editor.getHTML()).not.toContain("old.example");
    fixture.destroy();
  });

  it("asks for a selection instead of silently applying a link to nothing", async () => {
    const { fixture, host, click, type, editor } = await mount("<p>plain</p>");
    editor.commands.setTextSelection(3);
    click("Link");
    type("Link URL", "https://new.example");
    click("Apply URL");
    expect(host.querySelector('[role="alert"]')!.textContent!.trim()).toBe(
      "Select the text to link."
    );
    fixture.destroy();
  });
});

describe("UEditor (Angular) disabled features", () => {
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
  const disabledLabels = (host: HTMLElement) =>
    TOOLBAR.filter((label) =>
      host.querySelector(`[aria-label="${label}"]`)!.hasAttribute("disabled")
    );
  const mountWith = async (extensions: AnyExtension[], loader = realMods) => {
    TestBed.configureTestingModule({
      providers: [{ provide: U_EDITOR_LOADER, useValue: loader }],
    });
    const fixture = TestBed.createComponent(UEditor);
    fixture.componentRef.setInput("extensions", extensions);
    fixture.detectChanges();
    await flush();
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };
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
    expect(disabledLabels(await mountWith([extension()]))).toEqual(labels);
  });

  it("keeps every control disabled when the peers cannot load", async () => {
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    const host = await mountWith([], () => Promise.reject(new Error("Missing peer")));
    expect(disabledLabels(host)).toEqual(TOOLBAR);
  });
});

describe("UEditor (Angular) consumer StarterKit", () => {
  const linkOptions = (editor: Editor) =>
    editor.extensionManager.extensions.find((extension) => extension.name === "link")!.options;
  const mountKit = async (kit: ReturnType<typeof StarterKit.configure>) => {
    TestBed.configureTestingModule({
      providers: [{ provide: U_EDITOR_LOADER, useValue: realMods }],
    });
    const fixture = TestBed.createComponent(UEditor);
    fixture.componentRef.setInput("extensions", [kit]);
    fixture.componentInstance.writeValue('<p><a href="ftp://files.example">a</a></p>');
    fixture.detectChanges();
    await flush();
    return { fixture, editor: fixture.componentInstance.getEditor()! };
  };

  it("keeps the link policy when the consumer configures StarterKit", async () => {
    const mounted = await mountKit(StarterKit.configure({ heading: false }));
    const { editor } = mounted;
    expect(editor.getHTML()).toBe("<p>a</p>");
    expect(linkOptions(editor)["openOnClick"]).toBe(false);
    mounted.fixture.destroy();
  });

  it("lets the consumer's own link options win", async () => {
    const mounted = await mountKit(StarterKit.configure({ link: { openOnClick: true } }));
    const { editor } = mounted;
    expect(linkOptions(editor)["openOnClick"]).toBe(true);
    expect(editor.getHTML()).toBe("<p>a</p>");
    mounted.fixture.destroy();
  });
});
