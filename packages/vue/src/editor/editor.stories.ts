import type { Meta, StoryObj } from "@storybook/vue3-vite";
import type { Editor } from "@tiptap/core";
import { ref } from "vue";
import { UEditor } from "./index";

const HOSTILE =
  `<p>hostile</p><img src="x" onerror="window.__pwned=1"><a href="javascript:window.__pwned=1">j</a><script>window.__pwned=1</script>` +
  `<p class='a" onclick="window.__pwned=1'>p</p><a href='https://x.example/" onmouseover="window.__pwned=1'>h</a><pre><code class='language-x" onload="window.__pwned=1'>c</code></pre>`;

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

export const Basic: Story = {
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

export const ReadOnly: Story = {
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

/** Hostile HTML through `setContent`, with the `getHTML()` result shown below (browser tests). */
export const HostileContent: Story = {
  render: () => ({
    components: { UEditor },
    setup() {
      const output = ref<HTMLElement | null>(null);
      const onLoad = ({ instance }: { instance: Editor }) => {
        instance.commands.setContent(HOSTILE);
        output.value!.textContent = instance.getHTML();
      };
      return { onLoad, output };
    },
    template: `<div><UEditor @load="onLoad" /><pre ref="output" data-testid="editor-html"></pre></div>`,
  }),
};
