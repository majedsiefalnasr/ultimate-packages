<template>
  <span
    v-bind="ptmo($pcStepper.pt, 'separator')"
    :class="cx('stepperSeparator')"
    aria-hidden="true"
  ></span>
</template>

<script>
// Horizontal headers and vertical panels share the stepper's separator section.
import { createBaseComponent } from "@ultimate/vue-core";
import { stepperStyleModule } from "./stepper-style";

export default {
  name: "UStepperSeparator",
  inject: ["$pcStepper"],
  extends: createBaseComponent({ componentName: "stepper", styleModule: stepperStyleModule }),
  inheritAttrs: false,
};
</script>
