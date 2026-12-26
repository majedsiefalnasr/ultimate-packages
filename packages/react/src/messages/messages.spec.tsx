import * as React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import {
  UMessages,
  type UMessagesEntry,
  type UMessagesHandle,
  type UMessagesMessage,
  type UMessagesPassThroughMethodOptions,
} from "./messages";

afterEach(() => {
  vi.useRealTimers();
});

function renderMessages(props: React.ComponentProps<typeof UMessages> = {}) {
  const ref = React.createRef<UMessagesHandle>();
  const result = render(<UMessages ref={ref} {...props} />);
  return { ref, ...result };
}

describe("UMessages", () => {
  it("renders an in-flow container and exposes getElement() (rows 1, 2)", () => {
    const { ref } = renderMessages({ id: "msgs", className: "custom-msgs" });
    const el = ref.current?.getElement();
    expect(el).toBeInstanceOf(HTMLDivElement);
    expect(el?.id).toBe("msgs");
    expect(el?.className).toContain("u-messages");
    expect(el?.className).toContain("custom-msgs");
  });

  it("shows single and multiple messages in flow, replaces, removes, and clears (rows 1, 2)", () => {
    const onRemove = vi.fn();
    const { ref } = renderMessages({
      onRemove,
      transitionOptions: { disabled: true },
    });

    act(() => {
      ref.current?.show({ severity: "info", summary: "First", detail: "One", sticky: true });
    });
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(screen.getByText("First")).toBeInTheDocument();

    const second: UMessagesMessage = {
      id: "m2",
      severity: "success",
      summary: "Second",
      detail: "Two",
      sticky: true,
    };
    const third: UMessagesMessage = {
      id: "m3",
      severity: "warn",
      summary: "Third",
      detail: "Three",
      sticky: true,
    };
    act(() => {
      ref.current?.show([second, third]);
    });
    expect(screen.getAllByRole("alert")).toHaveLength(3);

    act(() => {
      ref.current?.remove(second);
    });
    expect(onRemove).toHaveBeenCalledWith(second);
    expect(screen.queryByText("Second")).not.toBeInTheDocument();
    expect(screen.getAllByRole("alert")).toHaveLength(2);

    act(() => {
      ref.current?.replace([{ severity: "error", summary: "Replaced", sticky: true }]);
    });
    expect(screen.getAllByRole("alert")).toHaveLength(1);
    expect(screen.getByText("Replaced")).toBeInTheDocument();

    act(() => {
      ref.current?.clear();
    });
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });

  it("removes a message by deep equality when no id is provided (row 2)", () => {
    const onRemove = vi.fn();
    const { ref } = renderMessages({
      onRemove,
      transitionOptions: { disabled: true },
    });

    act(() => {
      ref.current?.show({ severity: "info", summary: "Dup", detail: "Match me", sticky: true });
    });
    act(() => {
      ref.current?.remove({ severity: "info", summary: "Dup", detail: "Match me", sticky: true });
    });
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });

  it("supports all six severities, summary/detail, custom content, and icons (rows 3, 4)", () => {
    const { ref, container } = renderMessages({ transitionOptions: { disabled: true } });

    act(() => {
      ref.current?.show([
        { severity: "success", summary: "S", detail: "sd", sticky: true },
        { severity: "info", summary: "I", detail: "id", sticky: true },
        { severity: "warn", summary: "W", detail: "wd", sticky: true },
        { severity: "error", summary: "E", detail: "ed", sticky: true },
        { severity: "secondary", summary: "Sec", detail: "secd", sticky: true },
        { severity: "contrast", summary: "Con", detail: "cond", sticky: true },
        {
          severity: "info",
          content: <span data-testid="custom-content">Custom body</span>,
          sticky: true,
        },
        {
          severity: "success",
          icon: <span data-testid="custom-icon">*</span>,
          closeIcon: <span data-testid="custom-close">x</span>,
          summary: "Icons",
          sticky: true,
        },
      ]);
    });

    const alerts = screen.getAllByRole("alert");
    expect(alerts).toHaveLength(8);
    expect(alerts[0].className).toContain("u-message-success");
    expect(alerts[1].className).toContain("u-message-info");
    expect(alerts[2].className).toContain("u-message-warn");
    expect(alerts[3].className).toContain("u-message-error");
    expect(alerts[4].className).toContain("u-message-secondary");
    expect(alerts[5].className).toContain("u-message-contrast");
    expect(container.querySelectorAll("svg.u-message-icon")).toHaveLength(4);
    expect(screen.getByTestId("custom-content")).toBeInTheDocument();
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
    expect(screen.getByTestId("custom-close")).toBeInTheDocument();
  });

  it("shows close button by default, hides when closable is false, and fires onRemove (row 5)", () => {
    const onRemove = vi.fn();
    const { ref } = renderMessages({
      onRemove,
      transitionOptions: { disabled: true },
    });

    const closableMsg: UMessagesMessage = { summary: "Closable", sticky: true };
    const nonClosableMsg: UMessagesMessage = {
      summary: "Locked",
      closable: false,
      sticky: true,
    };

    act(() => {
      ref.current?.show([closableMsg, nonClosableMsg]);
    });

    const buttons = screen.getAllByRole("button", { name: "Close" });
    expect(buttons).toHaveLength(1);

    fireEvent.click(buttons[0]);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith(closableMsg);
    expect(screen.queryByText("Closable")).not.toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
  });

  it("auto-dismisses after default 3000ms or custom life while keeping sticky entries (row 6)", () => {
    vi.useFakeTimers();
    const onRemove = vi.fn();
    const { ref } = renderMessages({
      onRemove,
      transitionOptions: { disabled: true },
    });

    act(() => {
      ref.current?.show([
        { summary: "Short", life: 500 },
        { summary: "Default" },
        { summary: "Sticky", sticky: true, life: 500 },
      ]);
    });

    expect(screen.getAllByRole("alert")).toHaveLength(3);

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.queryByText("Short")).not.toBeInTheDocument();
    expect(screen.getByText("Default")).toBeInTheDocument();
    expect(screen.getByText("Sticky")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(2500);
    });
    expect(screen.queryByText("Default")).not.toBeInTheDocument();
    expect(screen.getByText("Sticky")).toBeInTheDocument();
    expect(onRemove).toHaveBeenCalledTimes(2);
  });

  it("sets alert, aria-live=assertive, aria-atomic=true, and labelled close button (row 7)", () => {
    const { ref } = renderMessages({ transitionOptions: { disabled: true } });

    act(() => {
      ref.current?.show({ summary: "Alert", closeAriaLabel: "Dismiss notice", sticky: true });
    });

    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("aria-live", "assertive");
    expect(alert).toHaveAttribute("aria-atomic", "true");
    expect(screen.getByRole("button", { name: "Dismiss notice" })).toHaveAttribute(
      "type",
      "button"
    );
  });

  it("runs transitionOptions callbacks and eventually removes exiting items (row 8)", () => {
    vi.useFakeTimers();
    const onAfterEnter = vi.fn();
    const onAfterLeave = vi.fn();
    const { ref } = renderMessages({
      transitionOptions: {
        duration: { enter: 100, leave: 150 },
        onAfterEnter,
        onAfterLeave,
      },
    });

    act(() => {
      ref.current?.show({ summary: "Animated", sticky: true });
    });

    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(onAfterEnter).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.getByText("Animated")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(onAfterLeave).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Animated")).not.toBeInTheDocument();
  });

  it("applies pt per section, including buttonIcon and per-message overrides (row 9)", () => {
    const { ref } = renderMessages({
      transitionOptions: { disabled: true },
      pt: {
        root: { "data-part": "root" },
        wrapper: { "data-part": "wrapper" },
        icon: { "data-part": "icon" },
        summary: { "data-part": "summary" },
        detail: { "data-part": "detail" },
        button: { "data-part": "button" },
        buttonIcon: { className: "custom-close-icon", "data-part": "buttonicon" },
      },
    });

    act(() => {
      ref.current?.show({
        severity: "info",
        summary: "PT",
        detail: "Detail",
        sticky: true,
        pt: { summary: { "data-msg": "override" } },
      });
    });

    const container = ref.current?.getElement();
    expect(container).toHaveAttribute("data-pc-name", "messages");
    expect(container).toHaveAttribute("data-pc-section", "root");
    expect(container).toHaveAttribute("data-part", "root");

    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("data-pc-name", "messages");
    expect(alert).toHaveAttribute("data-pc-section", "root");
    expect(alert.querySelector("[data-part='wrapper']")).toBeInTheDocument();
    expect(alert.querySelector("[data-part='icon']")).toBeInTheDocument();
    expect(alert.querySelector("[data-msg='override']")).toBeInTheDocument();
    expect(alert.querySelector("[data-part='detail']")).toBeInTheDocument();
    expect(alert.querySelector("[data-part='button']")).toBeInTheDocument();
    expect(alert.querySelector("[data-part='buttonicon']")).toHaveAttribute(
      "data-pc-section",
      "buttonicon"
    );
    expect(alert.querySelector(".custom-close-icon")).toBeInTheDocument();
  });

  it("forwards ptOptions to the pass-through resolver (row 10)", () => {
    const mergeProps = vi.fn((...sets: (Record<string, unknown> | undefined)[]) =>
      Object.assign({}, ...sets.filter(Boolean))
    );
    const { ref } = renderMessages({
      pt: { root: { "data-opt": "ok" } },
      ptOptions: { mergeProps },
    });

    expect(mergeProps).toHaveBeenCalled();
    expect(ref.current?.getElement()).toHaveAttribute("data-opt", "ok");
  });

  it("omits Ultimate classes when unstyled is true (row 11)", () => {
    const { ref } = renderMessages({
      unstyled: true,
      transitionOptions: { disabled: true },
    });

    act(() => {
      ref.current?.show({ severity: "error", summary: "Plain", sticky: true });
    });

    const container = ref.current?.getElement();
    expect(container?.className ?? "").not.toContain("u-messages");
    const alert = screen.getByRole("alert");
    expect(alert.className).not.toContain("u-message");
  });

  it("passes container style/HTML attributes and fires onClick(message) (row 13)", () => {
    const onClick = vi.fn();
    const { ref } = renderMessages({
      id: "notices",
      style: { maxWidth: "400px" },
      "aria-label": "Notifications",
      onClick,
      transitionOptions: { disabled: true },
    });

    const msg: UMessagesMessage = { summary: "Clickable", sticky: true };
    act(() => {
      ref.current?.show(msg);
    });

    const container = ref.current?.getElement();
    expect(container).toHaveStyle({ maxWidth: "400px" });
    expect(container).toHaveAttribute("aria-label", "Notifications");

    fireEvent.click(screen.getByRole("alert"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(msg);
  });
});

