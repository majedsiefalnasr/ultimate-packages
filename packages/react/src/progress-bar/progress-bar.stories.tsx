import type { Meta, StoryObj } from "@storybook/react-vite";
import { UProgressBar } from "./progress-bar";

const meta: Meta<typeof UProgressBar> = {
  title: "React/ProgressBar",
  component: UProgressBar,
};

export default meta;
type Story = StoryObj<typeof UProgressBar>;

export const Determinate: Story = {
  args: { value: 60 },
};

export const Indeterminate: Story = {
  args: { mode: "indeterminate" },
};

export const Zero: Story = {
  args: { value: 0 },
};

export const Color: Story = {
  render: () => (
    <>
      <UProgressBar value={60} color="rgb(200, 0, 0)" />
      <UProgressBar mode="indeterminate" color="rgb(200, 0, 0)" />
    </>
  ),
};

export const CustomLabel: Story = {
  args: { value: 60, displayValueTemplate: (value: number) => `${value} of 100 files` },
};
