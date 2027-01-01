import type { Meta, StoryObj } from "@storybook/react-vite";
import { UScrollPanel } from "./scroll-panel";

const meta: Meta<typeof UScrollPanel> = {
  title: "React/ScrollPanel",
  component: UScrollPanel,
};

export default meta;
type Story = StoryObj<typeof UScrollPanel>;

export const Default: Story = {
  render: () => (
    <UScrollPanel>
      <div
        style={{
          width: 400,
          height: 400,
          background: "linear-gradient(45deg, #eee, #ccc)",
        }}
      >
        Scrollable content
      </div>
    </UScrollPanel>
  ),
};

export const MaxHeight: Story = {
  render: () => (
    <UScrollPanel style={{ width: 200, maxHeight: 150, border: "1px solid #ccc" }}>
      <div style={{ width: 400, height: 400, background: "linear-gradient(45deg, #eee, #ccc)" }}>
        Scrollable content
      </div>
    </UScrollPanel>
  ),
};

export const PassThrough: Story = {
  render: () => (
    <UScrollPanel
      style={{ width: 200, height: 200 }}
      pt={{ root: { style: { borderTop: "3px solid red" } } }}
    >
      <div style={{ width: 400, height: 400 }}>Scrollable content</div>
    </UScrollPanel>
  ),
};
