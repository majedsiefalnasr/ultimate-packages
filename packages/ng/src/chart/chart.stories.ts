import type { Meta, StoryObj } from "@storybook/angular";
import { UChart } from "./chart";

const meta: Meta<UChart> = {
  title: "Ng/Chart",
  component: UChart,
};

export default meta;
type Story = StoryObj<UChart>;

const labels = ["January", "February", "March", "April"];
const series = (values: number[]) => ({ labels, datasets: [{ label: "Sales", data: values }] });

export const Line: Story = {
  render: () => ({
    props: { data: series([12, 19, 8, 15]), options: { animation: false } },
    template: `<u-chart type="line" [data]="data" [options]="options" ariaLabel="Monthly sales line chart" width="30rem" />`,
  }),
};

export const Bar: Story = {
  render: () => ({
    props: {
      data: series([5, 9, 14, 7]),
      options: { animation: false },
      selected: "none",
      onSelect(event: { element: { index: number } }) {
        this["selected"] = String(event.element.index);
      },
    },
    template: `<div>
      <u-chart type="bar" [data]="data" [options]="options" ariaLabel="Monthly sales bar chart" width="30rem" (onDataSelect)="onSelect($event)" />
      <p data-testid="selected">{{ selected }}</p>
    </div>`,
  }),
};

export const Pie: Story = {
  render: () => ({
    props: {
      data: { labels: ["A", "B", "C"], datasets: [{ data: [30, 50, 20] }] },
      options: { animation: false },
    },
    template: `<u-chart type="pie" [data]="data" [options]="options" ariaLabel="Share by category pie chart" width="20rem" />`,
  }),
};
