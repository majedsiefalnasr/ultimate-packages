import type { Meta, StoryObj } from "@storybook/angular";
import { UTimeline } from "./timeline";

const meta: Meta<UTimeline> = {
  title: "Ng/Timeline",
  component: UTimeline,
};

export default meta;
type Story = StoryObj<UTimeline>;

export const Default: Story = {
  render: () => ({
    props: { events: ["Ordered", "Shipped", "Delivered"] },
    template: `<u-timeline [value]="events">
      <ng-template #content let-event>{{ event }}</ng-template>
    </u-timeline>`,
  }),
};

/** GAP-064 G3-A verification story: horizontal layout. */
export const Horizontal: Story = {
  render: () => ({
    props: { events: ["Ordered", "Shipped", "Delivered"] },
    template: `<u-timeline [value]="events" layout="horizontal">
      <ng-template #content let-event>{{ event }}</ng-template>
    </u-timeline>`,
  }),
};

export const Alignments: Story = {
  render: () => ({
    props: {
      events: [
        { status: "Ordered", date: "10:00" },
        { status: "Shipped", date: "12:00" },
        { status: "Delivered", date: "16:00" },
      ],
    },
    template: `
      <div style="display: grid; gap: 2rem; width: 640px;">
        <u-timeline data-testid="tl-left" [value]="events" align="left">
          <ng-template #opposite let-e>{{ e.date }}</ng-template>
          <ng-template #content let-e>{{ e.status }}</ng-template>
        </u-timeline>
        <u-timeline data-testid="tl-right" [value]="events" align="right">
          <ng-template #opposite let-e>{{ e.date }}</ng-template>
          <ng-template #content let-e>{{ e.status }}</ng-template>
        </u-timeline>
        <u-timeline data-testid="tl-alternate" [value]="events" align="alternate">
          <ng-template #opposite let-e>{{ e.date }}</ng-template>
          <ng-template #content let-e>{{ e.status }}</ng-template>
        </u-timeline>
        <u-timeline data-testid="tl-h-top" [value]="events" layout="horizontal" align="top">
          <ng-template #opposite let-e>{{ e.date }}</ng-template>
          <ng-template #content let-e>{{ e.status }}</ng-template>
        </u-timeline>
        <u-timeline data-testid="tl-h-bottom" [value]="events" layout="horizontal" align="bottom">
          <ng-template #opposite let-e>{{ e.date }}</ng-template>
          <ng-template #content let-e>{{ e.status }}</ng-template>
        </u-timeline>
        <u-timeline data-testid="tl-h-alternate" [value]="events" layout="horizontal" align="alternate">
          <ng-template #opposite let-e>{{ e.date }}</ng-template>
          <ng-template #content let-e>{{ e.status }}</ng-template>
        </u-timeline>
      </div>
    `,
  }),
};
