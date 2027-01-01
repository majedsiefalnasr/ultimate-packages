import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UChart } from "./chart";

const meta: Meta<typeof UChart> = {
  title: "React/Chart",
  component: UChart,
};

export default meta;
type Story = StoryObj<typeof UChart>;

const labels = ["January", "February", "March", "April"];
const series = (values: number[]) => ({ labels, datasets: [{ label: "Sales", data: values }] });
const lineData = series([12, 19, 8, 15]);
const barData = series([5, 9, 14, 7]);
const pieData = { labels: ["A", "B", "C"], datasets: [{ data: [30, 50, 20] }] };
const options = { animation: false };

export const Line: Story = {
  render: () => (
    <UChart
      type="line"
      data={lineData}
      options={options}
      ariaLabel="Monthly sales line chart"
      style={{ width: "30rem" }}
    />
  ),
};

/** PrimeReact has no select event; a click is read through the ref's `getChart()`. */
const BarWithClick = () => {
  const ref = React.useRef<React.ElementRef<typeof UChart>>(null);
  const [selected, setSelected] = React.useState("none");
  const onClick = (event: React.MouseEvent) => {
    const chart = ref.current?.getChart() as
      | {
          getElementsAtEventForMode(
            e: unknown,
            mode: string,
            opts: { intersect: boolean },
            replace: boolean
          ): { index: number }[];
        }
      | null
      | undefined;
    const hit = chart?.getElementsAtEventForMode(
      event.nativeEvent,
      "nearest",
      { intersect: true },
      false
    );
    if (hit && hit[0]) setSelected(String(hit[0].index));
  };
  return (
    <div>
      <UChart
        ref={ref}
        type="bar"
        data={barData}
        options={options}
        ariaLabel="Monthly sales bar chart"
        style={{ width: "30rem" }}
        onClick={onClick}
      />
      <p data-testid="selected">{selected}</p>
    </div>
  );
};

export const Bar: Story = { render: () => <BarWithClick /> };

export const Pie: Story = {
  render: () => (
    <UChart
      type="pie"
      data={pieData}
      options={options}
      ariaLabel="Share by category pie chart"
      style={{ width: "20rem" }}
    />
  ),
};
