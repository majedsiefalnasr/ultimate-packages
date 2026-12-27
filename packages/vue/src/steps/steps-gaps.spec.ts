import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { h, nextTick } from "vue";
import { USteps } from "./index";

const items = [{ label: "A" }, { label: "B" }, { label: "C" }];
const tabIndexes = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll("a").map((a) => a.attributes("tabindex"));

describe("USteps active step follows interaction", () => {
  it("moves the active step on click and emits update:activeStep", async () => {
    const wrapper = mount(USteps, { props: { model: items, readonly: false } });
    await wrapper.findAll("a")[1].trigger("click");

    expect(wrapper.emitted("update:activeStep")).toEqual([[1]]);
    expect(wrapper.findAll("li")[1].attributes("aria-current")).toBe("step");
  });

  it("does not emit update:activeStep for the step that is already active", async () => {
    const wrapper = mount(USteps, { props: { model: items, readonly: false } });
    await wrapper.findAll("a")[0].trigger("click");
    expect(wrapper.emitted("update:activeStep")).toBeUndefined();
  });
});

describe("USteps function-valued item fields", () => {
  it("evaluates label, visible and disabled functions", () => {
    const wrapper = mount(USteps, {
      props: {
        readonly: false,
        model: [
          { label: () => "A" },
          { label: "hidden", visible: () => false },
          { label: "C", disabled: () => true },
        ],
      },
    });
    expect(wrapper.findAll(".u-steps-item-label").map((el) => el.text())).toEqual(["A", "C"]);
    expect(wrapper.findAll("a")[1].attributes("aria-disabled")).toBe("true");
  });

  it("hides a step whose visible function returns a falsy value, as PrimeVue does", () => {
    const wrapper = mount(USteps, {
      props: {
        model: [
          { label: "A", visible: () => undefined },
          { label: "B", visible: () => 0 },
          { label: "C" },
        ],
      },
    });
    expect(wrapper.findAll(".u-steps-item-label").map((el) => el.text())).toEqual(["C"]);
  });
});

describe("USteps item slot, class and style", () => {
  it("lets the item slot replace the step content", async () => {
    const command = vi.fn();
    const wrapper = mount(USteps, {
      props: { model: [{ label: "A", command }], readonly: false },
      slots: {
        item: ({
          label,
          active,
          props,
        }: {
          label: string;
          active: boolean;
          props: { action: Record<string, unknown> };
        }) => h("a", { ...props.action, "data-custom": "" }, `${label} ${active}`),
      },
    });
    const link = wrapper.get("[data-custom]");
    expect(link.text()).toBe("A true");
    await link.trigger("click");
    expect(command).toHaveBeenCalledTimes(1);
  });

  it("runs a step once when the slot calls the props.action handlers itself", async () => {
    const command = vi.fn();
    const wrapper = mount(USteps, {
      attachTo: document.body,
      props: {
        model: [
          { label: "A", command },
          { label: "B", command },
          { label: "C", command },
        ],
        readonly: false,
      },
      slots: {
        item: ({
          label,
          props,
        }: {
          label: string;
          props: {
            action: {
              onClick: (event: Event) => void;
              onKeyDown: (event: Event) => void;
              tabindex: number;
            };
          };
        }) =>
          h(
            "button",
            {
              tabindex: props.action.tabindex,
              onClick: props.action.onClick,
              onKeydown: props.action.onKeyDown,
            },
            label
          ),
      },
    });
    const buttons = wrapper.findAll("button");

    await buttons[1].trigger("click");
    expect(command).toHaveBeenCalledTimes(1);

    (buttons[0].element as HTMLButtonElement).focus();
    await buttons[0].trigger("keydown", { code: "ArrowRight" });
    expect(document.activeElement).toBe(buttons[1].element);
    wrapper.unmount();
  });

  it("exposes working onClick and onKeyDown on the slot's props.action, as PrimeVue does", () => {
    const command = vi.fn();
    const actions: { onClick: (e: Event) => void; onKeyDown: (e: Event) => void }[] = [];
    mount(USteps, {
      props: { model: [{ label: "A", command }], readonly: false },
      slots: {
        item: ({ props }: { props: { action: (typeof actions)[number] } }) => {
          actions.push(props.action);
          return h("span", "A");
        },
      },
    });

    actions[0].onClick(new MouseEvent("click"));
    expect(command).toHaveBeenCalledTimes(1);
    expect(actions[0].onKeyDown).toBeTypeOf("function");
  });

  it("runs a step once when the slot also binds the props.action handlers", async () => {
    const command = vi.fn();
    const wrapper = mount(USteps, {
      attachTo: document.body,
      props: {
        model: [
          { label: "A", command },
          { label: "B", command },
          { label: "C", command },
        ],
        readonly: false,
      },
      slots: {
        item: ({
          label,
          props,
        }: {
          label: string;
          props: {
            action: {
              onClick: (event: Event) => void;
              onKeyDown: (event: Event) => void;
              tabindex: number;
            };
          };
        }) =>
          h(
            "button",
            {
              tabindex: props.action.tabindex,
              onClick: props.action.onClick,
              onKeydown: props.action.onKeyDown,
            },
            label
          ),
      },
    });
    const buttons = wrapper.findAll("button");

    await buttons[1].trigger("click");
    expect(command).toHaveBeenCalledTimes(1);

    (buttons[0].element as HTMLButtonElement).focus();
    await buttons[0].trigger("keydown", { code: "ArrowRight" });
    expect(document.activeElement).toBe(buttons[1].element);
    wrapper.unmount();
  });

  it("applies item.class and item.style to the step", () => {
    const wrapper = mount(USteps, {
      props: { model: [{ label: "A", class: "mine", style: { color: "red" } }] },
    });
    const step = wrapper.get("li");
    expect(step.classes()).toContain("mine");
    expect((step.element as HTMLElement).style.color).toBe("red");
  });
});

