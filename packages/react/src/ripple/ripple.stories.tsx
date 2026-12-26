import type { Meta, StoryObj } from "@storybook/react-vite";
import { URipple } from "./index";

const meta: Meta<typeof URipple> = {
  title: "React/Ripple",
  component: URipple,
  render: () => (
    <button type="button" className="u-ripple" style={{ padding: "0.75rem 1.5rem" }}>
      Click me
      <URipple />
    </button>
  ),
};

export default meta;
type Story = StoryObj<typeof URipple>;

/** Default state — press the button to trigger the ink ripple effect. */
export const Default: Story = {};
