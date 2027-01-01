import { NgStyle, NgTemplateOutlet, isPlatformBrowser } from "@angular/common";
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  ElementRef,
  OnDestroy,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
  effect,
  input,
  output,
  signal,
  untracked,
} from "@angular/core";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import {
  calculateContentTranslate,
  calculateLast,
  calculateLazyRange,
  calculateNumItemsInViewport,
  calculateScrollInViewPosition,
  resolveItemSize,
  type ScrollerOrientation,
} from "@ultimate/uix-data";
import { scrollerStyleModule } from "./scroller-style";

export interface UScrollerItemOptions {
  index: number;
  count: number;
  first: boolean;
  last: boolean;
  even: boolean;
  odd: boolean;
  numCols?: number;
}

export interface UScrollerContentContext {
  $implicit: unknown[];
  options: {
    getItemOptions: (index: number) => UScrollerItemOptions;
    getLoaderOptions: (index: number) => UScrollerItemOptions;
    itemSize: number | number[];
    loading: boolean;
    columns?: unknown[];
    contentStyle: Record<string, string>;
    spacerStyle: Record<string, string>;
    vertical: boolean;
    horizontal: boolean;
    both: boolean;
  };
}

export interface UScrollerLoaderContext {
  $implicit: UScrollerItemOptions;
  options: UScrollerItemOptions;
}

export type UScrollerIndexRange = number | { rows: number; cols: number };

export interface UScrollerRangeEvent {
  first: UScrollerIndexRange;
  last: UScrollerIndexRange;
}

export interface UScrollerRenderedRange {
  first: UScrollerIndexRange;
  last: UScrollerIndexRange;
  viewport: {
    first: UScrollerIndexRange;
    last: UScrollerIndexRange;
  };
}

export interface UScrollerLazyLoadEvent {
  first: number;
  last: number;
}

