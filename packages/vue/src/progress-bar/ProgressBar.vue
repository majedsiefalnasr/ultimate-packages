<template>
  <div
    :class="cx('root', { mode })"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="value ?? undefined"
    v-bind="ptmi('root')"
  >
    <div
      v-if="mode === 'determinate'"
      :class="cx('value')"
      :style="{ width: value != null ? value + '%' : undefined }"
      v-bind="ptm('value')"
    >
      <div
        v-if="showValue && value != null && value !== 0"
        :class="cx('label')"
        v-bind="ptm('label')"
      >
        <slot>{{ value + unit }}</slot>
      </div>
    </div>
    <div v-else :class="cx('value')" v-bind="ptm('value')"></div>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `ProgressBar` component (see
// .vendor-extracted/vue/progressbar/ProgressBar.vue). Confirmed against
// real source (all 3 frameworks): extends the bare `BaseComponent` tier
// (no v-model/writeValue) — a process-status indicator with
// `determinate` (numeric `value` + optional label) and `indeterminate`
// (animated, no value) modes.
//
// As in PrimeVue, there is no default value, the label is hidden without a
// value (or at 0), and the default slot replaces the label text.
import { createBaseProgressBar } from "./BaseProgressBar";

export default {
  name: "UProgressBar",
  extends: createBaseProgressBar(),
  inheritAttrs: false,
};
</script>
