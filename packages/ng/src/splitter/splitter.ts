import {
  ChangeDetectorRef,
  ChangeDetectionStrategy,
  Component,
  ContentChildren,
  DestroyRef,
  Directive,
  OnChanges,
  QueryList,
  SimpleChanges,
  TemplateRef,
  ViewEncapsulation,
  afterNextRender,
  contentChild,
  forwardRef,
  inject,
  input,
  numberAttribute,
  output,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CommonModule } from "@angular/common";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { cn } from "@ultimate/uix-utils/classnames";
import { isRTL } from "@ultimate/uix-utils";
import { splitterStyleModule } from "./splitter-style";

/** Marks an `ng-template` as one `USplitter` panel's content, with an optional per-panel minimum size (percent, 0-100). */
@Directive({ standalone: true, selector: "ng-template[uSplitterPanel]" })
export class USplitterPanel {
  readonly templateRef = inject(TemplateRef);
  /** Minimum size of this panel, as a percentage of the splitter's total size. */
  minSize = input(0, { alias: "uSplitterPanelMinSize", transform: numberAttribute });
}

export interface USplitterResizeEvent {
  originalEvent: Event;
  sizes: number[];
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Splitter`/`SplitterPanel`
 * components (see `.vendor-extracted/ng/splitter/splitter.ts`). Confirmed
 * against real source (all 3 frameworks): extends the bare `BaseComponent`
 * tier (no CVA) — real source's drag-resize mechanism is a `mousedown`/
 * `mousemove`/`mouseup` (and `touchstart`/`touchmove`/`touchend`) chain
 * computing each panel's new `flex-basis` from the pointer's delta
 * relative to the gutter's start position, clamped against each panel's
 * own `minSize`, plus an `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`
 * keyboard-repeat path stepping by `step` on a 40ms interval while held.
 * Differences from real source, recorded in the Splitter ADR:
 * - panels are an explicit list of `ng-template[uSplitterPanel]`
 *   `ContentChildren` rather than `p-splitter`'s `#panel` templates;
 * - a resize keeps the adjacent pair's total and clamps each side to its
 *   own `minSize` (real source reads `minSizes[0]`/`[1]` for every gutter);
 * - `step` is a percentage of the splitter, not a pixel count.
 */
@Component({
  standalone: true,
  selector: "u-splitter",
  imports: [CommonModule, UBind],
  template: `
    @for (panel of panels(); track $index; let last = $last) {
      <div
        [uBind]="
          ptm('panel', { context: { index: $index, nested: nestedSplitter() !== undefined } })
        "
        [class]="panelClass()"
        [ngStyle]="panelStyle()"
        [style.flex-basis]="panelBasis($index)"
        tabindex="-1"
      >
        <ng-container *ngTemplateOutlet="panel.templateRef"></ng-container>
      </div>
      @if (!last) {
        <div
          #gutter
          [uBind]="ptm('gutter')"
          [class]="cx('gutter')"
          role="separator"
          tabindex="-1"
          (mousedown)="onGutterMouseDown($event, $index)"
          (touchstart)="onGutterTouchStart($event, $index)"
        >
          <div
            [uBind]="ptm('gutterHandle')"
            [class]="cx('gutterHandle')"
            tabindex="0"
            [style]="gutterStyle()"
            [attr.aria-orientation]="layout()"
            [attr.aria-valuenow]="sizes()[$index]"
            (keyup)="onGutterKeyUp()"
            (keydown)="onGutterKeyDown($event, $index)"
          ></div>
        </div>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: USplitter }],
  host: {
    "[class]": "cx('root', { layout: layout() })",
    "[attr.data-resizing]": "dragging() || null",
  },
  hostDirectives: [UBind],
})
export class USplitter extends UBaseComponent implements OnChanges {
  protected override readonly componentName = "splitter";
  protected override readonly styleModule = splitterStyleModule;

  /** Orientation of the panels. */
  layout = input<"horizontal" | "vertical">("horizontal");
  /** Size of the gutter divider, in pixels. */
  gutterSize = input(4, { transform: numberAttribute });
  /** Step factor to increment/decrement panel size while pressing the arrow keys. */
  step = input(5, { transform: numberAttribute });
  /** Size of each panel as a percentage, in panel order. Unset panels share the space evenly. */
  panelSizes = input<number[]>();
  /** Inline style applied to every panel. */
  panelStyle = input<Record<string, unknown> | null>();
  /** Style class applied to every panel. */
  panelStyleClass = input<string>();
  /** Storage key under which the panel sizes are saved. Nothing is saved when unset. */
  stateKey = input<string | null>(null);
  /** Web storage used with `stateKey`. */
  stateStorage = input<"session" | "local">("session");

  /** Emitted when a resize drag/keyboard-step ends. */
  onResizeEnd = output<USplitterResizeEvent>();
  /** Emitted when a resize drag/keyboard-step starts. */
  onResizeStart = output<USplitterResizeEvent>();

  @ContentChildren(USplitterPanel) protected panels_!: QueryList<USplitterPanel>;

  /** A splitter declared inside one of this splitter's panels. */
  protected readonly nestedSplitter = contentChild(forwardRef(() => USplitter));

  protected readonly sizes = signal<number[]>([]);

  private readonly bindDirective = inject(UBind, { self: true });

  private readonly destroyRef = inject(DestroyRef);

  protected readonly dragging = signal(false);
  private size = 0;
  private startPos = 0;
  private direction = 1;
  private prevPanelIndex = 0;
  private prevPanelSize = 0;
  private nextPanelSize = 0;
  private mouseMoveListener?: (event: MouseEvent) => void;
  private mouseUpListener?: (event: MouseEvent) => void;
  private touchMoveListener?: (event: TouchEvent) => void;
  private touchEndListener?: (event: TouchEvent) => void;
  private repeatTimer?: ReturnType<typeof setInterval>;
  private rendered = false;
  private readonly changeDetector = inject(ChangeDetectorRef);

  protected panels(): USplitterPanel[] {
    return this.panels_?.toArray() ?? [];
  }

  constructor() {
    super();
    // Browser only: web storage does not exist on the server.
    afterNextRender(() => {
      this.rendered = true;
      this.restoreState();
    });
    this.destroyRef.onDestroy(() => {
      this.clearRepeatTimer();
      this.unbindMouseListeners();
      this.unbindTouchListeners();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["panelSizes"] && this.panels_) {
      this.initializeSizes();
    }
  }

  ngAfterContentInit(): void {
    this.initializeSizes();
    this.panels_.changes.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      // Sizes reset only when the panel count changes; a same-count template swap keeps them.
      if (this.panels().length === this.sizes().length) {
        this.changeDetector.markForCheck();
        return;
      }
      this.initializeSizes();
      if (this.rendered) this.restoreState();
      // With no panels the view reads no signal, so nothing else would refresh it.
      this.changeDetector.markForCheck();
    });
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  private initializeSizes(): void {
    const count = this.panels().length;
    this.sizes.set(this.panels().map((_, i) => this.panelSizes()?.[i] ?? 100 / count));
  }

  private getStorage(): Storage {
    const storage = this.stateStorage();
    if (storage !== "local" && storage !== "session") {
      throw new Error(
        `${storage} is not a valid value for the state storage, supported values are "local" and "session".`
      );
    }
    return storage === "local" ? localStorage : sessionStorage;
  }

  private saveState(): void {
    const key = this.stateKey();
    if (key) {
      this.getStorage().setItem(key, JSON.stringify(this.sizes()));
    }
  }

  private restoreState(): void {
    const key = this.stateKey();
    const saved = key ? this.getStorage().getItem(key) : null;
    if (!saved) return;
    let sizes: unknown;
    try {
      sizes = JSON.parse(saved);
    } catch {
      return;
    }
    if (
      Array.isArray(sizes) &&
      sizes.length === this.panels().length &&
      sizes.every((size) => Number.isFinite(size))
    ) {
      this.sizes.set(sizes);
    }
  }

  protected panelClass(): string {
    const nested = this.nestedSplitter() !== undefined;
    return cn(this.cx("panel", { nested }), this.panelStyleClass()) ?? "";
  }

  protected panelBasis(index: number): string {
    const sizes = this.sizes();
    const size = sizes[index] ?? 100 / Math.max(this.panels().length, 1);
    const gutterCount = Math.max(this.panels().length - 1, 0);
    return `calc(${size}% - ${gutterCount * this.gutterSize()}px)`;
  }

  protected gutterStyle(): Record<string, string> {
    return this.layout() === "horizontal"
      ? { width: `${this.gutterSize()}px` }
      : { height: `${this.gutterSize()}px` };
  }

  private minSizeOf(index: number): number {
    return this.panels()[index]?.minSize() ?? 0;
  }

  /** Extracts a `{pageX, pageY}` point from a mouse or touch event. */
  private pointFromEvent(event: Event): { pageX: number; pageY: number } {
    // Not `instanceof TouchEvent`: desktop Firefox has no such global.
    if ("changedTouches" in event) {
      const touch = (event as TouchEvent).changedTouches[0];
      return { pageX: touch.pageX, pageY: touch.pageY };
    }
    const mouseEvent = event as MouseEvent;
    return { pageX: mouseEvent.pageX, pageY: mouseEvent.pageY };
  }

  private resizeStart(event: Event, index: number, isKeyDown = false): void {
    const rootEl = this.el.nativeElement as HTMLElement;
    this.size = this.layout() === "horizontal" ? rootEl.offsetWidth : rootEl.offsetHeight;

    if (!isKeyDown) {
      this.direction = this.layout() === "horizontal" && isRTL(rootEl) ? -1 : 1;
      this.dragging.set(true);
      const point = this.pointFromEvent(event);
      this.startPos = this.layout() === "horizontal" ? point.pageX : point.pageY;
    }

    const sizes = this.sizes();
    this.prevPanelIndex = index;
    this.prevPanelSize = sizes[index] ?? 0;
    this.nextPanelSize = sizes[index + 1] ?? 0;

    this.onResizeStart.emit({ originalEvent: event, sizes: [...sizes] });
  }

  private resize(event: Event, step?: number, isKeyDown = false): void {
    let newPrevPanelSize: number;

    if (isKeyDown) {
      // ArrowDown (a negative step) moves the gutter down, growing the panel above it.
      const delta = this.layout() === "horizontal" ? (step ?? 0) : -(step ?? 0);
      newPrevPanelSize = this.prevPanelSize + delta;
    } else {
      if (this.size === 0) return;
      const point = this.pointFromEvent(event);
      const pos = this.layout() === "horizontal" ? point.pageX : point.pageY;
      const delta = (this.direction * (pos - this.startPos) * 100) / this.size;
      newPrevPanelSize = this.prevPanelSize + delta;
    }

    const prevMin = this.minSizeOf(this.prevPanelIndex);
    const nextMin = this.minSizeOf(this.prevPanelIndex + 1);
    const pairSize = this.prevPanelSize + this.nextPanelSize;
    if (pairSize < prevMin + nextMin) return;

    newPrevPanelSize = Math.min(Math.max(prevMin, newPrevPanelSize), pairSize - nextMin);
    const newNextPanelSize = pairSize - newPrevPanelSize;

    this.sizes.update((sizes) => {
      const next = [...sizes];
      next[this.prevPanelIndex] = newPrevPanelSize;
      next[this.prevPanelIndex + 1] = newNextPanelSize;
      return next;
    });
  }

  private resizeEnd(event: Event): void {
    this.saveState();
    this.onResizeEnd.emit({ originalEvent: event, sizes: [...this.sizes()] });
    this.clear();
  }

  protected onGutterMouseDown(event: MouseEvent, index: number): void {
    this.resizeStart(event, index);
    this.bindMouseListeners();
  }

  protected onGutterTouchStart(event: TouchEvent, index: number): void {
    // A touch that is already scrolling cannot be cancelled, as in PrimeNG.
    if (!event.cancelable) return;
    this.resizeStart(event, index);
    this.bindTouchListeners();
    // Stops the emulated mouse events from starting a second resize.
    event.preventDefault();
  }

  protected onGutterKeyUp(): void {
    this.clearRepeatTimer();
    this.resizeEnd(new Event("keyup"));
  }

  protected onGutterKeyDown(event: KeyboardEvent, index: number): void {
    const horizontal = this.layout() === "horizontal";
    switch (event.code) {
      case "ArrowLeft":
        if (horizontal) this.setRepeatTimer(event, index, this.step() * -1);
        event.preventDefault();
        break;
      case "ArrowRight":
        if (horizontal) this.setRepeatTimer(event, index, this.step());
        event.preventDefault();
        break;
      case "ArrowDown":
        if (!horizontal) this.setRepeatTimer(event, index, this.step() * -1);
        event.preventDefault();
        break;
      case "ArrowUp":
        if (!horizontal) this.setRepeatTimer(event, index, this.step());
        event.preventDefault();
        break;
      default:
        break;
    }
  }

  private setRepeatTimer(event: KeyboardEvent, index: number, step: number): void {
    this.clearRepeatTimer();
    const repeat = () => {
      this.resizeStart(event, index, true);
      this.resize(event, step, true);
    };
    repeat();
    this.repeatTimer = setInterval(repeat, 40);
  }

  private clearRepeatTimer(): void {
    if (this.repeatTimer) {
      clearInterval(this.repeatTimer);
      this.repeatTimer = undefined;
    }
  }

  private bindMouseListeners(): void {
    if (!this.mouseMoveListener) {
      this.mouseMoveListener = (event) => this.resize(event);
      document.addEventListener("mousemove", this.mouseMoveListener);
    }
    if (!this.mouseUpListener) {
      this.mouseUpListener = (event) => {
        this.resizeEnd(event);
        this.unbindMouseListeners();
      };
      document.addEventListener("mouseup", this.mouseUpListener);
    }
  }

  private bindTouchListeners(): void {
    if (!this.touchMoveListener) {
      this.touchMoveListener = (event) => this.resize(event);
      document.addEventListener("touchmove", this.touchMoveListener);
    }
    if (!this.touchEndListener) {
      this.touchEndListener = (event) => {
        this.resizeEnd(event);
        this.unbindTouchListeners();
      };
      document.addEventListener("touchend", this.touchEndListener);
    }
  }

  private unbindMouseListeners(): void {
    if (this.mouseMoveListener) {
      document.removeEventListener("mousemove", this.mouseMoveListener);
      this.mouseMoveListener = undefined;
    }
    if (this.mouseUpListener) {
      document.removeEventListener("mouseup", this.mouseUpListener);
      this.mouseUpListener = undefined;
    }
  }

  private unbindTouchListeners(): void {
    if (this.touchMoveListener) {
      document.removeEventListener("touchmove", this.touchMoveListener);
      this.touchMoveListener = undefined;
    }
    if (this.touchEndListener) {
      document.removeEventListener("touchend", this.touchEndListener);
      this.touchEndListener = undefined;
    }
  }

  private clear(): void {
    this.dragging.set(false);
    this.size = 0;
    this.startPos = 0;
  }
}
