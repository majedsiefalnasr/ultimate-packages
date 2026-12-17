import type { Meta, StoryObj } from "@storybook/react-vite";
import { UDeferredContent } from "./deferred-content";

const meta: Meta<typeof UDeferredContent> = {
  title: "React/DeferredContent",
  component: UDeferredContent,
};

export default meta;
type Story = StoryObj<typeof UDeferredContent>;

export const Default: Story = {
  render: () => (
    <div>
      <p>Scroll down</p>
      <div style={{ height: "150vh" }} />
      <UDeferredContent>
        <div style={{ padding: "2rem", background: "#eee" }}>I load once scrolled into view</div>
      </UDeferredContent>
      <div style={{ height: "50vh" }} />
    </div>
  ),
};

/** The page opens scrolled past the component, so its root sits above the viewport. */
export const AboveViewport: Story = {
  render: () => (
    <div style={{ height: "300vh" }}>
      <UDeferredContent>
        <div data-testid="deferred-body">Loaded although the root is above the viewport</div>
      </UDeferredContent>
      <div style={{ height: "150vh" }} />
    </div>
  ),
};

/** The component sits below the fold inside a nested scroller. */
export const InNestedScroller: Story = {
  render: () => (
    <div>
      <div
        data-testid="nested-scroller"
        style={{ height: 200, overflow: "auto", border: "1px solid #999" }}
      >
        <div style={{ height: 1000 }} />
        <UDeferredContent>
          <div data-testid="deferred-body">Nested</div>
        </UDeferredContent>
      </div>
      <div style={{ height: "200vh" }} />
    </div>
  ),
};
