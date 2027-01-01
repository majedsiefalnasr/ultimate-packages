import type { PropType } from "vue";
import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";
import type { ScrollerOrientation } from "@ultimate/uix-data";
import { scrollerStyleModule } from "./scroller-style";

export function createBaseScroller() {
  return defineComponent({
    extends: createBaseComponent({ componentName: "scroller", styleModule: scrollerStyleModule }),
    props: {
      items: { type: Array as PropType<readonly unknown[]>, default: () => [] },
      itemSize: {
        type: [Number, Array] as PropType<number | readonly number[]>,
        default: 0,
      },
      scrollHeight: { type: String, default: undefined },
      scrollWidth: { type: String, default: undefined },
      orientation: {
        type: String as PropType<ScrollerOrientation>,
        default: "vertical",
      },
      columns: { type: Array as PropType<readonly unknown[] | null>, default: null },
      numToleratedItems: { type: Number as PropType<number | null>, default: null },
      delay: { type: Number, default: 0 },
      resizeDelay: { type: Number, default: 10 },
      step: { type: Number, default: 0 },
      loaderDisabled: { type: Boolean, default: false },
      showLoader: { type: Boolean, default: false },
      showSpacer: { type: Boolean, default: true },
      appendOnly: { type: Boolean, default: false },
      inline: { type: Boolean, default: false },
      autoSize: { type: Boolean, default: false },
      tabindex: { type: Number, default: 0 },
      trackBy: {
        type: Function as PropType<((index: number, item: unknown) => unknown) | undefined>,
        default: undefined,
      },
    },
  });
}
