import { useEffect, useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { UMessages, type UMessagesHandle, type UMessagesMessage } from "./messages";

const SEVERITIES: UMessagesMessage[] = [
  { severity: "success", summary: "Success", detail: "The changes were saved." },
  { severity: "info", summary: "Info", detail: "A new version is available." },
  { severity: "warn", summary: "Warning", detail: "The session expires soon." },
  { severity: "error", summary: "Error", detail: "The request failed." },
  { severity: "secondary", summary: "Secondary", detail: "Nothing needs attention." },
  { severity: "contrast", summary: "Contrast", detail: "High contrast notice." },
];

function Demo({ messages }: { messages: UMessagesMessage[] }) {
  const ref = useRef<UMessagesHandle>(null);
  useEffect(() => {
    ref.current?.replace(messages.map((message) => ({ sticky: true, ...message })));
  }, [messages]);
  return <UMessages ref={ref} />;
}

const meta: Meta<typeof Demo> = {
  title: "React/Messages",
  component: Demo,
};

export default meta;
type Story = StoryObj<typeof Demo>;

export const Severities: Story = { args: { messages: SEVERITIES } };

export const NotClosable: Story = {
  args: { messages: [{ severity: "info", summary: "Pinned", closable: false }] },
};
