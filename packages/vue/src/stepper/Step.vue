<template>
  <div
    v-bind="ptmi('root', ptParams)"
    :class="cx('stepRoot', { active, disabled: isStepDisabled })"
    role="presentation"
    data-u-step
    :aria-current="active ? 'step' : undefined"
    :data-u-active="active"
    :data-u-disabled="isStepDisabled"
  >
    <button
      v-bind="ptm('header', ptParams)"
      :id="headerId"
      type="button"
      :class="cx('stepHeader')"
      role="tab"
      :aria-controls="panelId"
      :disabled="isStepDisabled"
      :tabindex="isStepDisabled ? -1 : undefined"
      @click="onStepClick"
    >
      <span v-bind="ptm('number', ptParams)" :class="cx('stepNumber')">{{ activeValue }}</span>
      <span v-bind="ptm('title', ptParams)" :class="cx('stepTitle')"><slot></slot></span>
    </button>
    <UStepperSeparator v-if="isSeparatorVisible" />
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Step` component (see
// `.vendor-extracted/vue/step/Step.vue`). A single step header (number +
// title) — this family's 3rd member, built after `UStepper` ->
// `UStepList` per the documented container-first order. Clicking it
// (when not disabled) activates the matching `UStepPanel`. `linear` mode
// disables every non-active step, matching real PrimeVue's own
// `isStepDisabled` computed.
import { createBaseComponent } from "@ultimate/vue-core";
import { stepperStyleModule } from "./stepper-style";
import UStepperSeparator from "./StepperSeparator.vue";

export default {
  name: "UStep",
  extends: createBaseComponent({ componentName: "stepper", styleModule: stepperStyleModule }),
  inheritAttrs: false,
  components: { UStepperSeparator },
  inject: {
    $pcStepper: { from: "$pcStepper" },
    $pcStepList: { from: "$pcStepList", default: null },
    $pcStepItem: { from: "$pcStepItem", default: null },
  },
  props: {
    value: { type: [String, Number], default: undefined },
    disabled: { type: Boolean, default: false },
  },
  data() {
    return { isSeparatorVisible: false };
  },
  mounted() {
    this.$pcStepList?.registerStep(this);
    this.updateSeparator();
  },
  updated() {
    this.updateSeparator();
  },
  beforeUnmount() {
    this.$pcStepList?.unregisterStep(this);
  },
  computed: {
    activeValue() {
      return this.$pcStepper.stepValueFor(this.$pcStepItem, this.value);
    },
    active() {
      return this.activeValue !== undefined && this.$pcStepper.isStepActive(this.activeValue);
    },
    isStepDisabled() {
      return (
        this.activeValue === undefined ||
        (!this.active && (this.$pcStepper.isStepDisabled() || this.disabled))
      );
    },
    /** Vertical when inside a UStepItem; horizontal when used standalone. */
    isVertical() {
      return !!this.$pcStepItem;
    },
    headerId() {
      return this.$pcStepper.headerIdFor(this.activeValue);
    },
    panelId() {
      return this.$pcStepper.panelIdFor(this.activeValue);
    },
    ptParams() {
      return { context: { active: this.active, disabled: this.isStepDisabled } };
    },
  },
  methods: {
    onStepClick() {
      this.$pcStepper.updateValue(this.activeValue);
    },
    // Mirrors PrimeVue 4.5.5 Step.vue:43-49: inside a step list, every step
    // except the last shows a separator after its header. Horizontal only;
    // vertical mode delegates the separator to UStepPanel.
    updateSeparator() {
      if (!this.$el || !this.$pcStepList?.$el || this.isVertical) {
        this.isSeparatorVisible = false;
        return;
      }
      const steps = Array.from(this.$pcStepList.$el.querySelectorAll("[data-u-step]"));
      this.isSeparatorVisible = steps.indexOf(this.$el) !== steps.length - 1;
    },
  },
};
</script>
