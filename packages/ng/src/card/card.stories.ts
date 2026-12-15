import type { Meta, StoryObj } from "@storybook/angular";
import { UBlockUI } from "@ultimate/ng/block-ui";
import { UCard } from "./card";

const meta: Meta<UCard> = {
  title: "Ng/Card",
  component: UCard,
};

export default meta;
type Story = StoryObj<UCard>;

export const Default: Story = {
  args: { header: "Simple Card", subheader: "Card subtitle" },
  render: (args) => ({
    props: args,
    template: `
      <u-card [header]="header" [subheader]="subheader" style="width: 20rem;">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </u-card>
    `,
  }),
};

export const WithHeaderAndFooter: Story = {
  args: { header: "Advanced Card" },
  render: (args) => ({
    props: args,
    template: `
      <u-card [header]="header" style="width: 20rem;">
        <div card-header><img src="https://primefaces.org/cdn/primeng/images/usercard.jpg" style="width: 100%; display: block;" /></div>
        <p>Card content with a header image and footer actions.</p>
        <div card-footer>
          <button type="button">Cancel</button>
          <button type="button">Save</button>
        </div>
      </u-card>
    `,
  }),
};

/** #250 verification story: a card that is the target of a block-ui. */
export const BlockedTarget: Story = {
  render: () => ({
    template: `
      <u-card #card header="Blocked card" style="display: block; width: 20rem;">
        <p>Content under the mask.</p>
      </u-card>
      <u-block-ui [target]="card" [blocked]="true"></u-block-ui>
    `,
    moduleMetadata: { imports: [UBlockUI] },
  }),
};

/** #250 verification story: no header or footer content, so both wrappers are empty. */
export const EmptyRegions: Story = {
  render: () => ({
    template: `
      <u-card header="Empty regions" style="display: block; width: 20rem;">
        <p>Body only.</p>
      </u-card>
    `,
  }),
};
