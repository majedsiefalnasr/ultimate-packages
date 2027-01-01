<template>
  <div :class="[cx('root'), { 'u-editor-readonly': readonly && !unstyled }]" v-bind="ptmi('root')">
    <div
      v-if="showHeader"
      role="toolbar"
      :aria-label="toolbarLabel"
      :class="cx('toolbar')"
      v-bind="ptm('toolbar')"
    >
      <slot name="toolbar">
        <span :class="cx('formats')" v-bind="ptm('formats')">
          <select
            :class="cx('select')"
            :disabled="readonly || !supports('setHeading')"
            aria-label="Heading level"
            :value="activeHeading"
            v-bind="ptm('header')"
            @change="onHeadingChange($event)"
          >
            <option value="paragraph">Normal</option>
            <option value="1">Heading</option>
            <option value="2">Subheading</option>
          </select>
          <select
            :class="cx('select')"
            :disabled="readonly || !supports('setFontFamily')"
            aria-label="Font family"
            :value="activeFont"
            v-bind="ptm('font')"
            @change="onFontChange($event)"
          >
            <option value="">Sans Serif</option>
            <option value="Georgia, serif">Serif</option>
            <option value="monospace">Monospace</option>
          </select>
        </span>

        <span :class="cx('formats')" v-bind="ptm('formats')">
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('toggleBold')"
            aria-label="Bold"
            :aria-pressed="isFormatActive('bold')"
            v-bind="ptm('bold')"
            @click="runCommand('bold')"
          >
            B
          </button>
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('toggleItalic')"
            aria-label="Italic"
            :aria-pressed="isFormatActive('italic')"
            v-bind="ptm('italic')"
            @click="runCommand('italic')"
          >
            I
          </button>
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('toggleUnderline')"
            aria-label="Underline"
            :aria-pressed="isFormatActive('underline')"
            v-bind="ptm('underline')"
            @click="runCommand('underline')"
          >
            U
          </button>
        </span>

        <span :class="cx('formats')" v-bind="ptm('formats')">
          <input
            type="color"
            :class="cx('colorInput')"
            :disabled="readonly || !supports('setColor')"
            aria-label="Text color"
            v-bind="ptm('color')"
            @input="onColorChange($event)"
          />
          <input
            type="color"
            :class="cx('colorInput')"
            :disabled="readonly || !supports('setBackgroundColor')"
            aria-label="Background color"
            v-bind="ptm('background')"
            @input="onBackgroundChange($event)"
          />
        </span>

        <span :class="cx('formats')" v-bind="ptm('formats')">
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('toggleOrderedList')"
            aria-label="Ordered list"
            :aria-pressed="isFormatActive('orderedList')"
            v-bind="ptm('list')"
            @click="runCommand('orderedList')"
          >
            1.
          </button>
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('toggleBulletList')"
            aria-label="Bullet list"
            :aria-pressed="isFormatActive('bulletList')"
            v-bind="ptm('list')"
            @click="runCommand('bulletList')"
          >
            •
          </button>
          <button
            v-for="option in alignments"
            :key="option.value"
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('setTextAlign')"
            :aria-label="option.label"
            :aria-pressed="activeAlign === option.value"
            v-bind="ptm('align')"
            @click="setAlign(option.value)"
          >
            {{ option.text }}
          </button>
        </span>

        <span :class="cx('formats')" v-bind="ptm('formats')">
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('setLink')"
            aria-label="Link"
            :aria-pressed="isFormatActive('link')"
            v-bind="ptm('link')"
            @click="openInputBar('link')"
          >
            Link
          </button>
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('setImage')"
            aria-label="Image"
            v-bind="ptm('image')"
            @click="openInputBar('image')"
          >
            Img
          </button>
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly || !supports('toggleCodeBlock')"
            aria-label="Code block"
            :aria-pressed="isFormatActive('codeBlock')"
            v-bind="ptm('codeBlock')"
            @click="runCommand('codeBlock')"
          >
            &lt;/&gt;
          </button>
        </span>

        <span :class="cx('formats')" v-bind="ptm('formats')">
          <button
            type="button"
            :class="cx('button')"
            :disabled="readonly"
            aria-label="Clear formatting"
            v-bind="ptm('clean')"
            @click="runCommand('clean')"
          >
            Tx
          </button>
        </span>

        <div v-if="inputBarMode && !readonly" :class="cx('inputBar')">
          <input
            type="url"
            :class="cx('inputField')"
            :aria-label="inputBarMode === 'link' ? 'Link URL' : 'Image URL'"
            :placeholder="
              inputBarMode === 'link' ? 'https://example.com' : 'https://example.com/image.png'
            "
            :value="inputBarUrl"
            @input="onInputBarChange($event)"
            @keydown.enter.prevent="applyInputBar()"
            @keydown.escape="closeInputBar()"
          />
          <button
            type="button"
            :class="cx('button')"
            aria-label="Apply URL"
            @click="applyInputBar()"
          >
            Apply
          </button>
          <button
            v-if="inputBarMode === 'link' && isFormatActive('link')"
            type="button"
            :class="cx('button')"
            aria-label="Remove link"
            @click="removeLink()"
          >
            Remove
          </button>
          <button type="button" :class="cx('button')" aria-label="Cancel" @click="closeInputBar()">
            Cancel
          </button>
          <span v-if="inputBarError" role="alert">{{ inputBarError }}</span>
        </div>
      </slot>
    </div>

    <div
      ref="content"
      :class="cx('content')"
      :style="editorStyle"
      :data-empty="isEmpty ? 'true' : undefined"
      v-bind="ptm('content')"
    ></div>
  </div>
