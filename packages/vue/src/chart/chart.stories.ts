import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { UChart } from "./index";

const meta: Meta<typeof UChart> = {
  title: "Vue/Chart",
  component: UChart,
};

export default meta;
type Story = StoryObj<typeof UChart>;

const labels = ["January", "February", "March", "April"];
const series = (values: number[]) => ({ labels, datasets: [{ label: "Sales", data: values }] });

export const Line: Story = {
  render: () => ({
    components: { UChart },
    setup: () => ({ data: series([12, 19, 8, 15]), options: { animation: false } }),
    template: `<UChart type="line" :data="data" :options="options" aria-label="Monthly sales line chart" style="width: 30rem" />`,
  }),
};

export const Bar: Story = {
  render: () => ({
    components: { UChart },
    setup: () => ({ data: series([5, 9, 14, 7]), options: { animation: false } }),
    template: `<UChart type="bar" :data="data" :options="options" aria-label="Monthly sales bar chart" style="width: 30rem" />`,
  }),
};

export const Pie: Story = {
  render: () => ({
    components: { UChart },
    setup: () => ({
      data: { labels: ["A", "B", "C"], datasets: [{ data: [30, 50, 20] }] },
      options: { animation: false },
    }),
    template: `<UChart type="pie" :data="data" :options="options" aria-label="Share by category pie chart" style="width: 20rem" />`,
  }),
};
