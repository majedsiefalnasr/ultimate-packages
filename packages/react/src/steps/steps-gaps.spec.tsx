import * as React from "react";
import { act, fireEvent, render } from "@testing-library/react";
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