</template>
<script>
// Ultimate-owned `UEditor` built on Tiptap 3 (ADR-110, amending ADR-055).
// Optional peers are loaded lazily via `load-editor.ts` so consumers who do not
// use Editor pay nothing. Editor is NOT an HTML sanitizer: sanitize untrusted
// HTML in the consuming application before storing or rendering it outside Editor.
import { markRaw } from "vue";
import { createBaseEditor } from "./BaseEditor";
import {
  allowsDataImages,
  buildEditorExtensions,
  loadEditor,
  sanitizeEditorUrl,
  supportsCommand,
} from "./load-editor";

const ALIGNMENTS = [
  { value: "left", label: "Align left", text: "L" },
  { value: "center", label: "Align center", text: "C" },
  { value: "right", label: "Align right", text: "R" },
  { value: "justify", label: "Justify", text: "J" },
];

const INSTALL_HINT =
  "npm install @tiptap/core @tiptap/pm @tiptap/starter-kit @tiptap/extension-text-style @tiptap/extension-text-align @tiptap/extension-image";

export default {
  name: "UEditor",
  extends: createBaseEditor(),
  inheritAttrs: false,
  emits: [
    "update:modelValue",
    "value-change",
    "text-change",
    "selection-change",
    "focus",
    "blur",
    "load",
  ],
  data() {
    return {
      alignments: ALIGNMENTS,
      editorInstance: null,
      isEmpty: true,
      toolbarTick: 0,
      inputBarMode: null,
      inputBarUrl: "",
      inputBarError: "",
    };
  },
  computed: {
    activeHeading() {
      void this.toolbarTick;
      const editor = this.editorInstance;
      if (!editor) return "paragraph";
      if (editor.isActive("heading", { level: 1 })) return "1";
      if (editor.isActive("heading", { level: 2 })) return "2";
      return "paragraph";
    },
    activeFont() {
      void this.toolbarTick;
      const editor = this.editorInstance;
      if (!editor) return "";
      return editor.getAttributes("textStyle")?.fontFamily || "";
    },
    activeAlign() {
      void this.toolbarTick;
      const editor = this.editorInstance;
      if (!editor) return "left";
      if (editor.isActive({ textAlign: "center" })) return "center";
      if (editor.isActive({ textAlign: "right" })) return "right";
      if (editor.isActive({ textAlign: "justify" })) return "justify";
      return "left";
    },
  },
  watch: {
    modelValue(newValue) {
      if (!this.editorInstance) return;
      const normalized = newValue ?? "";
      if (this.getNormalizedHtml() === normalized) return;
      this.applyingExternal = true;
      this.editorInstance.commands.setContent(normalized, { emitUpdate: false });
      this.isEmpty = this.editorInstance.isEmpty;
      this.toolbarTick += 1;
      this.applyingExternal = false;
    },
    readonly(newValue) {
      if (!this.editorInstance) return;
      this.editorInstance.setEditable(!newValue, false);
      this.syncSurfaceAttributes();
    },
    placeholder() {
      this.syncSurfaceAttributes();
    },
    editorLabel() {
      this.syncSurfaceAttributes();
    },
  },
  mounted() {
    this.initEditor();
  },
  beforeUnmount() {
    this.unmounted = true;
    this.destroyEditor();
  },
  methods: {
    getEditor() {
      return this.editorInstance ?? null;
    },
    getNormalizedHtml() {
      if (!this.editorInstance || this.editorInstance.isEmpty) return "";
      return this.editorInstance.getHTML();
    },
    syncSurfaceAttributes() {
      const editor = this.editorInstance;
      if (!editor || editor.isDestroyed) return;
      const el = editor.view?.dom;
      if (!el) return;
      el.setAttribute("role", "textbox");
      el.setAttribute("aria-multiline", "true");
      el.setAttribute("aria-label", this.editorLabel);
      if (this.readonly) {
        el.setAttribute("aria-readonly", "true");
      } else {
        el.removeAttribute("aria-readonly");
      }
      if (this.placeholder) {
        el.setAttribute("data-placeholder", this.placeholder);
      } else {
        el.removeAttribute("data-placeholder");
      }
    },
    destroyEditor() {
      if (this.editorInstance) {
        this.editorInstance.destroy();
        this.editorInstance = null;
      }
    },
    initEditor() {
      if (typeof window === "undefined") return;
      const token = (this.initToken = (this.initToken || 0) + 1);
      loadEditor().then(
        (mods) => {
          if (this.unmounted || token !== this.initToken) return;
          this.destroyEditor();
          const extensions = buildEditorExtensions(mods, this.extensions);
          const initialContent = this.modelValue ?? this.defaultValue ?? "";
          const editor = new mods.Editor({
            element: this.$refs.content,
            extensions,
            content: initialContent,
            editable: !this.readonly,
            editorProps: {
              attributes: {
                role: "textbox",
                "aria-multiline": "true",
                "aria-label": this.editorLabel,
                ...(this.readonly ? { "aria-readonly": "true" } : {}),
                ...(this.placeholder ? { "data-placeholder": this.placeholder } : {}),
              },
            },
            onUpdate: ({ editor: instance }) => {
              if (this.applyingExternal) return;
              this.isEmpty = instance.isEmpty;
              this.toolbarTick += 1;
              const htmlValue = instance.isEmpty ? "" : instance.getHTML();
              const textValue = instance.getText();
              this.$emit("update:modelValue", htmlValue);
              this.$emit("value-change", htmlValue);
              this.$emit("text-change", {
                htmlValue,
                textValue,
                source: "user",
                instance,
              });
            },
            // Every transaction, so stored marks (Mod-B on a caret) reach aria-pressed.
            onTransaction: () => {
              this.toolbarTick += 1;
            },
            onSelectionUpdate: ({ editor: instance }) => {
              this.$emit("selection-change", {
                range: { from: instance.state.selection.from, to: instance.state.selection.to },
                source: "user",
                instance,
              });
            },
            onFocus: ({ editor: instance }) => {
              this.$emit("focus", { source: "user", instance });
            },
            onBlur: ({ editor: instance }) => {
              this.$emit("blur", { source: "user", instance });
            },
          });
          this.editorInstance = markRaw(editor);
          this.isEmpty = editor.isEmpty;
          this.syncSurfaceAttributes();
          this.$emit("load", { instance: editor });
        },
        () => {
          if (this.unmounted || token !== this.initToken) return;
          console.error(
            `[@ultimate/vue] UEditor requires the optional Tiptap 3 peer dependencies (@tiptap/core, @tiptap/pm, @tiptap/starter-kit, @tiptap/extension-text-style, @tiptap/extension-text-align, @tiptap/extension-image ^3.35.3), which could not be loaded. Install them with: ${INSTALL_HINT}`
          );
        }
      );
    },
    supports(command) {
      void this.toolbarTick;
      return supportsCommand(this.editorInstance, command);
    },
    isFormatActive(name, attrs) {
      void this.toolbarTick;
      return this.editorInstance?.isActive(name, attrs) ?? false;
    },
    runCommand(name) {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      const chain = editor.chain().focus();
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
      this.toolbarTick += 1;
    },
    onHeadingChange(event) {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      const value = event.target.value;
      if (value === "paragraph") {
        editor.chain().focus().setParagraph().run();
      } else {
        editor
          .chain()
          .focus()
          .setHeading({ level: Number(value) })
          .run();
      }
      this.toolbarTick += 1;
    },
    onFontChange(event) {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      const value = event.target.value;
      if (!value) {
        editor.chain().focus().unsetFontFamily().run();
      } else {
        editor.chain().focus().setFontFamily(value).run();
      }
      this.toolbarTick += 1;
    },
    onColorChange(event) {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      editor.chain().focus().setColor(event.target.value).run();
      this.toolbarTick += 1;
    },
    onBackgroundChange(event) {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      editor.chain().focus().setBackgroundColor(event.target.value).run();
      this.toolbarTick += 1;
    },
    setAlign(value) {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      editor.chain().focus().setTextAlign(value).run();
      this.toolbarTick += 1;
    },
    openInputBar(mode) {
      this.inputBarMode = mode;
      this.inputBarError = "";
      if (mode === "link" && this.editorInstance) {
        this.inputBarUrl = this.editorInstance.getAttributes("link")?.href || "";
      } else {
        this.inputBarUrl = "";
      }
    },
    onInputBarChange(event) {
      this.inputBarUrl = event.target.value;
      this.inputBarError = "";
    },
    closeInputBar() {
      this.inputBarMode = null;
      this.inputBarUrl = "";
      this.inputBarError = "";
    },
    applyInputBar() {
      const editor = this.editorInstance;
      if (!editor?.isEditable || !this.inputBarMode) return;
      const safe = sanitizeEditorUrl(this.inputBarUrl, this.inputBarMode, allowsDataImages(editor));
      if (
        safe !== null &&
        this.inputBarMode === "link" &&
        editor.state.selection.empty &&
        !editor.isActive("link")
      ) {
        this.inputBarError = "Select the text to link.";
        return;
      }
      const applied =
        safe !== null &&
        (this.inputBarMode === "link"
          ? editor.chain().focus().extendMarkRange("link").setLink({ href: safe }).run()
          : editor.chain().focus().setImage({ src: safe }).run());
      if (!applied) {
        this.inputBarError = "Enter a valid, safe URL (http, https, mailto, or relative path).";
        return;
      }
      this.closeInputBar();
      this.toolbarTick += 1;
    },
    removeLink() {
      const editor = this.editorInstance;
      if (!editor?.isEditable) return;
      editor.chain().focus().unsetLink().run();
      this.closeInputBar();
      this.toolbarTick += 1;
    },
  },
};
</script>
