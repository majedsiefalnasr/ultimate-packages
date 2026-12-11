import { defineComponent } from "vue";
import { createBaseEditableHolder } from "@ultimate/vue-core";
import { checkboxGroupStyleModule } from "./checkbox-group-style";

// extends: createBaseEditableHolder(), matching PrimeVue 4.5.5's
// BaseCheckboxGroup.vue chain. `$pcCheckboxGroup` is the context every child
// UCheckbox injects.
export function createBaseCheckboxGroup() {
  return defineComponent({
    extends: createBaseEditableHolder({
      componentName: "checkboxgroup",
      styleModule: checkboxGroupStyleModule,
    }),
    props: {
      name: { type: String, default: undefined },
      invalid: { type: Boolean, default: false },
    },
    provide() {
      return { $pcCheckboxGroup: this };
    },
  });
}
