import type { Meta, StoryObj } from "@storybook/react-vite";
import { UltimateConfigProvider } from "@ultimate/react-core";
import { URipple } from "./index";

const meta: Meta<typeof URipple> = {
  title: "React/Ripple",
  component: URipple,
  // Ripple is off by default, as in Prime, so the story turns it on.
  render: () => (
    <UltimateConfigProvider value={{ ripple: true }}>
      <button type="button" style={{ padding: "0.75rem 1.5rem" }}>
        Click me
        <URipple />
      </button>
    </UltimateConfigProvider>
  ),
};

export default meta;
type Story = StoryObj<typeof URipple>;

/** Default state — press the button to trigger the ink ripple effect. */
export const Default: Story = {};
