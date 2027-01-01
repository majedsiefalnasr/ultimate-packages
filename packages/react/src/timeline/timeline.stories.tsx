import type { Meta, StoryObj } from "@storybook/react-vite";
import { UTimeline } from "./timeline";

const meta: Meta<typeof UTimeline> = {
  title: "React/Timeline",
  component: UTimeline,
};

export default meta;
type Story = StoryObj<typeof UTimeline>;

export const Default: Story = {
  args: { value: ["Ordered", "Shipped", "Delivered"], content: (e: unknown) => String(e) },
};

const timelineEvents = [
  { status: "Ordered", date: "10:00" },
  { status: "Shipped", date: "12:00" },
  { status: "Delivered", date: "16:00" },
];

export const Alignments: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "2rem", width: "640px" }}>
      <UTimeline
        data-testid="tl-left"
        value={timelineEvents}
        align="left"
        opposite={(e) => e.date}
        content={(e) => e.status}
      />
      <UTimeline
        data-testid="tl-right"
        value={timelineEvents}
        align="right"
        opposite={(e) => e.date}
        content={(e) => e.status}
      />
      <UTimeline
        data-testid="tl-alternate"
        value={timelineEvents}
        align="alternate"
        opposite={(e) => e.date}
        content={(e) => e.status}
      />
      <UTimeline
        data-testid="tl-h-top"
        value={timelineEvents}
        layout="horizontal"
        align="top"
        opposite={(e) => e.date}
        content={(e) => e.status}
      />
      <UTimeline
        data-testid="tl-h-bottom"
        value={timelineEvents}
        layout="horizontal"
        align="bottom"
        opposite={(e) => e.date}
        content={(e) => e.status}
      />
      <UTimeline
        data-testid="tl-h-alternate"
        value={timelineEvents}
        layout="horizontal"
        align="alternate"
        opposite={(e) => e.date}
        content={(e) => e.status}
      />
    </div>
  ),
};
