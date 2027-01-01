<template>
  <transition
    :css="false"
    v-bind="ptm('transition')"
    @enter="onEnter"
    @leave="onLeave"
    @enter-cancelled="motionHooks.onEnterCancelled"
    @leave-cancelled="motionHooks.onLeaveCancelled"
  >
    <div
      v-show="active"
      v-bind="ptmi('root', ptParams)"
      :id="panelId"
      :class="cx('stepPanelRoot')"
      role="tabpanel"
      :aria-labelledby="headerId"
      :data-u-hidden="!active"
    >
      <div
        v-if="isVertical"
        v-bind="ptm('contentWrapper', ptParams)"
        :class="cx('stepPanelContentWrapper')"
      >
        <UStepperSeparator v-if="isSeparatorVisible" />
        <div v-bind="ptm('content', ptParams)" :class="cx('stepPanelContent')">
          <slot :active="active" :activateCallback="activate"></slot>
        </div>
      </div>
      <slot v-else :active="active" :activateCallback="activate"></slot>
    </div>
  </transition>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `StepPanel` component (see
// `.vendor-extracted/vue/steppanel/StepPanel.vue`). Content pane linked
// to a `UStep` by matching `value`; hidden (via `v-show`) when its
// `value` does not match the injected `$pcStepper.d_value` — this
// family's 5th member, built after `UStepper` -> `UStepList` -> `UStep`
// -> `UStepItem` per the documented container-first order.
//
// Exposes `activateCallback` as a scoped-slot prop (mirrors real
// PrimeVue's own `:activateCallback="(val) => updateValue(val)"` scoped
// slot) — this capability's validation-gating hook point: a "Next" button
// in the slot's own template can withhold calling `activateCallback`
// until its own step's content is valid.
//
// Vertical panels (inside `UStepItem`) expand and collapse with the shared
// `u-collapsible` motion. It runs through JS transition hooks, like
// `menu/Menu.vue`, so it also resolves under jsdom.
import { createBaseComponent, createMotionTransitionHooks } from "@ultimate/vue-core";
import { stepperStyleModule } from "./stepper-style";
import UStepperSeparator from "./StepperSeparator.vue";

const motionHooks = createMotionTransitionHooks(() => ({ name: "u-collapsible" }));

export default {
  name: "UStepPanel",
  extends: createBaseComponent({ componentName: "stepper", styleModule: stepperStyleModule }),
  components: { UStepperSeparator },
  inheritAttrs: false,
  inject: {
    $pcStepper: { from: "$pcStepper" },
    $pcStepItem: { from: "$pcStepItem", default: null },
  },
  props: {
    value: { type: [String, Number], default: undefined },
  },
  data() {
    return { isSeparatorVisible: false };
  },
  computed: {
    activeValue() {
      return this.$pcStepper.stepValueFor(this.$pcStepItem, this.value);
    },
    active() {
      return this.activeValue !== undefined && this.$pcStepper.isStepActive(this.activeValue);
    },
    isVertical() {
      return !!this.$pcStepItem;
    },
    ptParams() {
      return { context: { active: this.active } };
    },
    headerId() {
      return this.$pcStepper.headerIdFor(this.activeValue);
    },
    panelId() {
      return this.$pcStepper.panelIdFor(this.activeValue);
    },
  },
  created() {
    this.motionHooks = motionHooks;
  },
  mounted() {
    this.updateSeparator();
  },
  updated() {
    this.updateSeparator();
  },
  methods: {
    onEnter(el, done) {
      if (!this.isVertical || this.isUnstyled) done();
      else motionHooks.onEnter(el, done);
    },
    onLeave(el, done) {
      if (!this.isVertical || this.isUnstyled) done();
      else motionHooks.onLeave(el, done);
    },
    // Mirrors PrimeVue's `StepPanel.updateSeparator()`: the separator shows
    // in vertical mode for every step except the last one in the stepper.
    updateSeparator() {
      if (!this.$el || !this.$pcStepItem?.$el || !this.isVertical) {
        this.isSeparatorVisible = false;
        return;
      }
      const steps = Array.from(this.$pcStepper.$el.querySelectorAll("[data-u-step]"));
      const ownStep = this.$pcStepItem.$el.querySelector("[data-u-step]");
      this.isSeparatorVisible = steps.indexOf(ownStep) !== steps.length - 1;
    },
    activate(value) {
      this.$pcStepper.updateValue(value);
    },
  },
};
</script>
