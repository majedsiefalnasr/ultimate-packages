import type { Meta, StoryObj } from "@storybook/angular";
import { UEditor } from "./editor";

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
