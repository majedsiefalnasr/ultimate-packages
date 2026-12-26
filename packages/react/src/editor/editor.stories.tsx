import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UEditor } from "./editor";

const HOSTILE =
  `<p>hostile</p><img src="x" onerror="window.__pwned=1"><a href="javascript:window.__pwned=1">j</a><script>window.__pwned=1</script>` +
  `<p class='a" onclick="window.__pwned=1'>p</p><a href='https://x.example/" onmouseover="window.__pwned=1'>h</a><pre><code class='language-x" onload="window.__pwned=1'>c</code></pre>`;

const meta: Meta<typeof UEditor> = {
  title: "React/Editor",
  component: UEditor,
};

export default meta;
type Story = StoryObj<typeof UEditor>;

export const Basic: Story = {
  render: () => {
    const [value, setValue] = React.useState<string | null>(
      "<p>Hello <strong>Ultimate</strong>!</p>"
    );
    return (
      <UEditor
        value={value}
        placeholder="Write something..."
        editorStyle={{ minHeight: "12rem" }}
        onTextChange={(e) => setValue(e.htmlValue)}
      />
    );
  },
};

export const ReadOnly: Story = {
  render: () => (
    <UEditor value="<p>Read-only content.</p>" readOnly editorStyle={{ minHeight: "8rem" }} />
  ),
};

export const CustomHeader: Story = {
  render: () => (
    <UEditor
      value="<p>Custom toolbar header.</p>"
      headerTemplate={<span style={{ fontWeight: 600 }}>Custom Header</span>}
      editorStyle={{ minHeight: "8rem" }}
    />
  ),
};

export const NoHeader: Story = {
  render: () => <UEditor value="<p>Editor without the toolbar.</p>" showHeader={false} />,
};

export const Unstyled: Story = {
  render: () => <UEditor value="<p>Unstyled editor surface.</p>" unstyled />,
};

/** Hostile HTML through `setContent`, with the `getHTML()` result shown below (browser tests). */
export const HostileContent: Story = {
  render: () => {
    const output = React.useRef<HTMLPreElement>(null);
    return (
      <div>
        <UEditor
          onLoad={(editor) => {
            editor.commands.setContent(HOSTILE);
            output.current!.textContent = editor.getHTML();
          }}
        />
        <pre ref={output} data-testid="editor-html" />
      </div>
    );
  },
};
