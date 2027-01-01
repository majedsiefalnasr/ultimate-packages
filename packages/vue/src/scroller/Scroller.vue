<template>
  <div
    ref="elementRef"
    :class="rootClass"
    :style="rootStyle"
    :tabindex="tabindex"
    :data-num-items-in-viewport="activeNumItemsInViewport"
    :data-last="activeLast"
    :data-first="activeFirst"
    :aria-busy="loading ? 'true' : null"
    v-bind="ptmi('root')"
    @scroll="onScroll"
  >
    <div
      v-if="showLoaderOverlay"
      :class="cx('loader', { hasLoaderTemplate: Boolean($slots.loader) })"
      v-bind="ptm('loader')"
    >
      <template v-if="$slots.loader">
        <slot
          v-for="idx in loaderIndices"
          :key="idx"
          name="loader"
          :options="getLoaderOptions(idx)"
        />
      </template>
      <slot v-else-if="$slots.loadingicon" name="loadingicon" />
      <span v-else :class="cx('loadingIcon')" v-bind="ptm('loadingIcon')"></span>
    </div>
    <div
      :class="cx('content', { loading: showLoaderOverlay })"
      data-u-scroller-content
      :style="contentStyle"
      v-bind="ptm('content')"
    >
      <template v-if="!showLoaderOverlay">
        <slot
          name="content"
          :items="visibleItems"
          :get-item-options="getItemOptions"
          :get-loader-options="getLoaderOptions"
          :item-size="itemSize"
          :loading="loading"
          :columns="loadedColumns"
          :content-style="contentStyle"
          :spacer-style="spacerStyle"
          :vertical="isVertical"
          :horizontal="isHorizontal"
          :both="isBoth"
        >
          <template v-if="isBoth && !hasColumns">
            <div
              v-for="row in visibleGridRows"
              :key="getItemKey(row.index, row.value)"
              data-u-scroller-row
              :class="cx('row')"
              :style="resolvedItemSize.rows ? { height: resolvedItemSize.rows + 'px' } : undefined"
              v-bind="ptm('row')"
            >
              <div
                v-for="cell in row.cells"
                :key="cell.index"
                data-u-scroller-item
                :class="cx('item')"
                :style="itemStyle"
                v-bind="ptm('item')"
              >
                {{ cell.value }}
              </div>
            </div>
          </template>
          <template v-else>
            <div
              v-for="entry in visibleItems"
              :key="getItemKey(entry.index, entry.value)"
              :class="cx('item')"
              data-u-scroller-item
              :style="itemStyle"
              v-bind="ptm('item')"
            >
              {{ entry.value }}
            </div>
          </template>
        </slot>
      </template>
    </div>
    <div v-if="showSpacer" :class="cx('spacer')" :style="spacerStyle" v-bind="ptm('spacer')"></div>
  </div>
</template>

<script>
import { createBaseScroller } from "./base-scroller";
import {
  calculateContentTranslate,
  calculateLast,
  calculateLazyRange,
  calculateNumItemsInViewport,
  calculateScrollInViewPosition,
  resolveItemSize,
} from "@ultimate/uix-data";

