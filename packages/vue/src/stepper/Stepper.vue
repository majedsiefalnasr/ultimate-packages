<template>
  <div v-bind="ptmi('root')" :class="cx('stepperRoot')" role="tablist">
    <slot></slot>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Stepper` component (see
// `.vendor-extracted/vue/stepper/Stepper.vue`). Container/state-owner for
// the Stepper family — this family's 1st (container-first) member,
// providing `$pcStepper: this` so descendant members (`UStepList` ->
// `UStepItem` -> `UStep`, `UStepPanels` -> `UStepPanel`) can `inject` the
// active `value`, matching real PrimeVue's own `provide()` mechanism
// (verified this task's Step 1, `BaseStepper.vue`) — same rationale as
// this same capability's `UTabs` sibling's own doc comment.
//
// `d_value` is derived directly from `this.value` (the `value` prop),
// independently of any parent tier's own `data()`, per this task's own
// documented Vue multi-tier-`data()` pitfall.
import { useId } from "vue";
import { createBaseStepper } from "./BaseStepper";

export default {
  name: "UStepper",
  extends: createBaseStepper(),
  inheritAttrs: false,
  emits: ["update:value"],
  // Per-instance, SSR-safe prefix for the ids that link each step header with
  // its panel (same setup() + useId() pattern as Dialog.vue and ContextMenu.vue).
  setup() {
    return { stepperId: `u-stepper-${useId()}` };
  },
  data() {
    return {
      d_value: this.value,
    };
  },
  provide() {
    return {
      $pcStepper: this,
      $pcStepItem: null,
    };
  },
  watch: {
    value(newValue) {
      this.d_value = newValue;
    },
  },
  methods: {
    stepValueFor(item, value) {
      return item ? item.value : value;
    },
    stepIdFor(section, value) {
      if (value === undefined) return undefined;
      const key = typeof value === "string" ? `s-${encodeURIComponent(value)}` : value;
      return `${this.stepperId}_${section}_${key}`;
    },
    headerIdFor(value) {
      return this.stepIdFor("step", value);
    },
    panelIdFor(value) {
      return this.stepIdFor("steppanel", value);
    },
    updateValue(newValue) {
      if (this.d_value !== newValue) {
        this.d_value = newValue;
        this.$emit("update:value", newValue);
      }
    },
    isStepActive(value) {
      return this.d_value === value;
    },
    isStepDisabled() {
      return this.linear;
    },
  },
};
</script>