describe("USteps keyboard", () => {
  it("activates the focused step on Space and keeps the page from scrolling", async () => {
    const command = vi.fn();
    const wrapper = mount(USteps, {
      props: { model: [{ label: "A" }, { label: "B", command }], readonly: false },
      attachTo: document.body,
    });
    const link = wrapper.findAll("a")[1].element as HTMLElement;
    link.focus();
    const event = new KeyboardEvent("keydown", { code: "Space", bubbles: true, cancelable: true });
    link.dispatchEvent(event);
    await nextTick();

    expect(command).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(true);
    wrapper.unmount();
  });

  it("keeps one tab stop, on the active step", () => {
    const wrapper = mount(USteps, { props: { model: items, activeStep: 1, readonly: false } });
    expect(tabIndexes(wrapper)).toEqual(["-1", "0", "-1"]);
  });

  it("moves the tab stop with the arrow keys and returns it when focus leaves", async () => {
    const wrapper = mount(USteps, {
      props: { model: items, readonly: false },
      attachTo: document.body,
    });
    const links = wrapper.findAll("a");
    (links[0].element as HTMLElement).focus();
    await links[0].trigger("keydown", { code: "ArrowRight" });
    expect(tabIndexes(wrapper)).toEqual(["-1", "0", "-1"]);

    (links[1].element as HTMLElement).blur();
    await nextTick();
    expect(tabIndexes(wrapper)).toEqual(["0", "-1", "-1"]);
    wrapper.unmount();
  });
});

describe("USteps root attributes, unstyled, dt and pt", () => {
  it("forwards attributes, class and style to the root", () => {
    const wrapper = mount(USteps, {
      props: { model: items },
      attrs: { id: "wizard", "aria-label": "Checkout", class: "mine", style: "width: 10px" },
    });
    const nav = wrapper.get("nav");
    expect(nav.attributes("id")).toBe("wizard");
    expect(nav.attributes("aria-label")).toBe("Checkout");
    expect(nav.classes()).toEqual(expect.arrayContaining(["u-steps", "mine"]));
    expect((nav.element as HTMLElement).style.width).toBe("10px");
  });

  it("drops component classes when unstyled, keeping consumer classes", () => {
    const wrapper = mount(USteps, {
      props: { model: [{ label: "A", class: "mine" }], unstyled: true },
    });
    expect(wrapper.find("[class*='u-steps']").exists()).toBe(false);
    expect(wrapper.get("li").attributes("class")).toBe("mine");
  });

  it("scopes dt overrides to the instance", () => {
    const wrapper = mount(USteps, {
      props: { model: items, dt: { separator: { background: "rgb(1, 2, 3)" } } },
      attachTo: document.body,
    });
    const css = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent)
      .join("");
    expect(css).toContain("--u-steps-separator-background:rgb(1, 2, 3)");
    wrapper.unmount();
  });

  it("applies pt attributes to every section, with the step context", () => {
    const mark = (name: string) => ({ "data-pt": name });
    const wrapper = mount(USteps, {
      props: {
        model: [{ label: "A" }],
        pt: {
          root: mark("root"),
          list: mark("list"),
          item: ({ context }: { context: { index: number; active: boolean } }) => ({
            "data-pt": `item-${context.index}-${context.active}`,
          }),
          itemLink: mark("itemLink"),
          itemNumber: mark("itemNumber"),
          itemLabel: mark("itemLabel"),
        },
      },
    });
    const pt = (selector: string) => wrapper.get(selector).attributes("data-pt");
    expect(pt("nav")).toBe("root");
    expect(pt("ol")).toBe("list");
    expect(pt("li")).toBe("item-0-true");
    expect(pt("a")).toBe("itemLink");
    expect(pt(".u-steps-item-number")).toBe("itemNumber");
    expect(pt(".u-steps-item-label")).toBe("itemLabel");
  });

  it("honours ptOptions when attributes are merged", () => {
    const wrapper = mount(USteps, {
      props: {
        model: items,
        pt: { root: { class: "from-pt" } },
        ptOptions: { mergeSections: true, mergeProps: true },
      },
      attrs: { class: "from-attrs" },
    });
    expect(wrapper.get("nav").classes()).toEqual(
      expect.arrayContaining(["u-steps", "from-pt", "from-attrs"])
    );
  });
});

