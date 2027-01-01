import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UCard } from "./card";

const meta: Meta<typeof UCard> = {
  title: "React/Card",
  component: UCard,
};

export default meta;
type Story = StoryObj<typeof UCard>;

export const Default: Story = {
  args: { title: "Simple Card", subTitle: "Card subtitle" },
  render: (args) => (
    <UCard {...args}>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
    </UCard>
  ),
};

export const WithHeaderAndFooter: Story = {
  render: () => (
    <UCard
      title="Advanced Card"
      header={
        <img
          src="https://primefaces.org/cdn/primereact/images/usercard.jpg"
          style={{ width: "100%", display: "block" }}
        />
      }
      footer={
        <div>
          <button type="button">Cancel</button>
          <button type="button">Save</button>
        </div>
      }
    >
      <p>Card content with a header image and footer actions.</p>
    </UCard>
  ),
};

/** #250 verification story: a header image in a card narrower than the image. */
export const HeaderImage: Story = {
  render: () => (
    <UCard
      title="Header image"
      style={{ width: "20rem" }}
      header={
        <img
          alt=""
          src="data:image/svg+xml;utf8,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27600%27 height=%27200%27%3E%3Crect width=%27600%27 height=%27200%27 fill=%27%23999%27/%3E%3C/svg%3E"
        />
      }
    >
      <p>The image fills the header width.</p>
    </UCard>
  ),
};
