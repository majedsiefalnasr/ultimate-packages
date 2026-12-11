<template>
  <div :class="cx('root')" v-bind="ptmi('root')">
    <slot />
  </div>
</template>

<script>
import { uuid } from "@ultimate/uix-utils";
import { createBaseCheckboxGroup } from "./BaseCheckboxGroup";

// Ultimate-owned adaptation of PrimeVue 4.5.5's CheckboxGroup.vue. The group
// holds one array value (`v-model`) for the UCheckbox components in its slot
// and gives them a shared input `name`, generated after mount when none is
// passed. `invalid` marks every child's root. The `@primevue/forms`
// integration is not ported (ADR-039).
export default {
  name: "UCheckboxGroup",
  extends: createBaseCheckboxGroup(),
  inheritAttrs: false,
  data() {
    return { groupName: this.name };
  },
  watch: {
    name(newValue) {
      this.groupName = newValue || uuid("checkbox-group-");
    },
  },
  mounted() {
    this.groupName = this.groupName || uuid("checkbox-group-");
  },
};
</script>
