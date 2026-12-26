import type { Meta, StoryObj } from "@storybook/angular";
import type { Editor } from "@tiptap/core";
import { UEditor } from "./editor";

const HOSTILE =
  `<p>hostile</p><img src="x" onerror="window.__pwned=1"><a href="javascript:window.__pwned=1">j</a><script>window.__pwned=1</script>` +
  `<p class='a" onclick="window.__pwned=1'>p</p><a href='https://x.example/" onmouseover="window.__pwned=1'>h</a><pre><code class='language-x" onload="window.__pwned=1'>c</code></pre>`;

const meta: Meta<UEditor> = {
  title: "Ng/Editor",
  component: UEditor,
};

export default meta;
type Story = StoryObj<UEditor>;

export const Basic: Story = {
  render: () => ({
    props: { editorStyle: { minHeight: "12rem" } },
    template: `<u-editor placeholder="Write something..." [editorStyle]="editorStyle" />`,
  }),
};

export const ReadOnly: Story = {
  render: () => ({
    props: { editorStyle: { minHeight: "8rem" } },
    template: `<u-editor [readonly]="true" [editorStyle]="editorStyle" />`,
  }),
};

export const CustomHeader: Story = {
  render: () => ({
    props: { editorStyle: { minHeight: "8rem" } },
    template: `
      <u-editor [editorStyle]="editorStyle">
        <ng-template #header>
          <span style="font-weight: 600;">Custom Header</span>
        </ng-template>
      </u-editor>
    `,
  }),
};

export const NoHeader: Story = {
  render: () => ({
    template: `<u-editor [showHeader]="false" />`,
  }),
};

export const Unstyled: Story = {
  render: () => ({
    template: `<u-editor [unstyled]="true" />`,
  }),
};

/** Hostile HTML through `setContent`, with the `getHTML()` result shown below (browser tests). */
export const HostileContent: Story = {
  render: () => ({
    props: {
      load: (editor: Editor, output: HTMLElement) => {
        editor.commands.setContent(HOSTILE);
        output.textContent = editor.getHTML();
      },
    },
    template: `
      <u-editor (onInit)="load($event.editor, output)" />
      <pre #output data-testid="editor-html"></pre>
    `,
  }),
};
