import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  InjectionToken,
  NgZone,
  OnDestroy,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  contentChild,
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from "@angular/core";
import { CommonModule, isPlatformServer } from "@angular/common";
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from "@angular/forms";
import type { AnyExtension, Editor } from "./tiptap-types";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { editorStyleModule } from "./editor-style";
import {
  allowsDataImages,
  buildEditorExtensions,
  loadEditor,
  sanitizeEditorUrl,
  supportsCommand,
  type LoadedEditorModules,
} from "./load-editor";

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

const MISSING_PEER = `[@ultimate/ng] UEditor requires the optional Tiptap 3 peer dependencies (@tiptap/core, @tiptap/pm, @tiptap/starter-kit, @tiptap/extension-text-style, @tiptap/extension-text-align, @tiptap/extension-image ^3.35.3), which could not be loaded. Install them with: ${INSTALL_HINT}`;

/**
 * Loader for the optional Tiptap 3 peers. Override it in tests or custom builds
 * to supply a pre-bundled or fake loader.
 */
export const U_EDITOR_LOADER = new InjectionToken<() => Promise<LoadedEditorModules>>(
  "U_EDITOR_LOADER",
  { providedIn: "root", factory: () => loadEditor }
);

export interface UEditorInitEvent {
  editor: Editor;
}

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

/**
 * Ultimate-owned `UEditor` built on Tiptap 3 (ADR-110, amending ADR-055).
 * Optional peers are loaded lazily via `U_EDITOR_LOADER` / `load-editor.ts`
 * so consumers who do not use Editor pay nothing. Editor is NOT an HTML
 * sanitizer: sanitize untrusted HTML in the consuming application before
 * storing or rendering it outside Editor.
 */
