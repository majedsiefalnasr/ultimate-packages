import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { h } from "vue";
import { USplitter } from "./index";

function mockOffset(el: HTMLElement, width: number): void {
  Object.defineProperty(el, "offsetWidth", { value: width, configurable: true });
}

/** jsdom's `MouseEvent` doesn't accept `pageX`/`pageY` via its constructor init dict — set them directly. */
function mouseEventAt(type: string, pageX: number): MouseEvent {
  const event = new MouseEvent(type, { bubbles: true });
  Object.defineProperty(event, "pageX", { value: pageX, configurable: true });
  Object.defineProperty(event, "pageY", { value: 0, configurable: true });
  return event;
}

describe("USplitter", () => {
  it("renders one panel wrapper per panels entry, with gutters between them", () => {
    const wrapper = mount(USplitter, {
      props: { panels: [{ id: "a" }, { id: "b" }] },
      slots: { default: (slotProps: { item: { id: string } }) => h("span", slotProps.item.id) },
    });
    const panels = wrapper.findAll(".u-splitter-panel");
    const gutters = wrapper.findAll(".u-splitter-gutter");
    expect(panels.length).toBe(2);
    expect(gutters.length).toBe(1);
    expect(panels[0].text()).toBe("a");
    expect(panels[1].text()).toBe("b");
  });

  it("distributes initial panel sizes evenly", () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    const panels = wrapper.findAll(".u-splitter-panel");
    expect((panels[0].element as HTMLElement).style.flexBasis).toContain("50%");
    expect((panels[1].element as HTMLElement).style.flexBasis).toContain("50%");
  });

  it("resizes panels on a mousedown/mousemove/mouseup drag sequence", async () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    mockOffset(wrapper.element as HTMLElement, 400);
    const gutter = wrapper.find(".u-splitter-gutter").element as HTMLElement;

    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    document.dispatchEvent(mouseEventAt("mousemove", 240));
    document.dispatchEvent(mouseEventAt("mouseup", 240));
    await wrapper.vm.$nextTick();

    const panels = wrapper.findAll(".u-splitter-panel");
    expect((panels[0].element as HTMLElement).style.flexBasis).toContain("60%");
  });

  it("clamps resize against each panel's minSize", async () => {
    const wrapper = mount(USplitter, { props: { panels: [{ minSize: 45 }, {}] } });
    mockOffset(wrapper.element as HTMLElement, 400);
    const gutter = wrapper.find(".u-splitter-gutter").element as HTMLElement;

    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    document.dispatchEvent(mouseEventAt("mousemove", 0));
    document.dispatchEvent(mouseEventAt("mouseup", 0));
    await wrapper.vm.$nextTick();

    const panels = wrapper.findAll(".u-splitter-panel");
    expect((panels[0].element as HTMLElement).style.flexBasis).toContain("45%");
  });

  it("resizes on ArrowRight keydown for a horizontal layout, by step", async () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}], step: 10 } });
    mockOffset(wrapper.element as HTMLElement, 400);
    const handle = wrapper.find(".u-splitter-gutter-handle").element as HTMLElement;

    handle.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code: "ArrowRight" }));
    handle.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
    await wrapper.vm.$nextTick();

    const panels = wrapper.findAll(".u-splitter-panel");
    expect((panels[0].element as HTMLElement).style.flexBasis).not.toContain("50%");
  });

  it.each([
    ["ArrowDown", "60%"],
    ["ArrowUp", "40%"],
  ])("moves the vertical gutter with %s", async (code, expected) => {
    const wrapper = mount(USplitter, {
      props: { panels: [{}, {}], layout: "vertical", step: 10 },
    });
    const handle = wrapper.find(".u-splitter-gutter-handle").element as HTMLElement;

    handle.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, code }));
    handle.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
    await wrapper.vm.$nextTick();

    const panel = wrapper.find(".u-splitter-panel").element as HTMLElement;
    expect(panel.style.flexBasis).toContain(expected);
  });

  it("marks the root while a gutter is being dragged", async () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    const gutter = wrapper.find(".u-splitter-gutter").element as HTMLElement;

    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-resizing")).toBe("true");

    document.dispatchEvent(mouseEventAt("mouseup", 200));
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-resizing")).toBeUndefined();
  });

  it("emits resizestart and resizeend around a drag", () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    mockOffset(wrapper.element as HTMLElement, 400);
    const gutter = wrapper.find(".u-splitter-gutter").element as HTMLElement;

    gutter.dispatchEvent(mouseEventAt("mousedown", 200));
    expect(wrapper.emitted("resizestart")).toHaveLength(1);
    document.dispatchEvent(mouseEventAt("mouseup", 200));
    expect(wrapper.emitted("resizeend")).toHaveLength(1);
  });

  it("applies vertical layout class", () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}], layout: "vertical" } });
    expect(wrapper.find(".u-splitter").classes()).toContain("u-splitter-vertical");
  });

  const basisOf = (wrapper: ReturnType<typeof mount>) =>
    wrapper
      .findAll(".u-splitter-panel")
      .map((panel) => parseFloat((panel.element as HTMLElement).style.flexBasis.slice(5)));

  function drag(wrapper: ReturnType<typeof mount>, gutterIndex: number, from: number, to: number) {
    mockOffset(wrapper.element as HTMLElement, 100);
    const gutter = wrapper.findAll(".u-splitter-gutter")[gutterIndex].element as HTMLElement;
    gutter.dispatchEvent(mouseEventAt("mousedown", from));
    document.dispatchEvent(mouseEventAt("mousemove", to));
    document.dispatchEvent(mouseEventAt("mouseup", to));
  }

  it("applies each panel's initial size and follows later size changes", async () => {
    const wrapper = mount(USplitter, { props: { panels: [{ size: 30 }, { size: 70 }] } });
    expect(basisOf(wrapper)).toEqual([30, 70]);
    await wrapper.setProps({ panels: [{ size: 60 }, { size: 40 }] });
    expect(basisOf(wrapper)).toEqual([60, 40]);
  });

  it("keeps the adjacent pair's total when a minimum stops a drag", async () => {
    const panels = [{ size: 30, minSize: 10 }, { size: 30, minSize: 10 }, { size: 40 }];
    const wrapper = mount(USplitter, { props: { panels } });
    drag(wrapper, 0, 0, 80);
    await wrapper.vm.$nextTick();
    expect(basisOf(wrapper)).toEqual([50, 10, 40]);
  });

  it("inverts a horizontal drag in a right-to-left context", async () => {
    const wrapper = mount(USplitter, {
      props: { panels: [{}, {}] },
      attrs: { style: "direction: rtl" },
      attachTo: document.body,
    });
    drag(wrapper, 0, 50, 60);
    await wrapper.vm.$nextTick();
    expect(basisOf(wrapper)).toEqual([40, 60]);
    wrapper.unmount();
  });

  it("emits resize with the new sizes while dragging", () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    drag(wrapper, 0, 50, 60);
    const events = wrapper.emitted("resize") as [{ sizes: number[] }][];
    expect(events).toHaveLength(1);
    expect(events[0][0].sizes).toEqual([60, 40]);
  });

  it("saves the sizes on resize end and restores them on the next mount", async () => {
    sessionStorage.clear();
    const props = { panels: [{}, {}], stateKey: "split" };
    const first = mount(USplitter, { props });
    drag(first, 0, 50, 60);
    expect(sessionStorage.getItem("split")).toBe("[60,40]");

    const second = mount(USplitter, { props });
    await second.vm.$nextTick();
    expect(basisOf(second)).toEqual([60, 40]);
  });

  it("uses localStorage when asked and ignores a saved state that does not fit", async () => {
    localStorage.setItem("split", "[10,20,70]");
    const wrapper = mount(USplitter, {
      props: { panels: [{}, {}], stateKey: "split", stateStorage: "local" },
    });
    expect(basisOf(wrapper)).toEqual([50, 50]);
    drag(wrapper, 0, 50, 70);
    expect(localStorage.getItem("split")).toBe("[70,30]");
    localStorage.clear();
  });

  it("keeps the saved sizes when the configured sizes change", async () => {
    sessionStorage.setItem("split-config", "[80,20]");
    const wrapper = mount(USplitter, {
      props: { panels: [{}, {}], stateKey: "split-config" },
    });
    await wrapper.setProps({ panels: [{ size: 30 }, { size: 70 }] });
    expect(basisOf(wrapper)).toEqual([80, 20]);
    sessionStorage.clear();
  });

  it("applies changed configured sizes without a stateKey", async () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    await wrapper.setProps({ panels: [{ size: 30 }, { size: 70 }] });
    expect(basisOf(wrapper)).toEqual([30, 70]);
  });

  it("restores the saved sizes when the panels arrive after mount", async () => {
    sessionStorage.setItem("split-late", "[70,30]");
    const wrapper = mount(USplitter, { props: { panels: [], stateKey: "split-late" } });
    await wrapper.setProps({ panels: [{}, {}] });
    expect(basisOf(wrapper)).toEqual([70, 30]);
    sessionStorage.clear();
  });

  it("resetState reloads the saved sizes, or the configured ones without any", async () => {
    sessionStorage.setItem("split-reset", "[80,20]");
    const wrapper = mount(USplitter, {
      props: { panels: [{ size: 30 }, { size: 70 }], stateKey: "split-reset" },
    });
    const { resetState } = wrapper.vm as unknown as { resetState(): void };
    await wrapper.vm.$nextTick();
    resetState();
    await wrapper.vm.$nextTick();
    expect(basisOf(wrapper)).toEqual([80, 20]);

    sessionStorage.clear();
    resetState();
    await wrapper.vm.$nextTick();
    expect(basisOf(wrapper)).toEqual([30, 70]);
  });

  it("stops a tap on the gutter from also emitting mouse events", () => {
    const wrapper = mount(USplitter, { props: { panels: [{}, {}] } });
    const event = new Event("touchstart", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "changedTouches", { value: [{ pageX: 0, pageY: 0 }] });
    wrapper.find(".u-splitter-gutter").element.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    wrapper.unmount();
  });

  it("ignores pointer movement when the splitter has no measurable size", () => {
    sessionStorage.clear();
    const wrapper = mount(USplitter, {
      props: { panels: [{}, {}], stateKey: "zero-size" },
    });
    Object.defineProperty(wrapper.element, "offsetWidth", { value: 0, configurable: true });
    const gutter = wrapper.find(".u-splitter-gutter").element;
    gutter.dispatchEvent(mouseEventAt("mousedown", 0));
    document.dispatchEvent(mouseEventAt("mousemove", 0));
    document.dispatchEvent(mouseEventAt("mouseup", 0));
    expect(basisOf(wrapper)).toEqual([50, 50]);
    expect(sessionStorage.getItem("zero-size")).toBe("[50,50]");
    sessionStorage.clear();
  });

  it("puts each panel's attrs on its wrapper and marks a panel holding a splitter", () => {
    const seenContexts: { index: number; nested: boolean }[] = [];
    const panels = [{ attrs: { class: "side", id: "nav", style: "color: red" } }, {}];
    const wrapper = mount(USplitter, {
      props: {
        panels,
        pt: {
          panel: ({ context }: { context: { index: number; nested: boolean } }) => {
            seenContexts.push(context);
            return {};
          },
        },
      },
      slots: {
        default: ({ index }: { index: number }) =>
          index === 1 ? h(USplitter, { panels: [{}, {}] }) : "text",
      },
    });
    const [first, second] = wrapper.element.querySelectorAll(":scope > .u-splitter-panel");
    expect(first.id).toBe("nav");
    expect(first.classList).toContain("side");
    expect((first as HTMLElement).style.color).toBe("red");
    expect((first as HTMLElement).style.flexBasis).toContain("50%");
    expect(first.classList).not.toContain("u-splitter-panel-nested");
    expect(second.classList).toContain("u-splitter-panel-nested");
    expect(seenContexts.slice(0, 2)).toEqual([
      { index: 0, nested: false },
      { index: 1, nested: true },
    ]);
  });

  it("does not mark a panel whose splitter sits inside a wrapper element, as in PrimeVue", () => {
    const wrapper = mount(USplitter, {
      props: { panels: [{}, {}] },
      slots: {
        default: ({ index }: { index: number }) =>
          index === 0 ? h("div", [h(USplitter, { panels: [{}, {}] })]) : "text",
      },
    });
    const [first] = wrapper.element.querySelectorAll(":scope > .u-splitter-panel");
    expect(first.querySelector(".u-splitter")).not.toBeNull();
    expect(first.classList).not.toContain("u-splitter-panel-nested");
  });

  it("applies pt sections, ptOptions and fallthrough attrs", () => {
    const wrapper = mount(USplitter, {
      props: {
        panels: [{}, {}],
        pt: {
          root: { "data-r": "1" },
          panel: { "data-p1": "1" },
          gutter: { "data-g": "1" },
          gutterHandle: { "aria-label": "Resize" },
        },
        ptOptions: {
          mergeProps: (...all: (Record<string, unknown> | undefined)[]) =>
            Object.assign({ "data-merged": "yes" }, ...all),
        },
      },
      attrs: { id: "main" },
    });
    expect(wrapper.attributes("id")).toBe("main");
    expect(wrapper.attributes("data-r")).toBe("1");
    expect(wrapper.attributes("data-merged")).toBe("yes");
    expect(wrapper.find(".u-splitter-panel").attributes("data-p1")).toBe("1");
    expect(wrapper.find(".u-splitter-gutter").attributes("data-g")).toBe("1");
    expect(wrapper.find(".u-splitter-gutter-handle").attributes("aria-label")).toBe("Resize");
  });

  it("drops its classes when unstyled and scopes dt tokens to the instance", async () => {
    const plain = mount(USplitter, { props: { panels: [{}, {}], unstyled: true } });
    expect(plain.element.querySelectorAll("[class]")).toHaveLength(0);

    const themed = mount(USplitter, {
      props: { panels: [{}, {}], dt: { background: "red" } },
      attachTo: document.body,
    });
    await themed.vm.$nextTick();
    expect(themed.element.getAttributeNames().some((name: string) => name.startsWith("pc"))).toBe(
      true
    );
    themed.unmount();
  });
});
