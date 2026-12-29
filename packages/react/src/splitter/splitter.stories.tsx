import type { Meta, StoryObj } from "@storybook/react-vite";
import { USplitter } from "./splitter";

const meta: Meta<typeof USplitter> = {
  title: "React/Splitter",
  component: USplitter,
};

export default meta;
type Story = StoryObj<typeof USplitter>;

export const Default: Story = {
  args: {
    panels: [{ content: "Left panel" }, { content: "Right panel", minSize: 20 }],
  },
};

/** Three panels: a gutter's two panels keep their own total (#270). */
export const ThreePanels: Story = {
  args: {
    panels: [
      { content: "One", minSize: 10 },
      { content: "Two", minSize: 10 },
      { content: "Three", minSize: 10 },
    ],
    style: { height: 200 },
  },
};

export const Vertical: Story = {
  args: {
    panels: [{ content: "Top panel" }, { content: "Bottom panel", minSize: 20 }],
    layout: "vertical",
    style: { height: 200 },
  },
};
