import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";
import { dividerStyleModule } from "./divider-style";

// extends: createBaseComponent(...) directly — Divider is a display-only
// primitive with no editable/input state, matching real extracted
// PrimeVue's own BaseDivider.vue's `extends: BaseComponent`.
export function createBaseDivider() {
  return defineComponent({
    extends: createBaseComponent({ componentName: "divider", styleModule: dividerStyleModule }),
    props: {
      layout: { type: String, default: "horizontal" },
      type: { type: String, default: "solid" },
      align: { type: String, default: null },
    },
  });
}