describe("UMessages review follow-ups", () => {
  function renderWithRef(props: React.ComponentProps<typeof UMessages> = {}) {
    const ref = React.createRef<UMessagesHandle>();
    const view = render(<UMessages ref={ref} {...props} />);
    const show = (messages: UMessagesMessage | UMessagesMessage[]) =>
      act(() => ref.current!.show(messages));
    return { ref, show, ...view };
  }

  it("removes only the matching entry when two messages have equal content", () => {
    let entries: UMessagesEntry[] = [];
    const onRemove = vi.fn();
    const { ref, show, container } = renderWithRef({
      onRemove,
      transitionOptions: { enter: false, leave: false },
      pt: {
        root: (options: UMessagesPassThroughMethodOptions) => {
          entries = options.state?.messages ?? [];
          return {};
        },
      },
    });
    const message: UMessagesMessage = { detail: "same", sticky: true };
    show([message, { ...message }]);
    act(() => ref.current!.remove(entries[0]!));
    expect(container.querySelectorAll(".u-message")).toHaveLength(1);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("treats life 0 as the default delay", () => {
    vi.useFakeTimers();
    try {
      const onRemove = vi.fn();
      const { show } = renderWithRef({ onRemove });
      show({ detail: "zero", life: 0 });
      act(() => vi.advanceTimersByTime(2999));
      expect(onRemove).not.toHaveBeenCalled();
      act(() => vi.advanceTimersByTime(1));
      expect(onRemove).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("renders summary and detail spans even when the fields are omitted", () => {
    const { show, container } = renderWithRef();
    show({ sticky: true });
    expect(container.querySelector(".u-message-summary")).not.toBeNull();
    expect(container.querySelector(".u-message-detail")).not.toBeNull();
  });

  it("applies the message's ptOptions to its own pt", () => {
    const mergeProps = vi.fn((_global, self, datasets) => ({
      ...self,
      ...datasets,
      "data-merged": "yes",
    }));
    const { show, container } = renderWithRef();
    show({
      sticky: true,
      pt: { summary: { title: "x" } },
      ptOptions: { mergeSections: true, mergeProps },
    });
    expect(container.querySelector(".u-message-summary")).toHaveAttribute("data-merged", "yes");
  });

  it.each(["info", "success", "warn", "error"] as const)(
    "renders an svg default icon for %s",
    (severity) => {
      const { show, container } = renderWithRef();
      show({ severity, sticky: true });
      expect(container.querySelector("svg.u-message-icon")).toHaveAttribute("aria-hidden", "true");
    }
  );

  it("accepts class-string and callback icons", () => {
    const { show, container } = renderWithRef();
    show({
      sticky: true,
      icon: "my-icon",
      closeIcon: (props) => <b {...props}>x</b>,
    });
    expect(container.querySelector("span.u-message-icon.my-icon")).not.toBeNull();
    expect(container.querySelector("button > b.u-message-close-icon")).not.toBeNull();
  });

  it("puts buttonIcon pass-through on the close icon element", () => {
    const { show, container } = renderWithRef({ pt: { buttonIcon: { "data-x": "1" } } });
    show({ sticky: true });
    expect(container.querySelector("button > svg[data-x='1']")).not.toBeNull();
  });

  it("accepts a function for pt.transition", () => {
    const onAfterEnter = vi.fn();
    const transition = vi.fn(() => ({ enter: false, onAfterEnter }));
    const { show } = renderWithRef({ pt: { transition } });
    show({ sticky: true });
    expect(transition).toHaveBeenCalled();
  });
});
