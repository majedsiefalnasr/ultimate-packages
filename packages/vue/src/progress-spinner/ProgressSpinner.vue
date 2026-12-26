<template>
  <div
    :class="cx('root')"
    role="progressbar"
    aria-busy="true"
    :aria-label="ariaLabel"
    v-bind="ptmi('root')"
  >
    <svg
      :class="cx('spin')"
      viewBox="25 25 50 50"
      :style="{ animationDuration }"
      v-bind="ptm('spin')"
    >
      <circle
        :class="cx('circle')"
        cx="50"
        cy="50"
        r="20"
        :fill="fill"
        :stroke-width="strokeWidth"
        stroke-miterlimit="10"
        v-bind="ptm('circle')"
      />
    </svg>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `ProgressSpinner` component (see
// .vendor-extracted/vue/progressspinner/ProgressSpinner.vue). Confirmed
// against real source (all 3 frameworks): extends the bare `BaseComponent`
// tier (no v-model/writeValue) — a purely visual, indeterminate SVG-circle
// spinner with a configurable stroke width, fill, and animation duration.
// No determinate/indeterminate mode distinction exists in real source
// (unlike `ProgressBar`) — it is always an indeterminate busy indicator.
// `ptmi('root')` carries `pt` and fall-through attributes onto the root, so
// `inheritAttrs` is off; `ptm('spin')` and `ptm('circle')` expose the inner
// sections, and `ptOptions`, `unstyled`, and `dt` come from `createBaseComponent`.
import { createBaseProgressSpinner } from "./BaseProgressSpinner";

export default {
  name: "UProgressSpinner",
  extends: createBaseProgressSpinner(),
  inheritAttrs: false,
};
</script>
