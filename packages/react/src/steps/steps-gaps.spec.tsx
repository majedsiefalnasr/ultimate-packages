import * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { USteps } from "./steps";

const items = [{ label: "A" }, { label: "B" }, { label: "C" }];
const links = (el: HTMLElement) => Array.from(el.querySelectorAll("a"));
const tabIndexes = (el: HTMLElement) => links(el).map((a) => a.getAttribute("tabindex"));

describe("USteps command payload", () => {
  it("passes the step index to item.command", () => {
    const command = vi.fn();
    const { container } = render(
      <USteps model={[{ label: "A" }, { label: "B", command }]} readonly={false} />
    );
    fireEvent.click(links(container)[1]);
    expect(command.mock.calls[0][0]).toMatchObject({ index: 1 });
  });
});

describe("USteps item icon, template, class and style", () => {
  it("renders a string icon as a class and a node icon as content", () => {
    const { container } = render(
      <USteps
        model={[
          { label: "A", icon: "pi pi-user" },
          { label: "B", icon: <svg data-testid="glyph" /> },
        ]}
      />
    );
    const icons = container.querySelectorAll(".u-steps-item-icon");
    expect(icons[0].classList).toContain("pi-user");
    expect(icons[1].querySelector("svg")).not.toBeNull();
  });

  it("lets item.template replace the step content", () => {
    const command = vi.fn();
    const { container, getByText } = render(
      <USteps
        readonly={false}
        model={[
          {
            label: "A",
            command,
            template: (item, options) => (
              <button type="button" onClick={options.onClick}>
                custom {item.label} {options.active ? "active" : "idle"}
              </button>
            ),
          },
        ]}
      />
    );
    fireEvent.click(getByText("custom A active"));
    expect(command).toHaveBeenCalledTimes(1);
    expect(container.querySelector("a")).toBeNull();
  });

  it("applies item.className and item.style to the step", () => {
    const { container } = render(
      <USteps model={[{ label: "A", className: "mine", style: { color: "red" } }]} />
    );
    const step = container.querySelector("li")!;
    expect(step.classList).toContain("mine");
    expect(step.style.color).toBe("red");
  });
});

describe("USteps keyboard", () => {
  it("activates the focused step on Space and keeps the page from scrolling", () => {
    const onSelect = vi.fn();
    const { container } = render(<USteps model={items} readonly={false} onSelect={onSelect} />);
    act(() => links(container)[1].focus());
    const notPrevented = fireEvent.keyDown(links(container)[1], { code: "Space" });
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(notPrevented).toBe(false);
  });

  it("keeps one tab stop, on the active step", () => {
    const { container } = render(<USteps model={items} activeIndex={1} readonly={false} />);
    expect(tabIndexes(container)).toEqual(["-1", "0", "-1"]);
  });

  it("moves the tab stop with the arrow keys and returns it when focus leaves", () => {
    const { container } = render(<USteps model={items} readonly={false} />);
    act(() => links(container)[0].focus());
    fireEvent.keyDown(links(container)[0], { code: "ArrowRight" });
    expect(tabIndexes(container)).toEqual(["-1", "0", "-1"]);
    act(() => links(container)[1].blur());
    expect(tabIndexes(container)).toEqual(["0", "-1", "-1"]);
  });
});

describe("USteps root attributes and styling", () => {
  it("forwards id, aria-label, style and className to the root", () => {
    const { container } = render(
      <USteps
        model={items}
        id="wizard"
        aria-label="Checkout"
        style={{ width: "10px" }}
        className="mine"
      />
    );
    const nav = container.querySelector("nav")!;
    expect(nav.id).toBe("wizard");
    expect(nav.getAttribute("aria-label")).toBe("Checkout");
    expect(nav.style.width).toBe("10px");
    expect(nav.classList).toContain("mine");
    expect(nav.classList).toContain("u-steps");
  });

  it("drops component classes when unstyled, keeping consumer classes", () => {
    const { container } = render(
      <USteps model={[{ label: "A", className: "mine" }]} unstyled className="wizard" />
    );
    expect(container.querySelector("nav")!.getAttribute("class")).toBe("wizard");
    expect(container.querySelector("li")!.getAttribute("class")).toBe("mine");
    expect(container.querySelector("[class*='u-steps']")).toBeNull();
  });
});

