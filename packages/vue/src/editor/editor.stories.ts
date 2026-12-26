import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { ref } from "vue";
import { UEditor } from "./index";

const meta: Meta<typeof UEditor> = {
  title: "Vue/Editor",
  component: UEditor,
  argTypes: {
    readonly: { control: "boolean" },
    showHeader: { control: "boolean" },
    unstyled: { control: "boolean" },
    placeholder: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof UEditor>;

export const Default: Story = {
  render: (args) => ({
    components: { UEditor },
    setup() {
      const value = ref("<p>Hello <strong>Ultimate</strong> Editor!</p>");
      return { args, value };
    },
    template: `
      <div>
        <UEditor v-bind="args" v-model="value" />
        <pre data-testid="editor-html" style="margin-top: 1rem; font-size: 0.75rem">{{ value }}</pre>
      </div>
    `,
  }),
  args: {
    placeholder: "Write something...",
    readonly: false,
    showHeader: true,
    unstyled: false,
  },
};

export const Readonly: Story = {
  args: {
    modelValue: "<p>This content is read-only.</p>",
    readonly: true,
  },
};

export const NoHeader: Story = {
  args: {
    modelValue: "<p>Editor without the toolbar.</p>",
    showHeader: false,
  },
};

export const Unstyled: Story = {
  args: {
    modelValue: "<p>Unstyled editor surface.</p>",
    unstyled: true,
  },
};

export const CustomHeader: Story = {
  render: () => ({
    components: { UEditor },
    template: `
      <UEditor model-value="<p>Editor with a custom toolbar.</p>">
        <template #toolbar>
          <button type="button">Custom action</button>
        </template>
      </UEditor>
    `,
  }),
};
