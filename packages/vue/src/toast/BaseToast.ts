import type { PropType } from "vue";
import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";
import { toastStyleModule } from "./toast-style";

// extends: createBaseComponent(...) directly — Toast is a service-driven,
// transient-notification-stack overlay, matching PrimeVue's `BaseToast.vue`.
export function createBaseToast() {
  return defineComponent({
    extends: createBaseComponent({ componentName: "toast", styleModule: toastStyleModule }),
    props: {
      /** Matches only messages published via `UToastService` carrying the same `group` (undefined matches undefined). */
      group: { type: String as PropType<string | null>, default: null },
      position: { type: String, default: "top-right" },
      life: { type: Number, default: 3000 },
      /** Target element or selector for portal rendering. Defaults to `"self"` (in-place fixed positioning). */
      appendTo: { type: [String, Object] as PropType<string | HTMLElement>, default: "self" },
      /** Base zIndex value to use in layering. */
      baseZIndex: { type: Number, default: 0 },
      /** Whether to automatically manage layering via `ZIndex`. */
      autoZIndex: { type: Boolean, default: true },
      /** Responsive breakpoint styles keyed by CSS max-width media query. */
      breakpoints: {
        type: Object as PropType<Record<string, Record<string, string>> | null>,
        default: null,
      },
    },
  });
}
