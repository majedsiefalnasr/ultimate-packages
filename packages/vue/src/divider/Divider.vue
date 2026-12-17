<template>
  <div
    :class="cx('root', { layout, type, align })"
    :style="rootStyle"
    :data-p="dataP"
    :aria-orientation="layout"
    role="separator"
    v-bind="ptmi('root')"
  >
    <div v-if="$slots.default" :class="cx('content')" :data-p="dataP" v-bind="ptm('content')">
      <slot></slot>
    </div>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Divider` component (see
// .vendor-extracted/vue/divider/Divider.vue). Separates content with a
// horizontal or vertical rule, with an optional default-slot label
// centered on the rule — matching real source's own `layout` structural
// shape.
//
// `type` picks a solid, dashed or dotted rule and `align` positions the
// label (`left`/`center`/`right` horizontally, `top`/`center`/`bottom`
// vertically). Consumer attributes land on the root through `ptmi`.
import { createBaseDivider } from "./BaseDivider";
import { dividerRootStyle } from "./divider-style";

export default {
  name: "UDivider",
  extends: createBaseDivider(),
  inheritAttrs: false,
  computed: {
    rootStyle() {
      return dividerRootStyle(this.layout, this.align);
    },
    dataP() {
      return [this.align, this.layout, this.type].filter(Boolean).join(" ") || null;
    },
  },
};
</script>
