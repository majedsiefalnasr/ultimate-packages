import type { Meta, StoryObj } from "@storybook/react-vite";
import { UMeterGroup } from "./meter-group";

const meta: Meta<typeof UMeterGroup> = {
  title: "React/MeterGroup",
  component: UMeterGroup,
};

export default meta;
type Story = StoryObj<typeof UMeterGroup>;

export const Default: Story = {
  args: {
    value: [
      { label: "Apps", value: 25, color: "#3b82f6" },
      { label: "Photos", value: 15, color: "#22c55e" },
      { label: "System", value: 10, color: "#f59e0b" },
    ],
  },
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    value: [
      { label: "Apps", value: 25, color: "#3b82f6" },
      { label: "Photos", value: 15, color: "#22c55e" },
    ],
  },
  // The vertical meter fills its container's height, so the story gives it a fixed-height one.
  render: (args) => (
    <div style={{ display: "flex", height: "12rem" }}>
      <UMeterGroup {...args} style={{ display: "flex" }} />
    </div>
  ),
};

export const VerticalNoHeight: Story = {
  args: {
    orientation: "vertical",
    value: [
      { label: "Apps", value: 25, color: "#3b82f6" },
      { label: "Photos", value: 15, color: "#22c55e" },
    ],
  },
};

export const LabelStart: Story = {
  args: {
    labelPosition: "start",
    value: [
      { label: "Apps", value: 25, color: "#3b82f6" },
      { label: "Photos", value: 15, color: "#22c55e" },
    ],
  },
};

export const LabelOrientationVertical: Story = {
  args: {
    labelOrientation: "vertical",
    value: [
      { label: "Apps", value: 25, color: "#3b82f6" },
      { label: "Photos", value: 15, color: "#22c55e" },
    ],
  },
};
