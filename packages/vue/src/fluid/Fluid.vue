<template>
  <div :class="cx('root')" v-bind="ptmi('root')">
    <slot />
  </div>
</template>

<script>
import { createBaseFluid } from "./BaseFluid";

// PrimeVue's BaseFluid provides its instance as both `$pcFluid` and
// `$parentInstance`. The base pass-through mixin already provides the latter.
export default {
  name: "UFluid",
  extends: createBaseFluid(),
  inheritAttrs: false,
};
</script>
