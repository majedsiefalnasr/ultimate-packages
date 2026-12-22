import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { UButton } from "../button";
import { UInputText } from "../input-text";
import { UFluid } from "./index";

const meta: Meta<typeof UFluid> = {
  title: "Vue/Fluid",
  component: UFluid,
};

export default meta;
type Story = StoryObj<typeof UFluid>;

export const Default: Story = {
  render: () => ({
    components: { UFluid, UButton, UInputText },
    template: `
      <div style="width: 24rem;">
        <UFluid>
          <div style="display: grid; justify-items: start; gap: 0.75rem;">
            <UInputText id="fluid-input" aria-label="Inside fluid wrapper" />
            <UButton id="fluid-button" label="Inside fluid wrapper" />
          </div>
        </UFluid>
        <div style="height: 1rem;"></div>
        <UInputText id="outside-input" aria-label="Outside fluid wrapper" />
      </div>
    `,
  }),
};