@Component({
  standalone: true,
  selector: "u-editor",
  imports: [CommonModule, UBind],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UEditor),
      multi: true,
    },
  ],
  template: `
    @if (showHeader()) {
      <div
        role="toolbar"
        [attr.aria-label]="toolbarLabel()"
        [class]="cx('toolbar')"
        [uBind]="ptm('toolbar')"
      >
        @if (headerTemplate(); as tpl) {
          <ng-container *ngTemplateOutlet="tpl"></ng-container>
        } @else {
          <span [class]="cx('formats')" [uBind]="ptm('formats')">
            <select
              [class]="cx('select')"
              [disabled]="isReadOnly() || !supports('setHeading')"
              aria-label="Heading level"
              [value]="activeHeading()"
              [uBind]="ptm('header')"
              (change)="onHeadingChange($event)"
            >
              <option value="paragraph">Normal</option>
              <option value="1">Heading</option>
              <option value="2">Subheading</option>
            </select>
            <select
              [class]="cx('select')"
              [disabled]="isReadOnly() || !supports('setFontFamily')"
              aria-label="Font family"
              [value]="activeFont()"
              [uBind]="ptm('font')"
              (change)="onFontChange($event)"
            >
              <option value="">Sans Serif</option>
              <option value="Georgia, serif">Serif</option>
              <option value="monospace">Monospace</option>
            </select>
          </span>

          <span [class]="cx('formats')" [uBind]="ptm('formats')">
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('toggleBold')"
              aria-label="Bold"
              [attr.aria-pressed]="isFormatActive('bold')"
              [uBind]="ptm('bold')"
              (click)="runCommand('bold')"
            >
              B
            </button>
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('toggleItalic')"
              aria-label="Italic"
              [attr.aria-pressed]="isFormatActive('italic')"
              [uBind]="ptm('italic')"
              (click)="runCommand('italic')"
            >
              I
            </button>
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('toggleUnderline')"
              aria-label="Underline"
              [attr.aria-pressed]="isFormatActive('underline')"
              [uBind]="ptm('underline')"
              (click)="runCommand('underline')"
            >
              U
            </button>
          </span>

          <span [class]="cx('formats')" [uBind]="ptm('formats')">
            <input
              type="color"
              [class]="cx('colorInput')"
              [disabled]="isReadOnly() || !supports('setColor')"
              aria-label="Text color"
              [uBind]="ptm('color')"
              (input)="onColorChange($event)"
            />
            <input
              type="color"
              [class]="cx('colorInput')"
              [disabled]="isReadOnly() || !supports('setBackgroundColor')"
              aria-label="Background color"
              [uBind]="ptm('background')"
              (input)="onBackgroundChange($event)"
            />
          </span>

          <span [class]="cx('formats')" [uBind]="ptm('formats')">
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('toggleOrderedList')"
              aria-label="Ordered list"
              [attr.aria-pressed]="isFormatActive('orderedList')"
              [uBind]="ptm('list')"
              (click)="runCommand('orderedList')"
            >
              1.
            </button>
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('toggleBulletList')"
              aria-label="Bullet list"
              [attr.aria-pressed]="isFormatActive('bulletList')"
              [uBind]="ptm('list')"
              (click)="runCommand('bulletList')"
            >
              •
            </button>
            @for (option of alignments; track option.value) {
              <button
                type="button"
                [class]="cx('button')"
                [disabled]="isReadOnly() || !supports('setTextAlign')"
                [attr.aria-label]="option.label"
                [attr.aria-pressed]="activeAlign() === option.value"
                [uBind]="ptm('align')"
                (click)="setAlign(option.value)"
              >
                {{ option.text }}
              </button>
            }
          </span>

          <span [class]="cx('formats')" [uBind]="ptm('formats')">
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('setLink')"
              aria-label="Link"
              [attr.aria-pressed]="isFormatActive('link')"
              [uBind]="ptm('link')"
              (click)="openInputBar('link')"
            >
              Link
            </button>
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('setImage')"
              aria-label="Image"
              [uBind]="ptm('image')"
              (click)="openInputBar('image')"
            >
              Img
            </button>
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly() || !supports('toggleCodeBlock')"
              aria-label="Code block"
              [attr.aria-pressed]="isFormatActive('codeBlock')"
              [uBind]="ptm('codeBlock')"
              (click)="runCommand('codeBlock')"
            >
              &lt;/&gt;
            </button>
          </span>

          <span [class]="cx('formats')" [uBind]="ptm('formats')">
            <button
              type="button"
              [class]="cx('button')"
              [disabled]="isReadOnly()"
              aria-label="Clear formatting"
              [uBind]="ptm('clean')"
              (click)="runCommand('clean')"
            >
              Tx
            </button>
          </span>

          @if (inputBarMode() && !isReadOnly()) {
            <div [class]="cx('inputBar')">
              <input
                type="url"
                [class]="cx('inputField')"
                [attr.aria-label]="inputBarMode() === 'link' ? 'Link URL' : 'Image URL'"
                [attr.placeholder]="
                  inputBarMode() === 'link'
                    ? 'https://example.com'
                    : 'https://example.com/image.png'
                "
                [value]="inputBarUrl()"
                (input)="onInputBarChange($event)"
                (keydown.enter)="$event.preventDefault(); applyInputBar()"
                (keydown.escape)="closeInputBar()"
              />
              <button
                type="button"
                [class]="cx('button')"
                aria-label="Apply URL"
                (click)="applyInputBar()"
              >
                Apply
              </button>
              @if (inputBarMode() === "link" && isFormatActive("link")) {
                <button
                  type="button"
                  [class]="cx('button')"
                  aria-label="Remove link"
                  (click)="removeLink()"
                >
                  Remove
                </button>
              }
              <button
                type="button"
                [class]="cx('button')"
                aria-label="Cancel"
                (click)="closeInputBar()"
              >
                Cancel
              </button>
              @if (inputBarError()) {
                <span role="alert">{{ inputBarError() }}</span>
              }
            </div>
          }
        }
      </div>
    }

    <div
      #content
      [class]="cx('content')"
      [ngStyle]="editorStyle() ?? null"
      [attr.data-empty]="isEmpty() ? 'true' : null"
      [uBind]="ptm('content')"
    ></div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "hostClasses()",
  },
  hostDirectives: [UBind],
})
export class UEditor
  extends UBaseComponent
  implements ControlValueAccessor, AfterViewChecked, OnDestroy
{
  protected override readonly componentName = "editor";
  protected override readonly styleModule = editorStyleModule;
  private readonly bindDirective = inject(UBind, { self: true });
  private readonly zone = inject(NgZone);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly loader = inject(U_EDITOR_LOADER);

  /** Makes the editor non-editable and sets `aria-readonly="true"`. */
  readonly readonly = input(false, { transform: booleanAttribute });
  /** Placeholder text surfaced via `data-placeholder` on the editing element. */
  readonly placeholder = input<string | undefined>(undefined);
  /** Show or hide the toolbar header. Defaults to `true`. */
  readonly showHeader = input(true, { transform: booleanAttribute });
  /** Accessible name for the toolbar landmark. */
  readonly toolbarLabel = input("Editor toolbar");
  /** Accessible name of the editing surface. */
  readonly editorLabel = input("Rich text editor");
  /** Tiptap extensions merged with the defaults; a same-named extension replaces the default. */
  readonly extensions = input<AnyExtension[] | undefined>(undefined);
  /** Inline styles applied to the content surface. */
  readonly editorStyle = input<Record<string, string | number> | null | undefined>(undefined);

  /** Fired once Tiptap finishes loading and mounting. */
  readonly onInit = output<UEditorInitEvent>();
  /** Fired when document content changes. Empty documents report `htmlValue: null`. */
  readonly onTextChange = output<UEditorTextChangeEvent>();
  /** Fired when selection changes. */
  readonly onSelectionChange = output<UEditorSelectionChangeEvent>();
  /** Fired when the editor receives focus. */
  readonly onFocus = output<UEditorFocusEvent>();
  /** Fired when the editor loses focus. */
  readonly onBlur = output<UEditorFocusEvent>();

  protected readonly headerTemplate = contentChild<TemplateRef<unknown>>("header");
  private readonly contentEl = viewChild<ElementRef<HTMLDivElement>>("content");

  private editorInstance: Editor | null = null;
  private initToken = 0;
  private destroyed = false;
  private applyingExternal = false;
  private pendingValue: string | null | undefined = undefined;
  private formDisabled = false;

  private onModelChange: (value: string | null) => void = () => {};
  private onModelTouched: () => void = () => {};

  protected readonly alignments = ALIGNMENTS;
  protected readonly isEmpty = signal(true);
  protected readonly toolbarTick = signal(0);
  protected readonly inputBarMode = signal<"link" | "image" | null>(null);
  protected readonly inputBarUrl = signal("");
  protected readonly inputBarError = signal("");

  constructor() {
    super();
    effect(() => {
      this.readonly();
      this.placeholder();
      this.editorLabel();
      untracked(() => {
        const editor = this.editorInstance;
        if (!editor || editor.isDestroyed) return;
        editor.setEditable(!this.isReadOnly(), false);
        this.syncSurfaceAttributes();
      });
    });
  }

  protected hostClasses(): string {
    const base = this.cx("root") ?? "";
    return this.isReadOnly() && !this.unstyled()
      ? [base, "u-editor-readonly"].filter(Boolean).join(" ")
      : base;
  }

  protected isReadOnly(): boolean {
    return this.readonly() || this.formDisabled;
  }

  /** Returns the underlying Tiptap `Editor` instance, or `null` before load/after destroy. */
  getEditor(): Editor | null {
    return this.editorInstance;
  }

  override ngOnInit(): void {
    super.ngOnInit();
    this.initEditor();
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.destroyEditor();
  }

  writeValue(value: string | null): void {
    const normalized = value ?? "";
    const editor = this.editorInstance;
    if (!editor || editor.isDestroyed) {
      this.pendingValue = value;
      return;
    }
    const current = editor.isEmpty ? "" : editor.getHTML();
    if (current === normalized) return;
    this.applyingExternal = true;
    editor.commands.setContent(normalized, { emitUpdate: false });
    this.isEmpty.set(editor.isEmpty);
    this.toolbarTick.update((t) => t + 1);
    this.applyingExternal = false;
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onModelChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onModelTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled = isDisabled;
    const editor = this.editorInstance;
    if (editor && !editor.isDestroyed) {
      editor.setEditable(!this.isReadOnly(), false);
      this.syncSurfaceAttributes();
    }
    this.cdr.markForCheck();
  }

  private syncSurfaceAttributes(): void {
    const editor = this.editorInstance;
    if (!editor || editor.isDestroyed) return;
    const el = editor.view?.dom;
    if (!el) return;
    el.setAttribute("role", "textbox");
    el.setAttribute("aria-multiline", "true");
    el.setAttribute("aria-label", this.editorLabel());
    if (this.isReadOnly()) {
      el.setAttribute("aria-readonly", "true");
    } else {
      el.removeAttribute("aria-readonly");
    }
    const ph = this.placeholder();
    if (ph) {
      el.setAttribute("data-placeholder", ph);
    } else {
      el.removeAttribute("data-placeholder");
    }
  }

  private destroyEditor(): void {
    if (this.editorInstance) {
      this.editorInstance.destroy();
      this.editorInstance = null;
    }
  }

  private initEditor(): void {
    if (isPlatformServer(this.platformId)) return;
    const token = ++this.initToken;
    this.loader().then(
      (mods) => {
        if (this.destroyed || token !== this.initToken) return;
        const container = this.contentEl()?.nativeElement;
        if (!container) return;
        this.destroyEditor();
        const extensions = buildEditorExtensions(mods, this.extensions());
        const initialContent = this.pendingValue ?? "";
        this.pendingValue = undefined;

        let editor!: Editor;
        this.zone.runOutsideAngular(() => {
          editor = new mods.Editor({
            element: container,
            extensions,
            content: initialContent,
            editable: !this.isReadOnly(),
            editorProps: {
              attributes: {
                role: "textbox",
                "aria-multiline": "true",
                "aria-label": this.editorLabel(),
                ...(this.isReadOnly() ? { "aria-readonly": "true" } : {}),
                ...(this.placeholder() ? { "data-placeholder": this.placeholder()! } : {}),
              },
            },
            onUpdate: ({ editor: instance }) => {
              if (this.applyingExternal) return;
              this.zone.run(() => {
                this.isEmpty.set(instance.isEmpty);
                this.toolbarTick.update((t) => t + 1);
                const htmlValue = instance.isEmpty ? null : instance.getHTML();
                const textValue = instance.getText();
                this.onModelChange(htmlValue);
                this.onTextChange.emit({
                  htmlValue,
                  textValue,
                  source: "user",
                  instance,
                });
                this.cdr.markForCheck();
              });
            },
            // Every transaction, so stored marks (Mod-B on a caret) reach aria-pressed.
            onTransaction: () => {
              this.zone.run(() => {
                this.toolbarTick.update((t) => t + 1);
                this.cdr.markForCheck();
              });
            },
            onSelectionUpdate: ({ editor: instance }) => {
              this.zone.run(() => {
                this.toolbarTick.update((t) => t + 1);
                this.onSelectionChange.emit({
                  range: { from: instance.state.selection.from, to: instance.state.selection.to },
                  source: "user",
                  instance,
                });
                this.cdr.markForCheck();
              });
            },
            onFocus: ({ editor: instance }) => {
              this.zone.run(() => {
                this.onFocus.emit({ source: "user", instance });
              });
            },
            onBlur: ({ editor: instance }) => {
              this.zone.run(() => {
                this.onModelTouched();
                this.onBlur.emit({ source: "user", instance });
              });
            },
          });
        });

        this.editorInstance = editor;
        this.isEmpty.set(editor.isEmpty);
        this.syncSurfaceAttributes();
        this.onInit.emit({ editor });
        this.cdr.markForCheck();
      },
      () => {
        if (this.destroyed || token !== this.initToken) return;
        console.error(MISSING_PEER);
      }
    );
  }

  protected supports(command: string): boolean {
    this.toolbarTick();
    return supportsCommand(this.editorInstance, command);
  }

  protected activeHeading(): string {
    this.toolbarTick();
    const editor = this.editorInstance;
    if (!editor) return "paragraph";
    if (editor.isActive("heading", { level: 1 })) return "1";
    if (editor.isActive("heading", { level: 2 })) return "2";
    return "paragraph";
  }

  protected activeFont(): string {
    this.toolbarTick();
    const editor = this.editorInstance;
    if (!editor) return "";
    return (editor.getAttributes("textStyle")?.fontFamily as string) || "";
  }

  protected activeAlign(): string {
    this.toolbarTick();
    const editor = this.editorInstance;
    if (!editor) return "left";
    if (editor.isActive({ textAlign: "center" })) return "center";
    if (editor.isActive({ textAlign: "right" })) return "right";
    if (editor.isActive({ textAlign: "justify" })) return "justify";
    return "left";
  }

  protected isFormatActive(name: UEditorCommand | "link"): boolean {
    this.toolbarTick();
    return this.editorInstance?.isActive(name) ?? false;
  }

  protected runCommand(name: UEditorCommand): void {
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
    this.toolbarTick.update((t) => t + 1);
  }

  protected onHeadingChange(event: Event): void {
    const editor = this.editorInstance;
    if (!editor?.isEditable) return;
    const value = (event.target as HTMLSelectElement).value;
    if (value === "paragraph") {
      editor.chain().focus().setParagraph().run();
    } else {
      editor
        .chain()
        .focus()
        .setHeading({ level: Number(value) as 1 | 2 })
        .run();
    }
    this.toolbarTick.update((t) => t + 1);
  }

  protected onFontChange(event: Event): void {
    const editor = this.editorInstance;
    if (!editor?.isEditable) return;
    const value = (event.target as HTMLSelectElement).value;
    if (!value) {
      editor.chain().focus().unsetFontFamily().run();
    } else {
      editor.chain().focus().setFontFamily(value).run();
    }
    this.toolbarTick.update((t) => t + 1);
  }

  protected onColorChange(event: Event): void {
    const editor = this.editorInstance;
    if (!editor?.isEditable) return;
    editor
      .chain()
      .focus()
      .setColor((event.target as HTMLInputElement).value)
      .run();
    this.toolbarTick.update((t) => t + 1);
  }

  protected onBackgroundChange(event: Event): void {
    const editor = this.editorInstance;
    if (!editor?.isEditable) return;
    editor
      .chain()
      .focus()
      .setBackgroundColor((event.target as HTMLInputElement).value)
      .run();
    this.toolbarTick.update((t) => t + 1);
  }

  protected setAlign(align: string): void {
    const editor = this.editorInstance;
    if (!editor?.isEditable) return;
    editor.chain().focus().setTextAlign(align).run();
    this.toolbarTick.update((t) => t + 1);
  }

  protected openInputBar(mode: "link" | "image"): void {
    this.inputBarMode.set(mode);
    this.inputBarError.set("");
    if (mode === "link" && this.editorInstance) {
      this.inputBarUrl.set((this.editorInstance.getAttributes("link")?.href as string) || "");
    } else {
      this.inputBarUrl.set("");
    }
  }

  protected onInputBarChange(event: Event): void {
    this.inputBarUrl.set((event.target as HTMLInputElement).value);
    this.inputBarError.set("");
  }

  protected closeInputBar(): void {
    this.inputBarMode.set(null);
    this.inputBarUrl.set("");
    this.inputBarError.set("");
  }

  protected applyInputBar(): void {
    const editor = this.editorInstance;
    const mode = this.inputBarMode();
    if (!editor?.isEditable || !mode) return;
    const safe = sanitizeEditorUrl(this.inputBarUrl(), mode, allowsDataImages(editor));
    if (
      safe !== null &&
      mode === "link" &&
      editor.state.selection.empty &&
      !editor.isActive("link")
    ) {
      this.inputBarError.set("Select the text to link.");
      return;
    }
    const applied =
      safe !== null &&
      (mode === "link"
        ? editor.chain().focus().extendMarkRange("link").setLink({ href: safe }).run()
        : editor.chain().focus().setImage({ src: safe }).run());
    if (!applied) {
      this.inputBarError.set("Enter a valid, safe URL (http, https, mailto, or relative path).");
      return;
    }
    this.closeInputBar();
    this.toolbarTick.update((t) => t + 1);
  }

  protected removeLink(): void {
    const editor = this.editorInstance;
    if (!editor?.isEditable) return;
    editor.chain().focus().unsetLink().run();
    this.closeInputBar();
    this.toolbarTick.update((t) => t + 1);
  }
}
