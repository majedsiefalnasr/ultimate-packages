import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { UMessage } from "./message";
import { messageStyleModule } from "./message-style";

describe("UMessage", () => {
  it("renders children with default info severity and alert live-region semantics", () => {
    render(<UMessage>Hello</UMessage>);
    expect(screen.getByText("Hello")).toBeInTheDocument();
    const alert = screen.getByRole("alert");
    expect(alert.className).toContain("u-message-info");
    expect(alert).toHaveAttribute("aria-live", "polite");
    expect(alert).toHaveAttribute("aria-atomic", "true");
  });

  it("applies the severity class", () => {
    render(<UMessage severity="error">Oops</UMessage>);
    expect(screen.getByRole("alert").className).toContain("u-message-error");
  });

  it("row 1: supports text prop and content prop replacing standard icon and text", () => {
    const { rerender, container } = render(<UMessage text="From prop">Ignored</UMessage>);
    expect(screen.getByText("From prop")).toBeInTheDocument();
    expect(screen.queryByText("Ignored")).not.toBeInTheDocument();

    rerender(
      <UMessage severity="success" content={<div data-testid="custom-content">Custom</div>}>
        Hidden
      </UMessage>
    );
    expect(screen.getByTestId("custom-content")).toBeInTheDocument();
    expect(container.querySelector(".u-message-icon")).not.toBeInTheDocument();
    expect(container.querySelector(".u-message-text")).not.toBeInTheDocument();
    expect(screen.getByRole("alert").className).toContain("u-message-success");

    rerender(
      <UMessage
        severity="warn"
        content={(props) => <span data-testid="fn-content">{props.severity}</span>}
      />
    );
    expect(screen.getByTestId("fn-content")).toHaveTextContent("warn");

    rerender(<UMessage content={null}>Fallback</UMessage>);
    expect(screen.getByText("Fallback")).toBeInTheDocument();
    expect(container.querySelector(".u-message-icon")).toBeInTheDocument();

    rerender(<UMessage content={false}>Fallback False</UMessage>);
    expect(screen.getByText("Fallback False")).toBeInTheDocument();
    expect(container.querySelector(".u-message-icon")).toBeInTheDocument();
  });

  it("does not render a close button when closable is false", () => {
    const { container } = render(<UMessage>Hi</UMessage>);
    expect(container.querySelector(".u-message-close-button")).not.toBeInTheDocument();
  });

  it("closes and calls onClose when the close button is clicked", () => {
    const onClose = vi.fn();
    render(
      <UMessage closable onClose={onClose}>
        Hi
      </UMessage>
    );
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("auto-closes after the life delay elapses", () => {
    vi.useFakeTimers();
    render(<UMessage life={1000}>Bye</UMessage>);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it("renders a default severity icon when no icon is provided", () => {
    const { container } = render(<UMessage severity="success">Done</UMessage>);
    expect(container.querySelector(".pi-check")).toBeInTheDocument();
  });

  it("renders a custom icon node instead of the default", () => {
    render(<UMessage icon={<span data-testid="custom-icon" />}>Done</UMessage>);
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("row 6: forwards pt and HTML attributes to sections", () => {
    const { container } = render(
      <UMessage
        id="msg-1"
        closable
        pt={{
          root: ({ props }: { props: { severity?: string } }) => ({
            "data-r": "1",
            "data-pt-severity": String(props.severity),
          }),
          contentWrapper: { "data-w": "1" },
          content: { "data-c": "1" },
          icon: { "data-i": "1" },
          text: { "data-t": "1" },
          closeButton: { "data-cb": "1" },
          closeIcon: { "data-ci": "1" },
        }}
        ptOptions={{ mergeProps: true }}
      >
        PT
      </UMessage>
    );
    const root = screen.getByRole("alert");
    expect(root).toHaveAttribute("id", "msg-1");
    expect(root).toHaveAttribute("data-r", "1");
    expect(root).toHaveAttribute("data-pt-severity", "info");
    expect(root).toHaveAttribute("data-pc-name", "message");
    expect(container.querySelector(".u-message-content-wrapper")).toHaveAttribute("data-w", "1");
    expect(container.querySelector(".u-message-content")).toHaveAttribute("data-c", "1");
    expect(container.querySelector(".u-message-icon")).toHaveAttribute("data-i", "1");
    expect(container.querySelector(".u-message-text")).toHaveAttribute("data-t", "1");
    expect(container.querySelector(".u-message-close-button")).toHaveAttribute("data-cb", "1");
    expect(container.querySelector(".u-message-close-icon")).toHaveAttribute("data-ci", "1");
  });

  it("row 8: unstyled drops component classes while keeping pt attributes", () => {
    render(
      <UMessage unstyled pt={{ root: { className: "custom-root" } }}>
        Plain
      </UMessage>
    );
    const root = screen.getByRole("alert");
    expect(root.className).not.toContain("u-message");
    expect(root.className).toContain("custom-root");
  });

  it("row 10: consumes Aura-backed shared uix-styles message CSS", () => {
    expect(messageStyleModule.css).toContain("dt('message.info.background')");
    expect(messageStyleModule.css).toContain("dt('message.text.font.weight')");
    expect(messageStyleModule.css).not.toContain("var(--u-message-info-bg");
  });
});
