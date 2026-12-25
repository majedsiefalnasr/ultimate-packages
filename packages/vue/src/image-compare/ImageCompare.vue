<template>
  <div
    :class="cx('root')"
    :tabindex="tabindex"
    :aria-labelledby="ariaLabelledby"
    :aria-label="ariaLabel"
    v-bind="ptmi('root')"
  >
    <slot name="left"></slot>
    <span ref="right"><slot name="right"></slot></span>
    <input
      type="range"
      min="0"
      max="100"
      value="50"
      :class="cx('slider')"
      v-bind="ptm('slider')"
      @input="onSlide"
    />
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `ImageCompare` component (see
// .vendor-extracted/vue/imagecompare/ImageCompare.vue). Compares two
// images side by side with a slider: a `left` slot renders the base
// image, a `right` slot renders the overlay image clipped by a native
// `<input type="range">` slider — matching real source's own left/right
// slot + range-input structural shape.
//
// RTL clipping is mirrored by the component's `:dir(rtl)` stylesheet rule.
// Input updates the scoped reveal custom property, so the browser applies
// the current direction even when it changes after mount. Real source relies
// entirely on PrimeVue's theme CSS for the absolute positioning that makes
// the "right" image visually overlay the "left" one — no such theme package
// exists here (ADR-004: no Prime runtime dependency), so this port's own
// `imageCompareStyleModule` includes the minimum layout CSS needed for the
// compare effect to render correctly.
import { createBaseImageCompare } from "./BaseImageCompare";

export default {
  name: "UImageCompare",
  extends: createBaseImageCompare(),
  inheritAttrs: false,
  methods: {
    onSlide(event) {
      const value = event.target.value;
      this.$refs.right.style.setProperty("--u-imagecompare-scope-x", `${value}%`);
    },
  },
};
</script>
