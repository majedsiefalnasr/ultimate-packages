import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { UDivider } from "./index";

const meta: Meta<typeof UDivider> = {
  title: "Vue/Divider",
  component: UDivider,
};

export default meta;
type Story = StoryObj<typeof UDivider>;

export const Horizontal: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div>
        <p>Content above</p>
        <UDivider />
        <p>Content below</p>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div style="display: flex; height: 4rem;">
        <span>Left</span>
        <UDivider layout="vertical" />
        <span>Right</span>
      </div>
    `,
  }),
};

/** GAP-064 G3-B verification story (Spec §8 C5): horizontal divider with content. */
export const WithContent: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div>
        <p>Content above</p>
        <UDivider><b>Label</b></UDivider>
        <p>Content below</p>
      </div>
    `,
  }),
};

/** GAP-064 G3-B verification story (Spec §8 C5): vertical divider with content. */
export const WithContentVertical: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div style="display: flex; height: 4rem;">
        <span>Left</span>
        <UDivider layout="vertical"><b>OR</b></UDivider>
        <span>Right</span>
      </div>
    `,
  }),
};

/** Solid, dashed and dotted rules with a label. */
export const Types: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div>
        <UDivider type="solid"><b>solid</b></UDivider>
        <UDivider type="dashed"><b>dashed</b></UDivider>
        <UDivider type="dotted"><b>dotted</b></UDivider>
      </div>
    `,
  }),
};

/** Label at the start, center and end of a horizontal rule. */
export const AlignHorizontal: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div>
        <UDivider align="left"><b>left</b></UDivider>
        <UDivider align="center"><b>center</b></UDivider>
        <UDivider align="right"><b>right</b></UDivider>
      </div>
    `,
  }),
};

/** Label at the top, center and bottom of a vertical rule. */
export const AlignVertical: Story = {
  render: () => ({
    components: { UDivider },
    template: `
      <div style="display: flex; height: 8rem;">
        <UDivider layout="vertical" align="top"><b>top</b></UDivider>
        <UDivider layout="vertical" align="center"><b>center</b></UDivider>
        <UDivider layout="vertical" align="bottom"><b>bottom</b></UDivider>
      </div>
    `,
  }),
};