@Component({
  standalone: true,
  selector: "u-scroller",
  imports: [NgStyle, NgTemplateOutlet, UBind],
  template: `
    <div
      #element
      [attr.id]="id() ?? null"
      [attr.tabindex]="tabindex()"
      [class]="rootClass"
      [ngStyle]="rootStyle"
      [uBind]="ptm('root')"
      [attr.data-num-items-in-viewport]="activeNumItemsInViewport"
      [attr.data-last]="activeLast"
      [attr.data-first]="activeFirst"
      [attr.aria-busy]="loading() ? 'true' : null"
      (scroll)="handleScroll($event)"
    >
      @if (showLoaderOverlay) {
        <div
          [class]="cx('loader', { hasLoaderTemplate: !!loaderTemplate })"
          [uBind]="ptm('loader')"
        >
          @if (loaderTemplate) {
            @for (idx of loaderIndices; track idx) {
              <ng-container
                *ngTemplateOutlet="
                  loaderTemplate;
                  context: { $implicit: getLoaderOptions(idx), options: getLoaderOptions(idx) }
                "
              ></ng-container>
            }
          } @else if (loadingIconTemplate) {
            <ng-container *ngTemplateOutlet="loadingIconTemplate"></ng-container>
          } @else {
            <span [class]="cx('loadingIcon')" [uBind]="ptm('loadingIcon')"></span>
          }
        </div>
      }
      <div
        data-u-scroller-content
        [class]="cx('content', { loading: showLoaderOverlay })"
        [ngStyle]="contentStyle"
        [uBind]="ptm('content')"
      >
        @if (!showLoaderOverlay) {
          @if (contentTemplate) {
            <ng-container
              *ngTemplateOutlet="
                contentTemplate;
                context: {
                  $implicit: visibleItems(),
                  options: {
                    getItemOptions: boundGetItemOptions,
                    getLoaderOptions: boundGetLoaderOptions,
                    itemSize: itemSize(),
                    loading: loading() ?? false,
                    columns: loadedColumns,
                    contentStyle: contentStyle,
                    spacerStyle: spacerStyle,
                    vertical: isVertical,
                    horizontal: isHorizontal,
                    both: isBoth,
                  },
                }
              "
            ></ng-container>
          } @else if (isBoth && !hasColumns) {
            @for (row of visibleGridRows(); track trackRow(row.index, row.value)) {
              <div
                data-u-scroller-row
                [class]="cx('row')"
                [style.height.px]="resolvedItemSize.rows"
                [uBind]="ptm('row')"
              >
                @for (cell of row.cells; track cell.index) {
                  <div
                    data-u-scroller-item
                    [class]="cx('item')"
                    [style.width.px]="resolvedItemSize.cols"
                    [style.height.px]="resolvedItemSize.rows"
                    [uBind]="ptm('item')"
                  >
                    {{ cell.value }}
                  </div>
                }
              </div>
            }
          } @else {
            @for (item of visibleItems(); track trackItem(item.index, item.value)) {
              <div
                data-u-scroller-item
                [class]="cx('item')"
                [ngStyle]="itemStyle"
                [uBind]="ptm('item')"
              >
                {{ item.value }}
              </div>
            }
          }
        }
      </div>
      @if (showSpacer()) {
        <div [class]="cx('spacer')" [ngStyle]="spacerStyle" [uBind]="ptm('spacer')"></div>
      }
    </div>
  `,
  host: {
    "[attr.id]": "null",
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class UScroller extends UBaseComponent implements AfterViewInit, OnDestroy {
  protected override readonly componentName = "scroller";
  protected override readonly styleModule = scrollerStyleModule;

  id = input<string | undefined>(undefined);
  style = input<Record<string, unknown> | null | undefined>(undefined);
  styleClass = input<string | undefined>(undefined);
  items = input<unknown[]>([]);
  itemSize = input<number | number[]>(0);
  scrollHeight = input<string | undefined>(undefined);
  scrollWidth = input<string | undefined>(undefined);
  orientation = input<ScrollerOrientation>("vertical");
  columns = input<unknown[] | undefined>(undefined);
  numToleratedItems = input<number | undefined>(undefined);
  delay = input(0);
  resizeDelay = input(10);
  loading = input<boolean | undefined>(undefined);
  disabled = input(false);
  loaderDisabled = input(false);
  showLoader = input(false);
  showSpacer = input(true);
  lazy = input(false);
  step = input(0);
  appendOnly = input(false);
  inline = input(false);
  autoSize = input(false);
  tabindex = input<number | undefined>(0);
  trackBy = input<((index: number, item: unknown) => unknown) | undefined>(undefined);

  onLazyLoad = output<UScrollerLazyLoadEvent>();
  onScroll = output<{ originalEvent: Event }>();
  onScrollIndexChange = output<UScrollerRangeEvent>();

  @ViewChild("element") private elementRef!: ElementRef<HTMLElement>;

  @ContentChild("content", { descendants: false })
  protected contentTemplate?: TemplateRef<UScrollerContentContext>;
  @ContentChild("loader", { descendants: false })
  protected loaderTemplate?: TemplateRef<UScrollerLoaderContext>;
  @ContentChild("loadingicon", { descendants: false })
  protected loadingIconTemplate?: TemplateRef<unknown>;

  private readonly _contentHeight = signal(0);
  private readonly _contentWidth = signal(0);
  private readonly _firstRow = signal(0);
  private readonly _firstCol = signal(0);
  private readonly _dLoading = signal(false);
  private resizeObserver?: ResizeObserver;
  private scrollTimeout?: ReturnType<typeof setTimeout>;
  private resizeTimeout?: ReturnType<typeof setTimeout>;
  private lastLazyRange?: { first: number; last: number };
  private lastIndexRange?: { firstRow: number; lastRow: number; firstCol: number; lastCol: number };
  private initialized = false;
  private autoSizeDefaultWidth?: number;
  private autoSizeDefaultHeight?: number;

  protected readonly boundGetItemOptions = this.getItemOptions.bind(this);
  protected readonly boundGetLoaderOptions = this.getLoaderOptions.bind(this);

  constructor() {
    super();
    effect(() => {
      const itemsLen = this.items().length;
      const loading = this.loading();
      const autoSize = this.autoSize();
      if (this.initialized && autoSize && !loading && itemsLen >= 0) {
        untracked(() => this.scheduleAutoSize());
      }
    });
    effect(() => {
      if (this.loading() === false) untracked(() => this._dLoading.set(false));
    });
    effect(() => {
      if (!this.autoSize() && this.autoSized) {
        const el = this.elementRef.nativeElement;
        el.style.width = this.scrollWidth() ?? "";
        el.style.height = this.scrollHeight() ?? "";
        this.autoSized = false;
      }
    });
  }

  private autoSized = false;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.initialized = true;
    const el = this.elementRef.nativeElement;
    this._contentHeight.set(el.offsetHeight);
    this._contentWidth.set(el.offsetWidth);
    this.autoSizeDefaultHeight = el.offsetHeight;
    this.autoSizeDefaultWidth = el.offsetWidth;

    this.resizeObserver = new ResizeObserver(() => {
      const delay = this.resizeDelay();
      if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
      if ((this._contentHeight() === 0 && this._contentWidth() === 0) || delay <= 0) {
        this.measureViewport();
      } else {
        this.resizeTimeout = setTimeout(() => this.measureViewport(), delay);
      }
    });
    this.resizeObserver.observe(el);

    if (this.lazy()) {
      this.emitLazyLoad(this.activeFirst, this.activeLast, true);
    }
    if (this.autoSize() && !this.loading()) {
      this.scheduleAutoSize();
    }
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
    if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
  }

  private measureViewport(): void {
    const el = this.elementRef?.nativeElement;
    if (!el) return;
    const nextH = el.offsetHeight;
    const nextW = el.offsetWidth;
    if (nextH !== this._contentHeight()) this._contentHeight.set(nextH);
    if (nextW !== this._contentWidth()) this._contentWidth.set(nextW);
  }

  private scheduleAutoSize(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    Promise.resolve().then(() => {
      const el = this.elementRef?.nativeElement;
      if (!el) return;
      const content = el.querySelector<HTMLElement>("[data-u-scroller-content]");
      if (!content) return;

      const prevMinH = content.style.minHeight;
      const prevMinW = content.style.minWidth;
      const prevPos = content.style.position;
      const prevContain = el.style.contain;

      content.style.minHeight = "auto";
      content.style.minWidth = "auto";
      content.style.position = "relative";
      el.style.contain = "none";

      const measuredW = content.offsetWidth;
      const measuredH = content.offsetHeight;

      content.style.minHeight = prevMinH;
      content.style.minWidth = prevMinW;
      content.style.position = prevPos;
      el.style.contain = prevContain;
      this.autoSized = true;

      if (this.isHorizontal || this.isBoth) {
        const defaultW = this.autoSizeDefaultWidth ?? el.offsetWidth;
        if (measuredW < defaultW) {
          el.style.width = `${measuredW}px`;
        } else if (this.scrollWidth()) {
          el.style.width = this.scrollWidth()!;
        } else if (defaultW) {
          el.style.width = `${defaultW}px`;
        }
      }
      if (this.isVertical || this.isBoth) {
        const defaultH = this.autoSizeDefaultHeight ?? el.offsetHeight;
        if (measuredH < defaultH) {
          el.style.height = `${measuredH}px`;
        } else if (this.scrollHeight()) {
          el.style.height = this.scrollHeight()!;
        } else if (defaultH) {
          el.style.height = `${defaultH}px`;
        }
      }
    });
  }

  scrollTo(options: ScrollToOptions): void {
    this.elementRef.nativeElement.scrollTo(options);
  }

  scrollToIndex(index: number | [number, number], behavior: ScrollBehavior = "auto"): void {
    const sizes = this.resolvedItemSize;
    if (this.isBoth && Array.isArray(index)) {
      this.scrollTo({
        top: index[0] * sizes.rows,
        left: index[1] * sizes.cols,
        behavior,
      });
      return;
    }
    const idx = Array.isArray(index) ? index[0] : index;
    if (this.isHorizontal) {
      this.scrollTo({ left: idx * sizes.cols, behavior });
    } else {
      this.scrollTo({ top: idx * sizes.rows, behavior });
    }
  }

  scrollInView(
    index: number | [number, number],
    to?: "to-start" | "to-end",
    behavior: ScrollBehavior = "auto"
  ): void {
    const sizes = this.resolvedItemSize;
    if (this.isBoth && Array.isArray(index)) {
      this.scrollTo({
        top: calculateScrollInViewPosition(index[0], sizes.rows, this.numRowsInViewport, to),
        left: calculateScrollInViewPosition(index[1], sizes.cols, this.numColsInViewport, to),
        behavior,
      });
      return;
    }
    const idx = Array.isArray(index) ? index[0] : index;
    if (this.isHorizontal) {
      this.scrollTo({
        left: calculateScrollInViewPosition(idx, sizes.cols, this.numColsInViewport, to),
        behavior,
      });
    } else {
      this.scrollTo({
        top: calculateScrollInViewPosition(idx, sizes.rows, this.numRowsInViewport, to),
        behavior,
      });
    }
  }

  getRenderedRange(): UScrollerRenderedRange {
    const el = this.elementRef?.nativeElement;
    const sizes = this.resolvedItemSize;
    const vpFirstRow = Math.floor((el?.scrollTop ?? 0) / (sizes.rows || 1));
    const vpLastRow = vpFirstRow + this.numRowsInViewport;
    const vpFirstCol = Math.floor((el?.scrollLeft ?? 0) / (sizes.cols || 1));
    const vpLastCol = vpFirstCol + this.numColsInViewport;
    if (this.isBoth) {
      return {
        first: { rows: this._firstRow(), cols: this._firstCol() },
        last: { rows: this.lastRow, cols: this.lastCol },
        viewport: {
          first: { rows: vpFirstRow, cols: vpFirstCol },
          last: { rows: vpLastRow, cols: vpLastCol },
        },
      };
    }
    return {
      first: this.activeFirst,
      last: this.activeLast,
      viewport: {
        first: this.isHorizontal ? vpFirstCol : vpFirstRow,
        last: this.isHorizontal ? vpLastCol : vpLastRow,
      },
    };
  }

  protected handleScroll(event: Event): void {
    this.onScroll.emit({ originalEvent: event });
    const delay = this.delay();
    if (delay > 0) {
      if (this.showLoader() && !this.loaderDisabled() && this.isNewPosition()) {
        this._dLoading.set(true);
      }
      if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
      this.scrollTimeout = setTimeout(() => {
        const requested = this.updateScrollRange();
        if (!requested || this.loading() === undefined) {
          this._dLoading.set(false);
        }
      }, delay);
    } else {
      this.updateScrollRange();
    }
  }

  private isNewPosition(): boolean {
    const el = this.elementRef.nativeElement;
    const sizes = this.resolvedItemSize;
    const row = this.isHorizontal ? 0 : Math.floor(el.scrollTop / (sizes.rows || 1));
    const col = this.isVertical ? 0 : Math.floor(el.scrollLeft / (sizes.cols || 1));
    return this.appendOnly()
      ? row > this._firstRow() || col > this._firstCol()
      : row !== this._firstRow() || col !== this._firstCol();
  }

  /** Returns true when the new position requested another lazy page. */
  private updateScrollRange(): boolean {
    const el = this.elementRef?.nativeElement;
    if (!el) return false;
    const sizes = this.resolvedItemSize;
    const rawFirstRow = this.isHorizontal ? 0 : Math.floor(el.scrollTop / (sizes.rows || 1));
    const rawFirstCol = this.isVertical ? 0 : Math.floor(el.scrollLeft / (sizes.cols || 1));
    const nextFirstRow = this.appendOnly() ? Math.max(this._firstRow(), rawFirstRow) : rawFirstRow;
    const nextFirstCol = this.appendOnly() ? Math.max(this._firstCol(), rawFirstCol) : rawFirstCol;

    const changed = nextFirstRow !== this._firstRow() || nextFirstCol !== this._firstCol();
    if (!changed) return false;

    this._firstRow.set(nextFirstRow);
    this._firstCol.set(nextFirstCol);

    const lastRow = this.lastRow;
    const lastCol = this.lastCol;
    const prev = this.lastIndexRange;
    if (
      !prev ||
      prev.firstRow !== nextFirstRow ||
      prev.lastRow !== lastRow ||
      prev.firstCol !== nextFirstCol ||
      prev.lastCol !== lastCol
    ) {
      this.lastIndexRange = { firstRow: nextFirstRow, lastRow, firstCol: nextFirstCol, lastCol };
      if (this.isBoth) {
        this.onScrollIndexChange.emit({
          first: { rows: nextFirstRow, cols: nextFirstCol },
          last: { rows: lastRow, cols: lastCol },
        });
      } else {
        this.onScrollIndexChange.emit({
          first: this.isHorizontal ? nextFirstCol : nextFirstRow,
          last: this.isHorizontal ? lastCol : lastRow,
        });
      }
    }

    return this.lazy() && this.emitLazyLoad(this.activeFirst, this.activeLast, false);
  }

  private emitLazyLoad(first: number, last: number, isInitial: boolean): boolean {
    const liveCount = this.isHorizontal
      ? (this.columns()?.length ?? this.items().length)
      : this.items().length;
    const range = calculateLazyRange(first, last, liveCount, this.step());
    if (
      !isInitial &&
      this.lastLazyRange &&
      this.lastLazyRange.first === range.first &&
      this.lastLazyRange.last === range.last
    ) {
      return false;
    }
    this.lastLazyRange = range;
    Promise.resolve().then(() => {
      this.onLazyLoad.emit(range);
    });
    return true;
  }

  protected get isVertical(): boolean {
    return this.orientation() === "vertical";
  }

  protected get isHorizontal(): boolean {
    return this.orientation() === "horizontal";
  }

  protected get isBoth(): boolean {
    return this.orientation() === "both";
  }

  protected get hasColumns(): boolean {
    return Array.isArray(this.columns()) && this.columns()!.length > 0;
  }

  protected get resolvedItemSize(): { rows: number; cols: number } {
    return resolveItemSize(this.itemSize(), this.orientation());
  }

  protected get numRowsInViewport(): number {
    return calculateNumItemsInViewport(this._contentHeight(), this.resolvedItemSize.rows);
  }

  protected get numColsInViewport(): number {
    return calculateNumItemsInViewport(this._contentWidth(), this.resolvedItemSize.cols);
  }

  protected get activeNumItemsInViewport(): number {
    return this.isHorizontal ? this.numColsInViewport : this.numRowsInViewport;
  }

  protected get resolvedNumToleratedItems(): number {
    const explicit = this.numToleratedItems();
    if (explicit !== undefined) return explicit;
    return Math.ceil(this.activeNumItemsInViewport / 2);
  }

  protected get lastRow(): number {
    const liveItems = this.items();
    if (!liveItems) return 0;
    const raw = calculateLast(
      this._firstRow(),
      this.numRowsInViewport,
      this.numToleratedItems() ?? Math.ceil(this.numRowsInViewport / 2)
    );
    return Math.min(liveItems.length, raw);
  }

  protected get lastCol(): number {
    const cols = this.columns();
    const liveLen = cols
      ? cols.length
      : this.isBoth
        ? Array.isArray(this.items()[0])
          ? (this.items()[0] as unknown[]).length
          : 0
        : this.items().length;
    const raw = calculateLast(
      this._firstCol(),
      this.numColsInViewport,
      this.numToleratedItems() ?? Math.ceil(this.numColsInViewport / 2),
      true
    );
    return Math.min(liveLen, raw);
  }

  protected get activeFirst(): number {
    return this.isHorizontal ? this._firstCol() : this._firstRow();
  }

  protected get activeLast(): number {
    return this.isHorizontal ? this.lastCol : this.lastRow;
  }

  protected get showLoaderOverlay(): boolean {
    return (
      !this.loaderDisabled() && this.showLoader() && Boolean(this.loading() || this._dLoading())
    );
  }

  protected get loaderIndices(): number[] {
    const count = Math.max(1, this.activeNumItemsInViewport || 1);
    return Array.from({ length: count }, (_, i) => i);
  }

  protected get rootClass(): string {
    const base = this.cx("root", { inline: this.inline(), orientation: this.orientation() });
    return [base, this.styleClass()].filter(Boolean).join(" ");
  }

  protected get rootStyle(): Record<string, unknown> {
    const styles: Record<string, unknown> = {};
    if (this.scrollHeight() && (this.isVertical || this.isBoth)) {
      styles["height"] = this.scrollHeight();
    }
    if (this.scrollWidth() && (this.isHorizontal || this.isBoth)) {
      styles["width"] = this.scrollWidth();
    }
    return this.style() ? { ...styles, ...this.style() } : styles;
  }

  protected get contentStyle(): Record<string, string> {
    if (this.disabled() || this.inline()) {
      return {};
    }
    return {
      transform: calculateContentTranslate(
        this._firstRow(),
        this._firstCol(),
        this.resolvedItemSize.rows,
        this.resolvedItemSize.cols,
        this.orientation(),
        this.appendOnly()
      ),
    };
  }

  protected get spacerStyle(): Record<string, string> {
    if (this.disabled()) return {};
    const sizes = this.resolvedItemSize;
    const items = this.items();
    const cols = this.columns();
    const styles: Record<string, string> = {};
    if (this.isVertical || this.isBoth) {
      styles["height"] = `${items.length * sizes.rows}px`;
    }
    if (this.isHorizontal) {
      const len = cols ? cols.length : items.length;
      styles["width"] = `${len * sizes.cols}px`;
    } else if (this.isBoth) {
      const colLen = cols
        ? cols.length
        : Array.isArray(items[0])
          ? (items[0] as unknown[]).length
          : 0;
      styles["width"] = `${colLen * sizes.cols}px`;
    }
    return styles;
  }

  protected get itemStyle(): Record<string, string> {
    const sizes = this.resolvedItemSize;
    const styles: Record<string, string> = {};
    if (this.isVertical && sizes.rows) {
      styles["height"] = `${sizes.rows}px`;
    } else if (this.isHorizontal && sizes.cols) {
      styles["width"] = `${sizes.cols}px`;
    } else if (this.isBoth) {
      if (sizes.rows) styles["height"] = `${sizes.rows}px`;
      if (sizes.cols) styles["width"] = `${sizes.cols}px`;
    }
    return styles;
  }

  protected get loadedColumns(): unknown[] | undefined {
    const cols = this.columns();
    if (!cols) return undefined;
    if (this.disabled()) return cols;
    if (this.isHorizontal || this.isBoth) {
      const start = this.appendOnly() ? 0 : this._firstCol();
      return cols.slice(start, this.lastCol);
    }
    return cols;
  }

  protected visibleItems(): { index: number; value: unknown }[] {
    const liveItems = this.items();
    if (this.disabled()) {
      return liveItems.map((value, index) => ({ index, value }));
    }
    if (this.isHorizontal && this.hasColumns) {
      return liveItems.map((value, index) => ({ index, value }));
    }
    const start = this.appendOnly() ? 0 : this.activeFirst;
    const end = this.activeLast;
    const result: { index: number; value: unknown }[] = [];
    for (let i = start; i < end; i++) {
      const row = liveItems[i];
      // Grid rows given to a content template carry only the loaded columns.
      const value =
        this.isBoth && !this.hasColumns && Array.isArray(row)
          ? row.slice(this.appendOnly() ? 0 : this._firstCol(), this.lastCol)
          : row;
      result.push({ index: i, value });
    }
    return result;
  }

  protected visibleGridRows(): {
    index: number;
    value: unknown;
    cells: { index: number; value: unknown }[];
  }[] {
    const liveItems = this.items();
    const rowStart = this.disabled() || this.appendOnly() ? 0 : this._firstRow();
    const rowEnd = this.disabled() ? liveItems.length : this.lastRow;
    const colStart = this.disabled() || this.appendOnly() ? 0 : this._firstCol();
    const rows: { index: number; value: unknown; cells: { index: number; value: unknown }[] }[] =
      [];
    for (let r = rowStart; r < rowEnd; r++) {
      const rowData = liveItems[r];
      const cells: { index: number; value: unknown }[] = [];
      if (Array.isArray(rowData)) {
        const colEnd = this.disabled() ? rowData.length : Math.min(rowData.length, this.lastCol);
        for (let c = colStart; c < colEnd; c++) {
          cells.push({ index: c, value: rowData[c] });
        }
      }
      rows.push({ index: r, value: rowData, cells });
    }
    return rows;
  }

  protected trackItem(index: number, value: unknown): unknown {
    const fn = this.trackBy();
    return fn ? fn(index, value) : index;
  }

  protected trackRow(index: number, value: unknown): unknown {
    const fn = this.trackBy();
    return fn ? fn(index, value) : index;
  }

  protected getItemOptions(index: number): UScrollerItemOptions {
    const count = this.items().length;
    return {
      index,
      count,
      first: index === 0,
      last: index === count - 1,
      even: index % 2 === 0,
      odd: index % 2 !== 0,
    };
  }

  protected getLoaderOptions(index: number): UScrollerItemOptions {
    const count = this.loaderIndices.length;
    return {
      index,
      count,
      first: index === 0,
      last: index === count - 1,
      even: index % 2 === 0,
      odd: index % 2 !== 0,
      ...(this.isBoth ? { numCols: this.numColsInViewport } : {}),
    };
  }
}
