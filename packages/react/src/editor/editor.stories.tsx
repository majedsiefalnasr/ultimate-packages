import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UEditor } from "./editor";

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
