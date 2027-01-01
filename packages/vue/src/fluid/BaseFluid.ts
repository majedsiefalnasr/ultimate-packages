import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";
import { fluidStyleModule } from "./fluid-style";

export function createBaseFluid() {
  return defineComponent({
    extends: createBaseComponent({ componentName: "fluid", styleModule: fluidStyleModule }),
    provide() {
      return { pcFluid: this };
    },
  });
}
