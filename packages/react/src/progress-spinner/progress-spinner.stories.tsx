import type { Meta, StoryObj } from "@storybook/react-vite";
import { UProgressSpinner } from "./progress-spinner";

const meta: Meta<typeof UProgressSpinner> = {
  title: "React/ProgressSpinner",
  component: UProgressSpinner,
};

export default meta;
type Story = StoryObj<typeof UProgressSpinner>;

export const Default: Story = {
  args: {
    ariaLabel: "Loading",
  },
};

export const CustomStroke: Story = {
  args: {
    ariaLabel: "Loading",
    strokeWidth: "6",
    animationDuration: "1s",
  },
};

export const Unstyled: Story = {
  args: {
    ariaLabel: "Loading",
    unstyled: true,
    pt: {
      root: { style: { width: "48px", height: "48px", display: "inline-block" } },
      circle: { style: { stroke: "rebeccapurple" } },
    },
  },
};