describe("USteps custom item content", () => {
  type SlotProps = Record<"action" | "label", Record<string, unknown>>;
  const mountSlot = (content: (props: SlotProps) => unknown, extra: Record<string, unknown> = {}) =>
    mount(USteps, {
      props: { model: items, readonly: false, ...extra },
      slots: { item: ({ props }: { props: SlotProps }) => content(props) as never },
      attachTo: document.body,
    });

  it("gives the action an href and the link and label pt attributes", () => {
    const wrapper = mountSlot(({ action, label }) => h("a", action, [h("span", label, "x")]), {
      pt: { itemLink: { "data-pt": "link" }, itemLabel: { "data-pt": "label" } },
    });
    expect(wrapper.get("a").attributes("href")).toBe("#");
    expect(wrapper.get("a").attributes("data-pt")).toBe("link");
    expect(wrapper.get("a span").attributes("data-pt")).toBe("label");
    wrapper.unmount();
  });

  it("keeps non-anchor content in the keyboard order", async () => {
    const wrapper = mountSlot(({ action }) => h("span", action, "step"));
    const spans = wrapper.findAll("li > span");
    (spans[0].element as HTMLElement).focus();
    await spans[0].trigger("keydown", { code: "ArrowRight" });
    expect(document.activeElement).toBe(spans[1].element);
    await spans[1].trigger("keydown", { code: "Enter" });
    expect(wrapper.emitted("update:activeStep")).toEqual([[1]]);
    wrapper.unmount();
  });

  it("keeps Space from scrolling for the custom slot step", async () => {
    const command = vi.fn();
    const wrapper = mountSlot(({ action }) => h("span", action, "step"), {
      model: [{ label: "A" }, { label: "B", command }],
    });
    const span = wrapper.findAll("li > span")[1].element as HTMLElement;
    span.focus();
    const event = new KeyboardEvent("keydown", { code: "Space", bubbles: true, cancelable: true });
    span.dispatchEvent(event);
    await nextTick();
    expect(command).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(true);
    wrapper.unmount();
  });

  it("keeps plain custom slot content interactive without binding props.action", async () => {
    const command = vi.fn();
    const wrapper = mount(USteps, {
      props: {
        model: [{ label: "A" }, { label: "B", command }],
        readonly: false,
      },
      slots: {
        item: ({ label }: { label: string }) => h("span", { class: "plain" }, label),
      },
      attachTo: document.body,
    });
    const lis = wrapper.findAll("li");
    expect(lis[0].attributes("tabindex")).toBe("0");
    expect(lis[1].attributes("tabindex")).toBe("-1");

    (lis[0].element as HTMLElement).focus();
    await lis[0].trigger("keydown", { code: "ArrowRight" });
    expect(document.activeElement).toBe(lis[1].element);

    await lis[1].trigger("keydown", { code: "Enter" });
    expect(command).toHaveBeenCalledTimes(1);
    expect(wrapper.emitted("update:activeStep")).toEqual([[1]]);

    await wrapper.findAll("span.plain")[0].trigger("click");
    expect(wrapper.emitted("update:activeStep")).toEqual([[1], [0]]);
    wrapper.unmount();
  });

  it("leaves arrow keys alone outside the step link even when an input comes first", () => {
    const wrapper = mountSlot(({ action }) => [
      h("input", { tabindex: 0 }),
      h("a", action, "step"),
    ]);
    const input = wrapper.get("input").element;
    input.focus();
    const event = new KeyboardEvent("keydown", {
      code: "ArrowLeft",
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);

    const space = new KeyboardEvent("keydown", {
      code: "Space",
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(space);
    expect(space.defaultPrevented).toBe(false);
    wrapper.unmount();
  });
});
