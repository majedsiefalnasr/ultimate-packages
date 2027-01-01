import type { Meta, StoryObj } from "@storybook/angular";
import { componentWrapperDecorator } from "@storybook/angular";
import { UScroller } from "./scroller";

/**
 * Accessibility info source: `packages/component-metadata/src/records/scroller.ts`
 * (the `SCROLLER_METADATA` record — one of the shared 8 `component-metadata`
 * records). State coverage below is sourced from
 * `packages/ng/src/scroller/scroller.spec.ts`'s existing test cases (windowed
 * item rendering, loading state, disabled/unvirtualized mode).
 *
 * `UScroller` measures its own root element's real `offsetHeight` via
 * `ResizeObserver` (see `scroller.ts`'s `ngAfterViewInit`) to compute how
 * many items fit in the viewport — unlike its spec file (which runs in
 * jsdom and must mock `ResizeObserver`/`offsetHeight`), Storybook renders in
 * a real browser, so a real fixed-height wrapper is enough to produce
 * genuine windowed virtualization with no mocking needed.
 */
const meta: Meta<UScroller> = {
  title: "Ng/Scroller",
  component: UScroller,
  decorators: [
    componentWrapperDecorator(
      (story) => `<div style="height: 300px; border: 1px solid #ccc;">${story}</div>`
    ),
  ],
};

export default meta;
type Story = StoryObj<UScroller>;

const items = Array.from({ length: 1000 }, (_, i) => `Item ${i}`);

/** Default state — windowed rendering of 1000 items in a 300px viewport. */
export const Default: Story = {
  args: {
    items,
    itemSize: 30,
  },
};

/** Loading state, per scroller.spec.ts's "renders loader markup ... when showLoader and loading are true" test. */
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
    props: { items },
    template: `
      <div>
        <button type="button" data-test="to-start" (click)="sc.scrollInView(20, 'to-start')">20 to-start</button>
        <button type="button" data-test="to-end" (click)="sc.scrollInView(30, 'to-end')">30 to-end</button>
        <u-scroller #sc [items]="items" [itemSize]="30" scrollHeight="180px"></u-scroller>
      </div>
    `,
  }),
};