export default {
  name: "UScroller",
  extends: createBaseScroller(),
  inheritAttrs: false,
  props: {
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: undefined },
    lazy: { type: Boolean, default: false },
  },
  emits: ["lazy-load", "scroll", "scroll-index-change"],
  data() {
    return {
      first: 0,
      firstCol: 0,
      last: 0,
      lastCol: 0,
      numItemsInViewport: 0,
      numColsInViewport: 0,
      contentSize: 0,
      contentWidth: 0,
      dLoading: false,
      resizeObserver: null,
      scrollTimeout: null,
      resizeTimeout: null,
      lastLazyRange: null,
      lastIndexRange: null,
      autoSizeDefaultWidth: null,
      autoSizeDefaultHeight: null,
      // Kept in state: Vue re-applies the whole bound style on every render.
      autoSizeStyle: {},
    };
  },
  computed: {
    isVertical() {
      return this.orientation === "vertical";
    },
    isHorizontal() {
      return this.orientation === "horizontal";
    },
    isBoth() {
      return this.orientation === "both";
    },
    hasColumns() {
      return Array.isArray(this.columns) && this.columns.length > 0;
    },
    resolvedItemSize() {
      return resolveItemSize(this.itemSize, this.orientation);
    },
    resolvedNumToleratedItems() {
      return this.numToleratedItems !== null
        ? this.numToleratedItems
        : Math.ceil(this.activeNumItemsInViewport / 2);
    },
    activeNumItemsInViewport() {
      return this.isHorizontal ? this.numColsInViewport : this.numItemsInViewport;
    },
    activeFirst() {
      return this.isHorizontal ? this.firstCol : this.first;
    },
    activeLast() {
      return this.isHorizontal ? this.lastCol : this.last;
    },
    showLoaderOverlay() {
      return !this.loaderDisabled && this.showLoader && Boolean(this.loading || this.dLoading);
    },
    loaderIndices() {
      const count = Math.max(1, this.activeNumItemsInViewport || 1);
      return Array.from({ length: count }, (_, i) => i);
    },
    colTotalLength() {
      if (this.columns) return this.columns.length;
      if (this.isBoth) {
        return Array.isArray(this.items[0]) ? this.items[0].length : 0;
      }
      return this.items.length;
    },
    loadedColumns() {
      if (!this.columns) return undefined;
      if (this.disabled) return this.columns;
      if (this.isHorizontal || this.isBoth) {
        return this.columns.slice(this.appendOnly ? 0 : this.firstCol, this.lastCol);
      }
      return this.columns;
    },
    visibleItems() {
      if (this.disabled) {
        return this.items.map((value, index) => ({ index, value }));
      }
      if (this.isHorizontal && this.hasColumns) {
        return this.items.map((value, index) => ({ index, value }));
      }
      const start = this.appendOnly ? 0 : this.activeFirst;
      const end = this.activeLast;
      const result = [];
      for (let i = start; i < end; i++) {
        const row = this.items[i];
        // Grid rows given to a content slot carry only the loaded columns.
        const value =
          this.isBoth && !this.hasColumns && Array.isArray(row)
            ? row.slice(this.appendOnly ? 0 : this.firstCol, this.lastCol)
            : row;
        result.push({ index: i, value });
      }
      return result;
    },
    visibleGridRows() {
      const rowStart = this.disabled || this.appendOnly ? 0 : this.first;
      const rowEnd = this.disabled ? this.items.length : this.last;
      const colStart = this.disabled || this.appendOnly ? 0 : this.firstCol;
      const rows = [];
      for (let r = rowStart; r < rowEnd; r++) {
        const rowData = this.items[r];
        const cells = [];
        if (Array.isArray(rowData)) {
          const colEnd = this.disabled ? rowData.length : Math.min(rowData.length, this.lastCol);
          for (let c = colStart; c < colEnd; c++) {
            cells.push({ index: c, value: rowData[c] });
          }
        }
        rows.push({ index: r, value: rowData, cells });
      }
      return rows;
    },
    rootClass() {
      return [
        this.cx("root", { inline: this.inline, orientation: this.orientation }),
        this.$attrs.class,
      ];
    },
    rootStyle() {
      const styles = {};
      if (this.scrollHeight && (this.isVertical || this.isBoth)) {
        styles.height = this.scrollHeight;
      }
      if (this.scrollWidth && (this.isHorizontal || this.isBoth)) {
        styles.width = this.scrollWidth;
      }
      return this.autoSize ? { ...styles, ...this.autoSizeStyle } : styles;
    },
    contentStyle() {
      if (this.disabled || this.inline) return {};
      return {
        transform: calculateContentTranslate(
          this.first,
          this.firstCol,
          this.resolvedItemSize.rows,
          this.resolvedItemSize.cols,
          this.orientation,
          this.appendOnly
        ),
      };
    },
    spacerStyle() {
      if (this.disabled) return {};
      const styles = {};
      if (this.isVertical || this.isBoth) {
        styles.height = this.items.length * this.resolvedItemSize.rows + "px";
      }
      if (this.isHorizontal || this.isBoth) {
        styles.width = this.colTotalLength * this.resolvedItemSize.cols + "px";
      }
      return styles;
    },
    itemStyle() {
      const sizes = this.resolvedItemSize;
      const styles = {};
      if (this.isVertical && sizes.rows) {
        styles.height = sizes.rows + "px";
      } else if (this.isHorizontal && sizes.cols) {
        styles.width = sizes.cols + "px";
      } else if (this.isBoth) {
        if (sizes.rows) styles.height = sizes.rows + "px";
        if (sizes.cols) styles.width = sizes.cols + "px";
      }
      return styles;
    },
  },
  watch: {
    items: {
      immediate: true,
      handler() {
        this.recompute();
        if (this.autoSize && !this.loading) {
          this.scheduleAutoSize();
        }
      },
    },
    itemSize() {
      this.recompute();
    },
    numToleratedItems() {
      this.recompute();
    },
    orientation() {
      this.recompute();
    },
    columns() {
      this.recompute();
    },
    loading(val) {
      if (val === false) this.dLoading = false;
      if (this.autoSize && !val) {
        this.scheduleAutoSize();
      }
    },
  },
  mounted() {
    const el = this.$refs.elementRef;
    this.contentSize = el.offsetHeight;
    this.contentWidth = el.offsetWidth;
    this.autoSizeDefaultHeight = el.offsetHeight;
    this.autoSizeDefaultWidth = el.offsetWidth;
    this.recompute();

    this.resizeObserver = new ResizeObserver(() => {
      const measure = () => {
        const node = this.$refs.elementRef;
        if (!node) return;
        this.contentSize = node.offsetHeight;
        this.contentWidth = node.offsetWidth;
        this.recompute();
      };
      if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
      if ((this.contentSize === 0 && this.contentWidth === 0) || this.resizeDelay <= 0) {
        measure();
      } else {
        this.resizeTimeout = setTimeout(measure, this.resizeDelay);
      }
    });
    this.resizeObserver.observe(el);

    if (this.lazy) {
      this.emitLazyLoad(this.activeFirst, this.activeLast, true);
    }
    if (this.autoSize && !this.loading) {
      this.scheduleAutoSize();
    }
  },
  beforeUnmount() {
    this.resizeObserver?.disconnect();
    if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
    if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
  },
  methods: {
    recompute() {
      const sizes = this.resolvedItemSize;
      this.numItemsInViewport = calculateNumItemsInViewport(this.contentSize, sizes.rows);
      this.numColsInViewport = calculateNumItemsInViewport(this.contentWidth, sizes.cols);

      const rowTol =
        this.numToleratedItems !== null
          ? this.numToleratedItems
          : Math.ceil(this.numItemsInViewport / 2);
      const colTol =
        this.numToleratedItems !== null
          ? this.numToleratedItems
          : Math.ceil(this.numColsInViewport / 2);

      const rawLast = calculateLast(this.first, this.numItemsInViewport, rowTol);
      this.last = this.getLast(rawLast, false);
      const rawLastCol = calculateLast(this.firstCol, this.numColsInViewport, colTol, true);
      this.lastCol = this.getLast(rawLastCol, true);
    },
    getLast(last = 0, isCols = false) {
      if (!this.items) return 0;
      const liveLength = isCols ? this.colTotalLength : this.items.length;
      return Math.min(liveLength, last);
    },
    scheduleAutoSize() {
      Promise.resolve().then(() => {
        const el = this.$refs.elementRef;
        if (!el) return;
        const content = el.querySelector("[data-u-scroller-content]");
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

        const next = {};
        if (this.isHorizontal || this.isBoth) {
          const defaultW = this.autoSizeDefaultWidth ?? el.offsetWidth;
          if (measuredW < defaultW) {
            next.width = `${measuredW}px`;
          } else if (this.scrollWidth) {
            next.width = this.scrollWidth;
          } else if (defaultW) {
            next.width = `${defaultW}px`;
          }
        }
        if (this.isVertical || this.isBoth) {
          const defaultH = this.autoSizeDefaultHeight ?? el.offsetHeight;
          if (measuredH < defaultH) {
            next.height = `${measuredH}px`;
          } else if (this.scrollHeight) {
            next.height = this.scrollHeight;
          } else if (defaultH) {
            next.height = `${defaultH}px`;
          }
        }
        this.autoSizeStyle = next;
      });
    },
    onScroll(event) {
      this.$emit("scroll", event);
      if (this.delay > 0) {
        if (this.showLoader && !this.loaderDisabled && this.isNewPosition()) {
          this.dLoading = true;
        }
        if (this.scrollTimeout) clearTimeout(this.scrollTimeout);
        this.scrollTimeout = setTimeout(() => {
          const requested = this.updateScrollRange();
          if (!requested || this.loading === undefined) {
            this.dLoading = false;
          }
        }, this.delay);
      } else {
        this.updateScrollRange();
      }
    },
    isNewPosition() {
      const el = this.$refs.elementRef;
      if (!el) return false;
      const sizes = this.resolvedItemSize;
      const row = this.isHorizontal ? 0 : Math.floor(el.scrollTop / (sizes.rows || 1));
      const col = this.isVertical ? 0 : Math.floor(el.scrollLeft / (sizes.cols || 1));
      return this.appendOnly
        ? row > this.first || col > this.firstCol
        : row !== this.first || col !== this.firstCol;
    },
    // Returns true when the new position requested another lazy page.
    updateScrollRange() {
      const el = this.$refs.elementRef;
      if (!el) return false;
      const sizes = this.resolvedItemSize;
      const rawFirst = this.isHorizontal ? 0 : Math.floor(el.scrollTop / (sizes.rows || 1));
      const rawFirstCol = this.isVertical ? 0 : Math.floor(el.scrollLeft / (sizes.cols || 1));
      const nextFirst = this.appendOnly ? Math.max(this.first, rawFirst) : rawFirst;
      const nextFirstCol = this.appendOnly ? Math.max(this.firstCol, rawFirstCol) : rawFirstCol;

      if (nextFirst === this.first && nextFirstCol === this.firstCol) return false;

      this.first = nextFirst;
      this.firstCol = nextFirstCol;
      this.recompute();

      const prev = this.lastIndexRange;
      if (
        !prev ||
        prev.first !== this.first ||
        prev.last !== this.last ||
        prev.firstCol !== this.firstCol ||
        prev.lastCol !== this.lastCol
      ) {
        this.lastIndexRange = {
          first: this.first,
          last: this.last,
          firstCol: this.firstCol,
          lastCol: this.lastCol,
        };
        if (this.isBoth) {
          this.$emit("scroll-index-change", {
            first: { rows: this.first, cols: this.firstCol },
            last: { rows: this.last, cols: this.lastCol },
          });
        } else {
          this.$emit("scroll-index-change", {
            first: this.isHorizontal ? this.firstCol : this.first,
            last: this.isHorizontal ? this.lastCol : this.last,
          });
        }
      }

      return this.lazy && this.emitLazyLoad(this.activeFirst, this.activeLast, false);
    },
    emitLazyLoad(first, last, isInitial) {
      const range = calculateLazyRange(
        first,
        last,
        this.isHorizontal ? this.colTotalLength : this.items.length,
        this.step
      );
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
        this.$emit("lazy-load", range);
      });
      return true;
    },
    scrollTo(options) {
      this.$refs.elementRef.scrollTo(options);
    },
    scrollToIndex(index, behavior = "auto") {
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
    },
    scrollInView(index, to, behavior = "auto") {
      const el = this.$refs.elementRef;
      if (!el) return;
      const sizes = this.resolvedItemSize;
      if (this.isBoth && Array.isArray(index)) {
        this.scrollTo({
          top: calculateScrollInViewPosition(index[0], sizes.rows, this.numItemsInViewport, to),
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
          top: calculateScrollInViewPosition(idx, sizes.rows, this.numItemsInViewport, to),
          behavior,
        });
      }
    },
    getRenderedRange() {
      const el = this.$refs.elementRef;
      const sizes = this.resolvedItemSize;
      const vpFirstRow = Math.floor((el?.scrollTop ?? 0) / (sizes.rows || 1));
      const vpLastRow = vpFirstRow + this.numItemsInViewport;
      const vpFirstCol = Math.floor((el?.scrollLeft ?? 0) / (sizes.cols || 1));
      const vpLastCol = vpFirstCol + this.numColsInViewport;
      if (this.isBoth) {
        return {
          first: { rows: this.first, cols: this.firstCol },
          last: { rows: this.last, cols: this.lastCol },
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
    },
    getItemKey(index, value) {
      return this.trackBy ? this.trackBy(index, value) : index;
    },
    getItemOptions(index) {
      return {
        index,
        count: this.items.length,
        first: index === 0,
        last: index === this.items.length - 1,
        even: index % 2 === 0,
        odd: index % 2 !== 0,
      };
    },
    getLoaderOptions(index) {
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
    },
  },
};
</script>
