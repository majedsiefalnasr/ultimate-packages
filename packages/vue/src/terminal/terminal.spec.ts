import { describe, it, expect, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { UTerminal } from "./index";
import { terminalEventBus } from "./terminal-event-bus";

describe("UTerminal", () => {
  afterEach(() => {
    terminalEventBus.emit("clear");
  });

  it("renders the welcome message when provided", () => {
    const wrapper = mount(UTerminal, { props: { welcomeMessage: "Welcome!" } });
    expect(wrapper.find(".u-terminal-welcome-message").text()).toBe("Welcome!");
  });

  it("submits a command on Enter, echoes it, and clears the input", async () => {
    const wrapper = mount(UTerminal, { attachTo: document.body });
    const input = wrapper.find(".u-terminal-prompt-value");
    await input.setValue("help");
    await input.trigger("keydown", { key: "Enter" });
    expect(wrapper.find(".u-terminal-command-value").text()).toBe("help");
    expect((input.element as HTMLInputElement).value).toBe("");
    wrapper.unmount();
  });

  it("does not submit an empty command", async () => {
    const wrapper = mount(UTerminal, { attachTo: document.body });
    const input = wrapper.find(".u-terminal-prompt-value");
    await input.trigger("keydown", { key: "Enter" });
    expect(wrapper.findAll(".u-terminal-command").length).toBe(0);
    wrapper.unmount();
  });

  it("emits a command event on the shared terminalEventBus", async () => {
    const wrapper = mount(UTerminal, { attachTo: document.body });
    const received: string[] = [];
    terminalEventBus.on("command", (cmd: unknown) => received.push(cmd as string));
    const input = wrapper.find(".u-terminal-prompt-value");
    await input.setValue("ls");
    await input.trigger("keydown", { key: "Enter" });
    expect(received).toEqual(["ls"]);
    wrapper.unmount();
  });

  it("renders a response published via terminalEventBus against the most recent command", async () => {
    const wrapper = mount(UTerminal, { attachTo: document.body });
    const input = wrapper.find(".u-terminal-prompt-value");
    await input.setValue("ls");
    await input.trigger("keydown", { key: "Enter" });
    terminalEventBus.emit("response", "file1.txt file2.txt");
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".u-terminal-command-response").text()).toBe("file1.txt file2.txt");
    wrapper.unmount();
  });

  it("focuses the input on mount", () => {
    const wrapper = mount(UTerminal, { attachTo: document.body });
    const input = wrapper.find(".u-terminal-prompt-value").element as HTMLInputElement;
    expect(document.activeElement).toBe(input);
    wrapper.unmount();
  });

  it("forwards root attributes via ptmi('root')", () => {
    const wrapper = mount(UTerminal, {
      attrs: { id: "cli", "data-testid": "term", "aria-label": "Console" },
    });
    expect(wrapper.attributes("id")).toBe("cli");
    expect(wrapper.attributes("data-testid")).toBe("term");
    expect(wrapper.attributes("aria-label")).toBe("Console");
  });

  it("applies pt attributes and respects ptOptions", () => {
    const wrapper = mount(UTerminal, {
      props: {
        welcomeMessage: "Hi",
        pt: {
          root: { "data-test": "root", class: "pt-root" },
          welcomeMessage: { "data-test": "welcome" },
          promptValue: { "data-test": "input" },
        },
        ptOptions: { mergeProps: true },
      },
    });
    expect(wrapper.attributes("data-test")).toBe("root");
    expect(wrapper.classes()).toContain("u-terminal");
    expect(wrapper.classes()).toContain("pt-root");
    expect(wrapper.find(".u-terminal-welcome-message").attributes("data-test")).toBe("welcome");
    expect(wrapper.find(".u-terminal-prompt-value").attributes("data-test")).toBe("input");
  });

  it("renders without component classes when unstyled is true", () => {
    const wrapper = mount(UTerminal, { props: { welcomeMessage: "Hi", unstyled: true } });
    expect(wrapper.classes()).not.toContain("u-terminal");
    expect(wrapper.find("input").classes()).not.toContain("u-terminal-prompt-value");
  });

  it("scopes per-instance dt tokens onto the root element", () => {
    const wrapper = mount(UTerminal, {
      props: { dt: { background: "#112233" } },
      attachTo: document.body,
    });
    const hasScopedAttr = Array.from((wrapper.element as HTMLElement).attributes).some((attr) =>
      attr.name.startsWith("pc")
    );
    expect(hasScopedAttr).toBe(true);
    wrapper.unmount();
  });
});
