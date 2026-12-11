import type { PropType } from "vue";
import { defineComponent } from "vue";
import { createBaseInput } from "@ultimate/vue-core";
import { checkboxStyleModule } from "./checkbox-style";

// extends: createBaseInput(), matching verified BaseCheckbox.vue's real
// chain: Checkbox extends BaseCheckbox extends BaseInput extends
// BaseEditableHolder extends BaseComponent (spec §7, §19).
//
// `componentName` and `styleModule` go through createBaseInput, so `cx`,
// style registration under the Aura `checkbox` key, `unstyled`, per-instance
// `dt` and `pt` all come from the shared base chain.
export function createBaseCheckbox() {
  return defineComponent({
    extends: createBaseInput({ componentName: "checkbox", styleModule: checkboxStyleModule }),
    props: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Vue infers PropType<unknown> as undefined; these props accept any value (GAP-082)
      value: { type: null as unknown as PropType<any>, default: null },
      binary: { type: Boolean, default: false },
      indeterminate: { type: Boolean, default: false },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Vue infers PropType<unknown> as undefined; these props accept any value (GAP-082)
      trueValue: { type: null as unknown as PropType<any>, default: true },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Vue infers PropType<unknown> as undefined; these props accept any value (GAP-082)
      falseValue: { type: null as unknown as PropType<any>, default: false },
      disabled: { type: Boolean, default: false },
      readonly: { type: Boolean, default: false },
      required: { type: Boolean, default: false },
      tabindex: { type: Number, default: null },
      inputId: { type: String, default: null },
      inputClass: { type: [String, Object], default: null },
      inputStyle: { type: Object, default: null },
      ariaLabelledby: { type: String, default: null },
      ariaLabel: { type: String, default: null },
      invalid: { type: Boolean, default: false },
      name: { type: String, default: null },
    },
  });
}
