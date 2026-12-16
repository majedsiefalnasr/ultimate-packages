<template>
  <div :class="cx('root')" :style="rootStyle" v-bind="ptmi('root')">
    <canvas
      ref="canvas"
      role="img"
      :width="width"
      :height="height"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledBy"
      @click="onCanvasClick($event)"
      v-bind="{ ...canvasProps, ...ptm('canvas') }"
    ></canvas>
  </div>
</template>
<script>
// Ultimate-owned adaptation of PrimeVue's `Chart` (a Chart.js wrapper). Differences
// from Prime, all approved in Spec A1: a default `role="img"` with `ariaLabel`/
// `ariaLabelledBy`; `type`/`data`/`options`/`plugins` all reinitialize; `options` is
// cloned and never mutated; `loaded` only fires with a real instance; a late import
// after unmount is ignored; no `generateLegend` (absent from Chart.js 4, ADR in Task 8).
import { createBaseChart } from "./BaseChart";
import { toRaw } from "vue";
import { chartRootStyle } from "./chart-style";
import { loadChart } from "./load-chart";

function cloneOptions(value) {
  if (Array.isArray(value)) return value.map(cloneOptions);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const out = {};
    for (const key of Object.keys(value)) out[key] = cloneOptions(value[key]);
    return out;
  }
  return value;
}

export default {
  name: "UChart",
  extends: createBaseChart(),
  inheritAttrs: false,
  emits: ["select", "loaded"],
  chart: null,
  computed: {
    rootStyle() {
      return chartRootStyle;
    },
  },
  watch: {
    data: {
      handler() {
        this.reinit();
      },
      deep: true,
    },
    type() {
      this.reinit();
    },
    options() {
      this.reinit();
    },
    plugins() {
      this.reinit();
    },
  },
  mounted() {
    this.initChart();
  },
  beforeUnmount() {
    this.unmounted = true;
    this.destroyChart();
  },
  methods: {
    destroyChart() {
      if (this.chart) {
        this.chart.destroy();
        this.chart = null;
      }
    },
    initChart() {
      const token = (this.initToken = (this.initToken || 0) + 1);
      loadChart().then(
        (module) => {
          // Stale (a newer init started) or unmounted while the import was pending.
          if (this.unmounted || token !== this.initToken) return;
          this.destroyChart();
          if (!module || !module.default) return;
          this.chart = new module.default(this.$refs.canvas, {
            type: this.type,
            data: toRaw(this.data),
            options: cloneOptions(this.options),
            plugins: toRaw(this.plugins),
          });
          this.$emit("loaded", this.chart);
        },
        () => {
          if (this.unmounted || token !== this.initToken) return;
          console.error(
            '[@ultimate/vue] UChart requires the optional peer dependency "chart.js" (^4.5), which could not be loaded. Install it with: npm install chart.js'
          );
        }
      );
    },
    getCanvas() {
      return this.$refs.canvas;
    },
    getChart() {
      return this.chart;
    },
    getBase64Image() {
      return this.chart ? this.chart.toBase64Image() : undefined;
    },
    refresh() {
      if (this.chart) this.chart.update();
    },
    reinit() {
      this.initChart();
    },
    onCanvasClick(event) {
      if (!this.chart) return;
      const element = this.chart.getElementsAtEventForMode(
        event,
        "nearest",
        { intersect: true },
        false
      );
      const dataset = this.chart.getElementsAtEventForMode(
        event,
        "dataset",
        { intersect: true },
        false
      );
      if (element && element[0] && dataset) {
        this.$emit("select", { originalEvent: event, element: element[0], dataset });
      }
    },
  },
};
</script>
