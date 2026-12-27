<template>
  <div
    :class="cx('root', { layout })"
    :data-resizing="resizing || undefined"
    v-bind="ptmi('root', { context: { nested: isNestedSplitter } })"
  >
    <template v-for="(panel, i) of panels" :key="i">
      <div
        :class="cx('panel', { nested: isNestedPanel(panel, i) })"
        tabindex="-1"
        v-bind="panelAttrs(panel, i)"
      >
        <slot :item="panel" :index="i"></slot>
      </div>
      <div
        v-if="i !== panels.length - 1"
        :class="cx('gutter')"
        @mousedown="onGutterMouseDown($event, i)"
        @touchstart="onGutterTouchStart($event, i)"
        v-bind="ptm('gutter')"
      >
        <div
          :class="cx('gutterHandle')"
          role="separator"
          tabindex="0"
          :style="gutterStyle"
          :aria-orientation="layout"
          :aria-valuenow="panelSizes[i]"
          @keyup="onGutterKeyUp"
          @keydown="onGutterKeyDown($event, i)"
          v-bind="ptm('gutterHandle')"
        ></div>
      </div>
    </template>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Splitter`/`SplitterPanel`
// components. Instead of scanning `SplitterPanel` slot children, it takes a
// `panels` config array ({ size?, minSize?, attrs? }) and renders each panel's
// content through the default slot, which receives `{ item, index }`.
// Sizes, the drag and keyboard mechanism, RTL drag direction, the `resize`
// event and `stateKey`/`stateStorage` persistence follow PrimeVue. A drag
// stops at a panel's minSize and keeps the adjacent pair's total.
import { mergeProps } from "vue";
import { isRTL } from "@ultimate/uix-utils";
import { createBaseSplitter } from "./BaseSplitter";

export default {
  name: "USplitter",
  extends: createBaseSplitter(),
  inheritAttrs: false,
  data() {
    return {
      panelSizes: this.panels.map((_, index) => this.configuredSize(index)),
      resizing: false,
    };
  },
  // Storage is read after mount, so server and first client render agree.
  mounted() {
    this.initializePanels();
  },
  dragSize: 0,
  dragStartPos: 0,
  prevPanelIndex: 0,
  prevPanelSize: 0,
  nextPanelSize: 0,
  mouseMoveListener: null,
  mouseUpListener: null,
  touchMoveListener: null,
  touchEndListener: null,
  repeatTimer: null,
  beforeUnmount() {
    this.unbindMouseListeners();
    this.unbindTouchListeners();
    this.clearRepeatTimer();
  },
  watch: {
    panelSizeConfig() {
      this.initializePanels();
    },
  },
  computed: {
    isNestedSplitter() {
      return this.$parentInstance?._ptName?.() === "splitter";
    },
    panelSizeConfig() {
      return this.panels.map((_, index) => this.configuredSize(index)).join(",");
    },
    horizontal() {
      return this.layout === "horizontal";
    },
    gutterStyle() {
      return this.horizontal
        ? { width: `${this.gutterSize}px` }
        : { height: `${this.gutterSize}px` };
    },
  },
  methods: {
    isNestedPanel(item, index) {
      const content = this.$slots.default?.({ item, index }) ?? [];
      return content.some((vnode) => vnode.type?.name === "USplitter");
    },
    panelAttrs(panel, index) {
      return mergeProps(
        panel?.attrs ?? {},
        this.ptm("panel", { context: { index, nested: this.isNestedPanel(panel, index) } }),
        {
          style: { flexBasis: this.panelBasis(index) },
        }
      );
    },
    configuredSize(index) {
      return this.panels[index]?.size ?? 100 / this.panels.length;
    },
    /** Applies the saved sizes, or the configured ones without any. */
    initializePanels() {
      this.panelSizes =
        this.restoreState() ?? this.panels.map((_, index) => this.configuredSize(index));
    },
    resetState() {
      this.initializePanels();
    },
    getStorage() {
      if (this.stateStorage === "local") return window.localStorage;
      if (this.stateStorage === "session") return window.sessionStorage;
      throw new Error(
        `${this.stateStorage} is not a valid value for the state storage, supported values are "local" and "session".`
      );
    },
    saveState() {
      if (this.stateKey == null) return;
      this.getStorage().setItem(this.stateKey, JSON.stringify(this.panelSizes));
    },
    restoreState() {
      if (this.stateKey == null || typeof window === "undefined") return null;
      const stored = this.getStorage().getItem(this.stateKey);
      if (!stored) return null;
      let sizes;
      try {
        sizes = JSON.parse(stored);
      } catch {
        return null;
      }
      const fits = Array.isArray(sizes) && sizes.length === this.panels.length;
      return fits && sizes.every(Number.isFinite) ? sizes : null;
    },
    panelBasis(index) {
      const size = this.panelSizes[index] ?? this.configuredSize(index);
      const gutterCount = Math.max(this.panels.length - 1, 0);
      return `calc(${size}% - ${gutterCount * this.gutterSize}px)`;
    },
    minSizeOf(index) {
      return this.panels[index]?.minSize ?? 0;
    },
    pointFromEvent(event) {
      if (event.changedTouches) {
        const touch = event.changedTouches[0];
        return { pageX: touch.pageX, pageY: touch.pageY };
      }
      return { pageX: event.pageX, pageY: event.pageY };
    },
    resizeStart(event, index, isKeyDown) {
      this.dragSize = this.horizontal ? this.$el.offsetWidth : this.$el.offsetHeight;

      if (!isKeyDown) {
        const point = this.pointFromEvent(event);
        this.dragStartPos = this.horizontal ? point.pageX : point.pageY;
      }

      this.prevPanelIndex = index;
      this.prevPanelSize = this.panelSizes[index] ?? 0;
      this.nextPanelSize = this.panelSizes[index + 1] ?? 0;

      this.resizing = true;
      this.$emit("resizestart", { originalEvent: event, sizes: [...this.panelSizes] });
    },
    resize(event, step, isKeyDown) {
      if (!isKeyDown && this.dragSize === 0) return;
      let newPrevPanelSize;
      let newNextPanelSize;

      if (isKeyDown) {
        // Vertically, a negative step (ArrowDown) grows the panel above the gutter.
        const delta = this.horizontal ? (step ?? 0) : -(step ?? 0);
        newPrevPanelSize = this.prevPanelSize + delta;
        newNextPanelSize = this.nextPanelSize - delta;
      } else {
        const point = this.pointFromEvent(event);
        const pos = this.horizontal ? point.pageX : point.pageY;
        const direction = this.horizontal && isRTL(this.$el) ? -1 : 1;
        const delta = (direction * (pos - this.dragStartPos) * 100) / this.dragSize;
        newPrevPanelSize = this.prevPanelSize + delta;
        newNextPanelSize = this.nextPanelSize - delta;
      }

      // The adjacent pair keeps its total, so the other panels never move and
      // the sizes never add up to more than before the drag.
      const prevMin = this.minSizeOf(this.prevPanelIndex);
      const nextMin = this.minSizeOf(this.prevPanelIndex + 1);
      const pairSize = this.prevPanelSize + this.nextPanelSize;
      if (pairSize < prevMin + nextMin) return;
      newPrevPanelSize = Math.min(Math.max(prevMin, newPrevPanelSize), pairSize - nextMin);
      newNextPanelSize = pairSize - newPrevPanelSize;

      const next = [...this.panelSizes];
      next[this.prevPanelIndex] = newPrevPanelSize;
      next[this.prevPanelIndex + 1] = newNextPanelSize;
      this.panelSizes = next;
      this.$emit("resize", { originalEvent: event, sizes: [...next] });
    },
    resizeEnd(event) {
      this.resizing = false;
      this.saveState();
      this.$emit("resizeend", { originalEvent: event, sizes: [...this.panelSizes] });
    },
    onGutterMouseDown(event, index) {
      this.resizeStart(event, index);
      this.bindMouseListeners();
    },
    onGutterTouchStart(event, index) {
      this.resizeStart(event, index);
      this.bindTouchListeners();
      // Stops the emulated mouse events from starting a second resize.
      event.preventDefault();
    },
    onGutterKeyUp() {
      this.clearRepeatTimer();
      this.resizeEnd(new Event("keyup"));
    },
    onGutterKeyDown(event, index) {
      const horizontal = this.horizontal;
      switch (event.code) {
        case "ArrowLeft":
          if (horizontal) this.setRepeatTimer(event, index, this.step * -1);
          event.preventDefault();
          break;
        case "ArrowRight":
          if (horizontal) this.setRepeatTimer(event, index, this.step);
          event.preventDefault();
          break;
        case "ArrowDown":
          if (!horizontal) this.setRepeatTimer(event, index, this.step * -1);
          event.preventDefault();
          break;
        case "ArrowUp":
          if (!horizontal) this.setRepeatTimer(event, index, this.step);
          event.preventDefault();
          break;
        default:
          break;
      }
    },
    setRepeatTimer(event, index, step) {
      this.clearRepeatTimer();
      const repeat = () => {
        this.resizeStart(event, index, true);
        this.resize(event, step, true);
      };
      repeat();
      this.repeatTimer = setInterval(repeat, 40);
    },
    clearRepeatTimer() {
      if (this.repeatTimer) {
        clearInterval(this.repeatTimer);
        this.repeatTimer = null;
      }
    },
    bindMouseListeners() {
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
    },
    bindTouchListeners() {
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
    },
    unbindMouseListeners() {
      if (this.mouseMoveListener) {
        document.removeEventListener("mousemove", this.mouseMoveListener);
        this.mouseMoveListener = null;
      }
      if (this.mouseUpListener) {
        document.removeEventListener("mouseup", this.mouseUpListener);
        this.mouseUpListener = null;
      }
    },
    unbindTouchListeners() {
      if (this.touchMoveListener) {
        document.removeEventListener("touchmove", this.touchMoveListener);
        this.touchMoveListener = null;
      }
      if (this.touchEndListener) {
        document.removeEventListener("touchend", this.touchEndListener);
        this.touchEndListener = null;
      }
    },
  },
};
</script>
