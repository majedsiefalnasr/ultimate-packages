import { ref } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { UCheckbox } from "../checkbox";
import { UCheckboxGroup } from "./index";

const meta: Meta<typeof UCheckboxGroup> = {
  title: "Vue/CheckboxGroup",
  component: UCheckboxGroup,
};

export default meta;
type Story = StoryObj<typeof UCheckboxGroup>;

/** One array value shared by the checkboxes inside the group. */
export const Default: Story = {
  args: {},
  render: (args) => ({
    components: { UCheckbox, UCheckboxGroup },
    setup() {
      const selected = ref(["cheese"]);
      return { args, selected };
    },
    template: `
      <UCheckboxGroup v-bind="args" v-model="selected" style="align-items: center; gap: 0.5rem">
        <UCheckbox input-id="cheese" value="cheese" />
        <label for="cheese">Cheese</label>
        <UCheckbox input-id="mushroom" value="mushroom" />
        <label for="mushroom">Mushroom</label>
      </UCheckboxGroup>`,
  }),
};

/** The group's invalid state, shown by every checkbox. */
export const Invalid: Story = {
  args: { invalid: true },
  render: Default.render,
};
