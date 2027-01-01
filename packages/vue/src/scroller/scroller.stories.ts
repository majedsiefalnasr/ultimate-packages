import { ref } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { UScroller } from "./index";

/**
 * Accessibility info source: `packages/component-metadata/src/records/scroller.ts`
 * (the `SCROLLER_METADATA` record — one of the shared 8 `component-metadata`
 * records). State coverage below is sourced from
 * `packages/vue/src/scroller/scroller.spec.ts`'s existing test cases
 * (windowed item rendering, loading state with aria-busy, disabled
 * (unvirtualized) mode).
 *
 * `UScroller` measures its own root element's real `offsetHeight` via
 * `ResizeObserver` (see base-scroller.ts / Scroller.vue) to compute how many
 * items fit in the viewport — unlike its spec file (which runs in jsdom and
 * must mock `ResizeObserver`/`offsetHeight`), Storybook renders in a real
 * browser, so a real fixed-height wrapper decorator below is enough to
 * produce genuine windowed virtualization with no mocking needed (same
 * decorator pattern as `packages/react/src/scroller/scroller.stories.tsx`).
 */
const meta: Meta<typeof UScroller> = {
  title: "Vue/Scroller",
  component: UScroller,
  decorators: [
    () => ({
      template: `<div style="height: 300px; border: 1px solid #ccc;"><story /></div>`,
    }),
  ],
};

export default meta;
type Story = StoryObj<typeof UScroller>;

const items = Array.from({ length: 1000 }, (_, i) => `Item ${i}`);

/** Default state — windowed rendering of 1000 items in a 300px viewport. */
export const Default: Story = {
  args: {
    items,
    itemSize: 30,
  },
};

/** Loading state, per scroller.spec.ts's "renders loader markup with .u-scroller-loader when showLoader and loading are true" test. */
export const Loading: Story = {
  args: {
    items,
    itemSize: 30,
    loading: true,
    showLoader: true,
  },
};

/** Disabled (unvirtualized) mode, per scroller.spec.ts's "disabled mode renders all items with zero virtualization" test. */
export const Disabled: Story = {
  args: {
    items: Array.from({ length: 50 }, (_, i) => `Item ${i}`),
    itemSize: 30,
    disabled: true,
  },
};

/** Explicit scrollHeight viewport with real browser virtualization (Row 11). */
export const SizedViewport: Story = {
  args: {
    items,
    itemSize: 30,
    scrollHeight: "300px",
  },
};

/** Horizontal orientation with explicit scrollWidth (Row 2). */
export const Horizontal: Story = {
  args: {
    items: Array.from({ length: 100 }, (_, i) => `Col ${i}`),
    itemSize: 80,
    orientation: "horizontal",
    scrollHeight: "80px",
    scrollWidth: "400px",
  },
};

/** Two-axis (both) orientation with 2D items and tuple itemSize (Row 2). */
export const BothAxes: Story = {
  args: {
    items: Array.from({ length: 50 }, (_, r) => Array.from({ length: 20 }, (_, c) => `R${r}C${c}`)),
    itemSize: [30, 80],
    orientation: "both",
    scrollHeight: "180px",
    scrollWidth: "400px",
  },
};

/** Auto-size viewport shrinking to fit small content (Row 21). */
export const AutoSize: Story = {
  args: {
    items: Array.from({ length: 3 }, (_, i) => `Short ${i}`),
    itemSize: 30,
    scrollHeight: "300px",
    autoSize: true,
  },
};

/** Interactive scrollInView verification for start/end alignment (Row 13). */
export const ScrollInView: Story = {
  render: () => ({
    components: { UScroller },
    setup() {
      const scrollerRef = ref<{
        scrollInView: (index: number, to?: "to-start" | "to-end") => void;
      } | null>(null);
      const scrollStart = () => scrollerRef.value?.scrollInView(20, "to-start");
      const scrollEnd = () => scrollerRef.value?.scrollInView(30, "to-end");
      return { items, scrollerRef, scrollStart, scrollEnd };
    },
    template: `
      <div>
        <button type="button" data-test="to-start" @click="scrollStart">20 to-start</button>
        <button type="button" data-test="to-end" @click="scrollEnd">30 to-end</button>
        <UScroller ref="scrollerRef" :items="items" :item-size="30" scroll-height="180px" />
      </div>
    `,
  }),
};
