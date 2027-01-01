import * as React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, afterEach } from "vitest";
import { UTerminal } from "./terminal";
import { terminalEventBus } from "./terminal-event-bus";
import { terminalStyleModule } from "./terminal-style";

describe("UTerminal", () => {
  afterEach(() => {
    terminalEventBus.emit("clear");
  });

  it("renders the welcome message when provided", () => {
    render(<UTerminal welcomeMessage="Welcome!" />);
    expect(screen.getByText("Welcome!")).toBeInTheDocument();
  });

  it("submits a command on Enter, echoes it, and clears the input", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-command-text") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(container.querySelector(".u-terminal-command")?.textContent).toContain("help");
    expect(input.value).toBe("");
  });

  it("does not submit an empty command", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-command-text") as HTMLInputElement;
    fireEvent.keyDown(input, { key: "Enter" });
    expect(container.querySelectorAll(".u-terminal-command").length).toBe(0);
  });

  it("emits a command event on the shared terminalEventBus", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-command-text") as HTMLInputElement;
    const received: string[] = [];
    terminalEventBus.on("command", (cmd: unknown) => received.push(cmd as string));
    fireEvent.change(input, { target: { value: "ls" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(received).toEqual(["ls"]);
  });

  it("renders a response published via terminalEventBus against the most recent command", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-command-text") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "ls" } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => {
      terminalEventBus.emit("response", "file1.txt file2.txt");
    });
    expect(container.querySelector(".u-terminal-response")?.textContent).toBe(
      "file1.txt file2.txt"
    );
  });

  it("recalls the previous command on ArrowUp", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-command-text") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "ls" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input.value).toBe("ls");
  });

  it("forwards root HTML attributes and ref to the root element", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <UTerminal ref={ref} id="cli" data-testid="term" aria-label="Console" />
    );
    const root = container.firstChild as HTMLElement;
    expect(ref.current).toBe(root);
    expect(root.id).toBe("cli");
    expect(root.getAttribute("data-testid")).toBe("term");
    expect(root.getAttribute("aria-label")).toBe("Console");
  });

  it("applies pt attributes and respects ptOptions", () => {
    const { container } = render(
      <UTerminal
        welcomeMessage="Hi"
        pt={{
          root: { "data-test": "root", className: "pt-root" },
          welcomeMessage: { "data-test": "welcome" },
          commandText: { "data-test": "input" },
        }}
        ptOptions={{ mergeProps: true }}
      />
    );
    const root = container.firstChild as HTMLElement;
    expect(root.getAttribute("data-test")).toBe("root");
    expect(root.classList.contains("u-terminal")).toBe(true);
    expect(root.classList.contains("pt-root")).toBe(true);
    expect(container.querySelector(".u-terminal-welcome-message")?.getAttribute("data-test")).toBe(
      "welcome"
    );
    expect(container.querySelector(".u-terminal-command-text")?.getAttribute("data-test")).toBe(
      "input"
    );
  });

  it("renders without component classes when unstyled is true", () => {
    const { container } = render(<UTerminal welcomeMessage="Hi" unstyled />);
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("u-terminal")).toBe(false);
    expect(container.querySelector("input")?.classList.contains("u-terminal-command-text")).toBe(
      false
    );
  });

  it("uses Aura terminal design tokens in its style module", () => {
    expect(terminalStyleModule.css).toContain("dt('terminal.background')");
    expect(terminalStyleModule.css).toContain("dt('terminal.color')");
    expect(terminalStyleModule.css).toContain("dt('terminal.border.color')");
    expect(terminalStyleModule.css).toContain("dt('terminal.padding')");
    expect(terminalStyleModule.css).toContain("dt('terminal.border.radius')");
    expect(terminalStyleModule.css).toContain("dt('terminal.height')");
    expect(terminalStyleModule.css).toContain("dt('terminal.prompt.gap')");
    expect(terminalStyleModule.css).toContain("dt('terminal.command.response.margin')");
  });
});
