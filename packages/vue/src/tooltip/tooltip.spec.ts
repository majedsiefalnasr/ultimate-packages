import { describe, it, expect, afterEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { tooltipDirective } from "./tooltip";

describe("v-tooltip", () => {
  afterEach(() => {
    document.querySelectorAll('[role="tooltip"]').forEach((el) => el.remove());
  });

  function mountTarget(bindingExpr: string) {
    return mount(
      { template: `<button ${bindingExpr}>Target</button>` },
      { global: { directives: { tooltip: tooltipDirective } }, attachTo: document.body }
    );
  }

  it("renders a role=tooltip panel with the content on show", async () => {
    const wrapper = mountTarget(`v-tooltip="'Save changes'"`);
    await wrapper.find("button").trigger("mouseenter");
    await new Promise((r) => setTimeout(r, 0));
    const panel = document.querySelector('[role="tooltip"]');
    expect(panel).not.toBeNull();
    expect(panel?.textContent).toBe("Save changes");
  });

  it("uses textContent (createTextNode), never innerHTML, by default (security regression, spec §25)", async () => {
    const wrapper = mountTarget(`v-tooltip="'<img src=x onerror=alert(1)>'"`);
    await wrapper.find("button").trigger("mouseenter");
    await new Promise((r) => setTimeout(r, 0));
    const panel = document.querySelector('[role="tooltip"]');
    expect(panel?.querySelector("img")).toBeNull();
    expect(panel?.textContent).toBe("<img src=x onerror=alert(1)>");
  });

  it("only renders raw HTML when the caller explicitly opts in via escape: false", async () => {
    const wrapper = mountTarget(`v-tooltip="{ value: '<b>bold</b>', escape: false }"`);
    await wrapper.find("button").trigger("mouseenter");
    await new Promise((r) => setTimeout(r, 0));
    const panel = document.querySelector('[role="tooltip"]');
    expect(panel?.querySelector("b")).not.toBeNull();
  });

  it("adds aria-describedby on the target while visible (intentional deviation, spec §9)", async () => {
    const wrapper = mountTarget(`v-tooltip="'Save changes'"`);
    await wrapper.find("button").trigger("mouseenter");
    await new Promise((r) => setTimeout(r, 0));
    expect(wrapper.find("button").attributes("aria-describedby")).toBeTruthy();
  });

  it("removes only the owned aria-describedby id on hide, preserving pre-existing values", async () => {
    const wrapper = mount(
      {
        template: `<button aria-describedby="other-id" v-tooltip="'Save changes'">Target</button>`,
      },
      { global: { directives: { tooltip: tooltipDirective } }, attachTo: document.body }
    );
    await wrapper.find("button").trigger("mouseenter");
    await new Promise((r) => setTimeout(r, 0));
    expect(wrapper.find("button").attributes("aria-describedby")).toContain("other-id");
    await wrapper.find("button").trigger("mouseleave");
    await new Promise((r) => setTimeout(r, 300)); // hideDelay default
    expect(wrapper.find("button").attributes("aria-describedby")).toBe("other-id");
  });
});

describe("v-tooltip options", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  const panel = () => document.querySelector<HTMLElement>('[role="tooltip"]');

  function setup(options: Record<string, unknown> = {}, modifiers = "") {
    vi.useFakeTimers();
    const wrapper = mount(
      {
        template: `<button v-tooltip${modifiers}="binding">Target</button>`,
        data: () => ({ binding: { value: "Save", ...options } }),
      },
      { global: { directives: { tooltip: tooltipDirective } }, attachTo: document.body }
    );
    const target = wrapper.find("button").element;
    const fire = (type: string, init?: MouseEventInit) => {
      target.dispatchEvent(new MouseEvent(type, init));
      vi.runOnlyPendingTimers();
    };
    return { wrapper, target, fire };
  }

  it("shows on hover and focus by default, and hides on click", () => {
    const { fire } = setup();

    fire("focus");
    expect(panel()).not.toBeNull();
    fire("blur");
    expect(panel()).toBeNull();
    fire("mouseenter");
    expect(panel()).not.toBeNull();
    fire("click");
    expect(panel()).toBeNull();
  });

  it.each([
    ["the .focus modifier", {}, ".focus", "mouseenter", "focus"],
    ["event: focus", { event: "focus" }, "", "mouseenter", "focus"],
    ["event: hover", { event: "hover" }, "", "focus", "mouseenter"],
  ])("limits the trigger with %s", (_name, options, modifiers, ignored, used) => {
    const { fire } = setup(options, modifiers);

    fire(ignored);
    expect(panel()).toBeNull();
    fire(used);
    expect(panel()).not.toBeNull();
  });

  it.each([
    ["", {}, "u-tooltip-right"],
    [".bottom", {}, "u-tooltip-bottom"],
    ["", { position: "bottom" }, "u-tooltip-bottom"],
  ])("places the tooltip for modifier '%s' and options %o", (modifiers, options, expected) => {
    const { fire } = setup(options, modifiers);

    fire("mouseenter");

    expect(panel()!.classList).toContain(expected);
    expect(panel()!.querySelector(".u-tooltip-arrow")).not.toBeNull();
  });

  it("hides on Escape", () => {
    const { target, fire } = setup();

    fire("focus");
    target.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    vi.runOnlyPendingTimers();

    expect(panel()).toBeNull();
  });

  it("with autoHide false, stays over the tooltip and hides on leaving it", () => {
    const { fire } = setup({ autoHide: false });

    fire("mouseenter");
    const tooltip = panel()!;
    fire("mouseleave", { relatedTarget: tooltip });
    expect(panel()).toBe(tooltip);
    tooltip.dispatchEvent(new MouseEvent("mouseleave", { relatedTarget: document.body }));
    vi.runOnlyPendingTimers();
    expect(panel()).toBeNull();
  });

  it("applies pass-through attributes to each section", () => {
    const { fire } = setup({
      pt: {
        root: { class: "pt-root" },
        arrow: { "data-arrow": "yes" },
        text: { style: "color: red" },
      },
    });

    fire("mouseenter");

    expect(panel()!.classList).toContain("pt-root");
    expect(panel()!.classList).toContain("u-tooltip");
    expect(panel()!.querySelector("[data-arrow]")!.classList).toContain("u-tooltip-arrow");
    expect((panel()!.lastElementChild as HTMLElement).style.color).toBe("red");
  });

  it("renders without component classes when unstyled, and stays positioned", () => {
    const { fire } = setup({ unstyled: true });

    fire("mouseenter");

    expect(panel()!.className).toBe("");
    expect(panel()!.firstElementChild!.className).toBe("");
    expect(panel()!.style.position).toBe("absolute");
  });

  it("scopes dt tokens to the tooltip", () => {
    const { fire } = setup({ dt: { background: "red" } });

    fire("mouseenter");

    expect(
      panel()!
        .getAttributeNames()
        .filter((name) => name.startsWith("pc"))
    ).toHaveLength(1);
  });
});

describe("tooltipDirective updates", () => {
  const panel = () => document.querySelector<HTMLElement>('[role="tooltip"]');
  const Host = {
    directives: { tooltip: tooltipDirective },
    props: { label: String, tip: String, position: String },
    template: `<button v-tooltip.bottom="{ value: tip, position, autoHide: undefined }">{{ label }}</button>`,
  };

  it("stays open through an unrelated re-render and ignores undefined options", async () => {
    const wrapper = mount(Host, { attachTo: document.body, props: { label: "a", tip: "Tip" } });
    await wrapper.trigger("mouseenter");
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(panel()!.className).toContain("u-tooltip-bottom");
    expect(panel()!.style.pointerEvents).toBe("none");

    const open = panel();
    await wrapper.setProps({ label: "b" });
    expect(panel()).toBe(open);

    await wrapper.setProps({ tip: "Changed" });
    expect(panel()).toBeNull();
    wrapper.unmount();
  });
});
