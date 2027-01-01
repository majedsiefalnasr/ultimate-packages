import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { UTimeline } from "./index";

const meta: Meta<typeof UTimeline> = {
  title: "Vue/Timeline",
  component: UTimeline,
};

export default meta;
type Story = StoryObj<typeof UTimeline>;

export const Default: Story = {
  render: () => ({
    components: { UTimeline },
    setup: () => ({ events: ["Ordered", "Shipped", "Delivered"] }),
    template: `<UTimeline :value="events">
      <template #content="{ item }">{{ item }}</template>
    </UTimeline>`,
  }),
};

/** GAP-064 G3-A verification story: horizontal layout. */
export const Horizontal: Story = {
  render: () => ({
    components: { UTimeline },
    setup: () => ({ events: ["Ordered", "Shipped", "Delivered"] }),
    template: `<UTimeline :value="events" layout="horizontal">
      <template #content="{ item }">{{ item }}</template>
    </UTimeline>`,
  }),
};

export const Alignments: Story = {
  render: () => ({
    components: { UTimeline },
    setup: () => ({
      events: [
        { status: "Ordered", date: "10:00" },
        { status: "Shipped", date: "12:00" },
        { status: "Delivered", date: "16:00" },
      ],
    }),
    template: `
      <div style="display: grid; gap: 2rem; width: 640px;">
        <UTimeline data-testid="tl-left" :value="events" align="left">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </UTimeline>
        <UTimeline data-testid="tl-right" :value="events" align="right">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </UTimeline>
        <UTimeline data-testid="tl-alternate" :value="events" align="alternate">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </UTimeline>
        <UTimeline data-testid="tl-h-top" :value="events" layout="horizontal" align="top">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </UTimeline>
        <UTimeline data-testid="tl-h-bottom" :value="events" layout="horizontal" align="bottom">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </UTimeline>
        <UTimeline data-testid="tl-h-alternate" :value="events" layout="horizontal" align="alternate">
          <template #opposite="{ item }">{{ item.date }}</template>
          <template #content="{ item }">{{ item.status }}</template>
        </UTimeline>
      </div>
    `,
  }),
};
