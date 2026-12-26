import type { Meta, StoryObj } from "@storybook/angular";
import { UProgressBar } from "./progress-bar";

const meta: Meta<UProgressBar> = {
  title: "Ng/ProgressBar",
  component: UProgressBar,
};

export default meta;
type Story = StoryObj<UProgressBar>;

export const Determinate: Story = {
  args: { value: 60 },
  render: (args) => ({
    props: args,
    template: `<u-progress-bar [value]="value"></u-progress-bar>`,
  }),
};

export const Indeterminate: Story = {
  args: { mode: "indeterminate" },
  render: (args) => ({
    props: args,
    template: `<u-progress-bar [mode]="mode"></u-progress-bar>`,
  }),
};

export const Zero: Story = {
  render: () => ({ template: `<u-progress-bar [value]="0"></u-progress-bar>` }),
};

export const Color: Story = {
  render: () => ({
    template: `<u-progress-bar [value]="60" color="rgb(200, 0, 0)"></u-progress-bar>
      <u-progress-bar mode="indeterminate" color="rgb(200, 0, 0)"></u-progress-bar>`,
  }),
};

export const CustomLabel: Story = {
  render: () => ({
    template: `<u-progress-bar [value]="60">
      <ng-template #content let-value>{{ value }} of 100 files</ng-template>
    </u-progress-bar>`,
  }),
};
