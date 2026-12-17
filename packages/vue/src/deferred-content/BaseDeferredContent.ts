import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";

// extends: createBaseComponent(...) directly, like PrimeVue's own
// DeferredContent (`extends: BaseComponent`). Prime ships no stylesheet for
// this component, so the style module is empty.
export function createBaseDeferredContent() {
  return defineComponent({
    extends: createBaseComponent({
      componentName: "deferred-content",
      styleModule: { css: "", classes: {} },
    }),
  });
}
