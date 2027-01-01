import * as React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, afterEach, vi } from "vitest";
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
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(container.querySelector(".u-terminal-command-value")?.textContent).toBe("help");
    expect(input.value).toBe("");
  });

  it("does not submit an empty command", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    fireEvent.keyDown(input, { key: "Enter" });
    expect(container.querySelectorAll(".u-terminal-command").length).toBe(0);
  });

  it("emits a command event on the shared terminalEventBus", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    const received: string[] = [];
    terminalEventBus.on("command", (cmd: unknown) => received.push(cmd as string));
    fireEvent.change(input, { target: { value: "ls" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(received).toEqual(["ls"]);
  });

  it("renders a response published via terminalEventBus against the most recent command", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "ls" } });
    fireEvent.keyDown(input, { key: "Enter" });
    act(() => {
      terminalEventBus.emit("response", "file1.txt file2.txt");
    });
    expect(container.querySelector(".u-terminal-command-response")?.textContent).toBe(
      "file1.txt file2.txt"
    );
  });

  it("recalls the previous command on ArrowUp", () => {
    const { container } = render(<UTerminal />);
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "ls" } });
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input.value).toBe("ls");
  });

  it("forwards root HTML attributes, ref, and composes consumer onClick with focus", () => {
    const ref = React.createRef<HTMLDivElement>();
    const onClick = vi.fn();
    const { container } = render(
      <UTerminal ref={ref} id="cli" data-testid="term" aria-label="Console" onClick={onClick} />
    );
    const root = container.firstChild as HTMLElement;
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    expect(ref.current).toBe(root);
    expect(root.id).toBe("cli");
    expect(root.getAttribute("data-testid")).toBe("term");
    expect(root.getAttribute("aria-label")).toBe("Console");
    fireEvent.click(root);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(input);
  });

  it("applies pt attributes using PrimeReact section names and respects ptOptions", () => {
    const { container } = render(
      <UTerminal
        welcomeMessage="Hi"
        pt={{
          root: { "data-test": "root", className: "pt-root" },
          welcomeMessage: { "data-test": "welcome" },
          content: { "data-test": "content" },
          commands: { "data-test": "commands" },
          prompt: { "data-test": "prompt" },
          command: { "data-test": "command" },
          response: { "data-test": "response" },
          container: { "data-test": "container" },
          commandText: { "data-test": "commandText" },
        }}
        ptOptions={{ mergeProps: true }}
      />
    );
    const input = container.querySelector(".u-terminal-prompt-value") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "help" } });
    fireEvent.keyDown(input, { key: "Enter" });
    const root = container.firstChild as HTMLElement;
    expect(root.getAttribute("data-test")).toBe("root");
    expect(root.classList.contains("u-terminal")).toBe(true);
    expect(root.classList.contains("pt-root")).toBe(true);
    expect(container.querySelector(".u-terminal-welcome-message")?.getAttribute("data-test")).toBe(
      "welcome"
    );
    expect(container.querySelector(".u-terminal-command-list")?.getAttribute("data-test")).toBe(
      "content"
    );
    expect(container.querySelector(".u-terminal-command")?.getAttribute("data-test")).toBe(
      "commands"
    );
    expect(
      container
        .querySelector(".u-terminal-command .u-terminal-prompt-label")
        ?.getAttribute("data-test")
    ).toBe("prompt");
    expect(container.querySelector(".u-terminal-command-value")?.getAttribute("data-test")).toBe(
      "command"
    );
    expect(container.querySelector(".u-terminal-command-response")?.getAttribute("data-test")).toBe(
      "response"
    );
    expect(container.querySelector(".u-terminal-prompt")?.getAttribute("data-test")).toBe(
      "container"
    );
    expect(
      container
        .querySelector(".u-terminal-prompt .u-terminal-prompt-label")
        ?.getAttribute("data-test")
    ).toBe("prompt");
    expect(input.getAttribute("data-test")).toBe("commandText");
  });

  it("renders without component classes when unstyled is true", () => {
    const { container } = render(<UTerminal welcomeMessage="Hi" unstyled />);
    const root = container.firstChild as HTMLElement;
    expect(root.classList.contains("u-terminal")).toBe(false);
    expect(container.querySelector("input")?.classList.contains("u-terminal-prompt-value")).toBe(
      false
    );
  });

  it("uses Aura terminal design tokens in its shared style module", () => {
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
