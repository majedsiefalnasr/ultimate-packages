import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { UInplace, type UInplaceHandle } from "./inplace";

describe("UInplace", () => {
  it("renders the display content when inactive", () => {
    render(
      <UInplace display={<span>Click to edit</span>}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    expect(screen.getByText("Click to edit")).toBeInTheDocument();
    expect(screen.queryByLabelText("editor")).not.toBeInTheDocument();
  });

  it("activates and shows the content on click", () => {
    render(
      <UInplace display={<span>Click to edit</span>}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    fireEvent.click(screen.getByText("Click to edit"));
    expect(screen.getByLabelText("editor")).toBeInTheDocument();
  });

  it("activates on Enter, NumpadEnter and Space keydown", () => {
    for (const code of ["Enter", "NumpadEnter", "Space"]) {
      const { unmount } = render(
        <UInplace display={<span>Click to edit</span>}>
          {() => <input aria-label="editor" />}
        </UInplace>
      );
      fireEvent.keyDown(screen.getByRole("button"), { code });
      expect(screen.getByLabelText("editor")).toBeInTheDocument();
      unmount();
    }
  });

  it("invokes closeCallback from children to deactivate and calls onClose even without an event", () => {
    const onClose = vi.fn();
    render(
      <UInplace active display={<span>Click to edit</span>} onClose={onClose}>
        {(closeCallback) => <button onClick={() => closeCallback()}>Close</button>}
      </UInplace>
    );
    fireEvent.click(screen.getByText("Close"));
    expect(screen.getByText("Click to edit")).toBeInTheDocument();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("does not activate when disabled", () => {
    render(
      <UInplace disabled display={<span>Click to edit</span>}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    fireEvent.click(screen.getByText("Click to edit"));
    expect(screen.queryByLabelText("editor")).not.toBeInTheDocument();
  });

  it("calls onOpen and onClose", () => {
    const onOpen = vi.fn();
    const onClose = vi.fn();
    render(
      <UInplace display={<span>Click to edit</span>} onOpen={onOpen} onClose={onClose}>
        {(closeCallback) => <button onClick={(e) => closeCallback(e)}>Close</button>}
      </UInplace>
    );
    fireEvent.click(screen.getByText("Click to edit"));
    expect(onOpen).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByText("Close"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("behaves as controlled when onToggle is provided", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <UInplace active={false} display={<span>Click to edit</span>} onToggle={onToggle}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    fireEvent.click(screen.getByText("Click to edit"));
    expect(onToggle).toHaveBeenCalledWith(expect.objectContaining({ value: true }));
    expect(screen.queryByLabelText("editor")).not.toBeInTheDocument();

    rerender(
      <UInplace active={true} display={<span>Click to edit</span>} onToggle={onToggle}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    expect(screen.getByLabelText("editor")).toBeInTheDocument();
  });

  it("syncs external active changes after mount while uncontrolled", () => {
    const onOpen = vi.fn();
    const onClose = vi.fn();
    const { rerender } = render(
      <UInplace
        active={false}
        display={<span>Click to edit</span>}
        onOpen={onOpen}
        onClose={onClose}
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );

    rerender(
      <UInplace
        active={true}
        display={<span>Click to edit</span>}
        onOpen={onOpen}
        onClose={onClose}
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    expect(screen.getByLabelText("editor")).toBeInTheDocument();
    expect(onOpen).toHaveBeenCalledOnce();

    rerender(
      <UInplace
        active={false}
        display={<span>Click to edit</span>}
        onOpen={onOpen}
        onClose={onClose}
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    expect(screen.getByText("Click to edit")).toBeInTheDocument();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("renders a built-in accessible close button when closable", () => {
    const onClose = vi.fn();
    render(
      <UInplace
        active
        closable
        closeAriaLabel="Close editor"
        closeIcon={<span data-testid="custom-close-icon">X</span>}
        display={<span>Click to edit</span>}
        onClose={onClose}
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    const closeButton = screen.getByRole("button", { name: "Close editor" });
    expect(screen.getByTestId("custom-close-icon")).toBeInTheDocument();
    fireEvent.click(closeButton);
    expect(screen.getByText("Click to edit")).toBeInTheDocument();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("renders a class-string closeIcon and passes state to pt functions", () => {
    render(
      <UInplace
        active
        closable
        closeIcon="pi pi-times"
        display="Click to edit"
        pt={{
          content: ({ state }: { state: { active: boolean } }) => ({ "data-on": state.active }),
        }}
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    const button = screen.getByRole("button", { name: "Close" });
    expect(button.querySelector(".pi.pi-times")).toBeInTheDocument();
    expect(button).not.toHaveTextContent("pi");
    expect(document.querySelector("[data-pc-section='content']")).toHaveAttribute(
      "data-on",
      "true"
    );
  });

  it("applies tabIndex and ariaLabel to the display trigger", () => {
    render(
      <UInplace tabIndex={-1} ariaLabel="Edit value" display={<span>Click to edit</span>}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    const trigger = screen.getByRole("button", { name: "Edit value" });
    expect(trigger).toHaveAttribute("tabindex", "-1");
  });

  it("exposes getElement() through ref and forwards className, style, id and rest props", () => {
    const ref = React.createRef<UInplaceHandle>();
    render(
      <UInplace
        ref={ref}
        id="my-inplace"
        className="custom-inplace"
        style={{ color: "red" }}
        data-custom="yes"
        display={<span>Click to edit</span>}
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    const root = ref.current?.getElement();
    expect(root).toBeInstanceOf(HTMLDivElement);
    expect(root).toHaveAttribute("id", "my-inplace");
    expect(root).toHaveClass("u-inplace", "u-component", "custom-inplace");
    expect(root).toHaveStyle({ color: "rgb(255, 0, 0)" });
    expect(root).toHaveAttribute("data-custom", "yes");
  });

  it("applies pt, ptOptions and unstyled", () => {
    const { container, rerender } = render(
      <UInplace
        display={<span>Click to edit</span>}
        pt={{
          root: { "data-test-root": "1" },
          display: { "data-test-display": "2" },
          content: { "data-test-content": "3" },
          closeButton: { "data-test-close": "4" },
        }}
        ptOptions={{ mergeProps: true }}
        closable
      >
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    const root = container.firstElementChild as HTMLElement;
    const display = screen.getByRole("button");
    expect(root).toHaveAttribute("data-test-root", "1");
    expect(root).toHaveAttribute("data-pc-name", "inplace");
    expect(display).toHaveAttribute("data-test-display", "2");
    expect(display).toHaveAttribute("data-pc-section", "display");

    fireEvent.click(display);
    expect(root.querySelector("[data-pc-section='content']")).toHaveAttribute(
      "data-test-content",
      "3"
    );
    expect(screen.getByRole("button", { name: "Close" })).toHaveAttribute("data-test-close", "4");

    rerender(
      <UInplace unstyled display={<span>Click to edit</span>}>
        {() => <input aria-label="editor" />}
      </UInplace>
    );
    expect(container.firstElementChild).not.toHaveClass("u-inplace");
  });
});
