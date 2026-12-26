import { Component } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import { UEditor, U_EDITOR_LOADER, sanitizeEditorUrl } from "./index";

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
    expect(sanitizeEditorUrl("data:image/png;base64,AAAA", "image")).toBe(
      "data:image/png;base64,AAAA"
    );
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
