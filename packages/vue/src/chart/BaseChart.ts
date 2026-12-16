import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";
import { chartStyleModule } from "./chart-style";
// Props follow PrimeVue's BaseChart (type, data, options, plugins, width,
// height, canvasProps) plus `ariaLabel`/`ariaLabelledBy` (Spec A1-a).
export function createBaseChart() {
  return defineComponent({
    extends: createBaseComponent({ componentName: "chart", styleModule: chartStyleModule }),
    props: {
      type: String,
      data: { type: null, default: undefined },
      options: { type: null, default: undefined },
      plugins: { type: null, default: undefined },
      width: { type: Number, default: 300 },
      height: { type: Number, default: 150 },
      canvasProps: { type: null, default: null },
      ariaLabel: { type: String, default: undefined },
      ariaLabelledBy: { type: String, default: undefined },
    },
  });
}