describe("USteps passthrough", () => {
  it("applies pt attributes to every PrimeReact section", () => {
    const mark = (name: string) => ({ "data-pt": name });
    const { container } = render(
      <USteps
        model={[{ label: "A", icon: "pi pi-user" }]}
        pt={{
          root: mark("root"),
          menu: mark("menu"),
          menuitem: mark("menuitem"),
          action: mark("action"),
          step: mark("step"),
          icon: mark("icon"),
          label: mark("label"),
        }}
      />
    );
    for (const [selector, name] of [
      ["nav", "root"],
      ["ol", "menu"],
      ["li", "menuitem"],
      ["a", "action"],
      [".u-steps-item-number", "step"],
      [".u-steps-item-icon", "icon"],
      [".u-steps-item-label", "label"],
    ]) {
      expect(container.querySelector(selector)!.getAttribute("data-pt")).toBe(name);
    }
  });

  it("merges nested sections and applies an item's pt only to that step", () => {
    const { container } = render(
      <USteps
        model={[
          { label: "A" },
          {
            label: "B",
            pt: {
              action: ({ context }: { context: { index: number } }) => ({
                title: `Item ${context.index}`,
              }),
            },
          },
        ]}
        pt={{
          step: { label: { className: "caption" } },
          steps: { action: { className: "shared", title: "Default" } },
        }}
      />
    );
    const links = container.querySelectorAll("a");
    expect(links[0]).toHaveAttribute("title", "Default");
    expect(links[1]).toHaveAttribute("title", "Item 1");
    expect(links[1]).toHaveClass("shared");
    expect(screen.getByText("B")).toHaveClass("caption");
    expect(screen.getByText("2")).not.toHaveAttribute("label");
  });

  it("gives per-step pt functions the step context", () => {
    const { container } = render(
      <USteps
        model={items}
        activeIndex={2}
        pt={{
          menuitem: (options: { context: { index: number; active: boolean; last: boolean } }) => ({
            "data-state": `${options.context.index}-${options.context.active}-${options.context.last}`,
          }),
        }}
      />
    );
    expect(container.querySelectorAll("li")[2].getAttribute("data-state")).toBe("2-true-true");
  });
});

describe("USteps custom template keyboard and merge options", () => {
  it("gives the template the roving tab index", () => {
    render(
      <USteps
        readonly={false}
        model={["A", "B"].map((label) => ({
          label,
          template: (_item, options) => (
            <a href="#" tabIndex={options.tabIndex} aria-disabled={options.ariaDisabled}>
              {label}
            </a>
          ),
        }))}
      />
    );
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("tabindex"))).toEqual(["0", "-1"]);
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("aria-disabled"))).toEqual([
      "false",
      "false",
    ]);
  });

  it("leaves arrow keys alone outside the step link", () => {
    const { container } = render(
      <USteps
        readonly={false}
        model={[
          {
            label: "A",
            template: (_item, options) => (
              <div>
                <input aria-label="name" tabIndex={0} />
                <a {...options.actionProps}>A</a>
              </div>
            ),
          },
          { label: "B" },
        ]}
      />
    );
    const input = container.querySelector("input")!;
    input.focus();
    expect(fireEvent.keyDown(input, { code: "ArrowRight" })).toBe(true);
    expect(fireEvent.keyDown(input, { code: "Space" })).toBe(true);

    const links = screen.getAllByRole("link");
    links[0].focus();
    fireEvent.keyDown(links[0], { code: "ArrowRight" });
    expect(document.activeElement).toBe(links[1]);
  });

  it("types index in command, supports static JSX templates, and passes template options", () => {
    const command = vi.fn(({ index }: { index: number }) => index);
    const { container } = render(
      <USteps
        readonly={false}
        activeIndex={0}
        pt={{ action: { "data-pt": "action" } }}
        model={[
          {
            label: "A",
            icon: "pi pi-user",
            command,
            template: (item, options) => (
              <a
                {...options.actionProps}
                data-active={String(options["aria-current"])}
                data-icon-class={options.iconClassName}
                data-has-props={String(Boolean(options.props))}
              >
                {item.label}
              </a>
            ),
          },
          {
            label: "B",
            template: <span data-static="true">Static B</span>,
          },
        ]}
      />
    );
    const link = screen.getByRole("link", { name: "A" });
    expect(link.getAttribute("data-pt")).toBe("action");
    expect(link.getAttribute("data-active")).toBe("true");
    expect(link.getAttribute("data-icon-class")).toContain("pi pi-user");
    expect(link.getAttribute("data-has-props")).toBe("true");
    expect(container.querySelector("[data-static='true']")?.textContent).toBe("Static B");

    fireEvent.click(link);
    expect(command).toHaveBeenCalledTimes(1);
    expect(command.mock.calls[0][0].index).toBe(0);
  });

  it("honours ptOptions when attributes are merged without leaking it to the DOM", () => {
    const { container } = render(
      <USteps
        model={[{ label: "A" }]}
        className="from-props"
        pt={{ root: { className: "from-pt" } }}
        ptOptions={{ mergeSections: true, mergeProps: true }}
      />
    );
    const nav = container.querySelector("nav")!;
    expect(nav.className).toMatch(/u-steps.*/);
    expect(nav).toHaveClass("from-pt", "from-props");
    expect(nav.hasAttribute("ptOptions")).toBe(false);
    expect(nav.hasAttribute("ptoptions")).toBe(false);
  });
});
