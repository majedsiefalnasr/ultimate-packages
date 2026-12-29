import { afterEach, describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { UScrollPanel } from "./index";

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe("UScrollPanel Phase 4 gap rows", () => {
  afterEach(() => vi.restoreAllMocks());

  it("points both scrollbars at the content element (row 4)", () => {
    const wrapper = mount(UScrollPanel);
    const id = wrapper.find(".u-scroll-panel-content").attributes("id");

    expect(id).toBeTruthy();
    for (const bar of wrapper.findAll('[role="scrollbar"]')) {
      expect(bar.attributes("aria-controls")).toBe(id);
    }
  });

  it("sizes a bordered max-height root from its content (row 7)", () => {
    const computed = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((element) => {
      if (element.classList.contains("u-scroll-panel")) {
        return {
          maxHeight: "100px",
          paddingTop: "0px",
          paddingBottom: "0px",
          borderTopWidth: "1px",
          borderBottomWidth: "1px",
        } as CSSStyleDeclaration;
      }
      if (element.classList.contains("u-scroll-panel-bar-x")) {
        return { height: "5px" } as CSSStyleDeclaration;
      }
      return computed(element);
    });
    vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (
      this: HTMLElement
    ) {
      if (this.classList.contains("u-scroll-panel-content")) return 40;
      return this.classList.contains("u-scroll-panel") ? 7 : 0;
    });
    const wrapper = mount(UScrollPanel);

    expect((wrapper.element as HTMLElement).style.height).toBe("42px");
  });

  it("puts fallthrough attributes and listeners on the root (row 9)", async () => {
    const onClick = vi.fn();
    const wrapper = mount(UScrollPanel, {
      attrs: {
        id: "panel",
        class: "extra",
        style: "width: 10px;",
        "aria-label": "Log",
        "data-testid": "root",
        onClick,
      },
    });
    await wrapper.trigger("click");

    expect(wrapper.attributes("id")).toBe("panel");
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["u-scroll-panel", "extra"]));
    expect(wrapper.attributes("style")).toContain("width: 10px");
    expect(wrapper.attributes("aria-label")).toBe("Log");
    expect(wrapper.attributes("data-testid")).toBe("root");
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies pt to the root and every PrimeVue-named part (row 11)", () => {
    const wrapper = mount(UScrollPanel, {
      props: {
        pt: {
          root: { "data-pt": "root" },
          contentContainer: { "data-pt": "contentContainer" },
          content: { "data-pt": "content" },
          barx: { "data-pt": "barx" },
          bary: { "data-pt": "bary" },
        },
      },
    });
    const part = (selector: string) => wrapper.find(selector).attributes("data-pt");

    expect(wrapper.attributes("data-pt")).toBe("root");
    expect(part(".u-scroll-panel-content-container")).toBe("contentContainer");
    expect(part(".u-scroll-panel-content")).toBe("content");
    expect(part(".u-scroll-panel-bar-x")).toBe("barx");
    expect(part(".u-scroll-panel-bar-y")).toBe("bary");
  });

  it("honours ptOptions when merging the instance pt (row 11a)", () => {
    const wrapper = mount(UScrollPanel, {
      props: {
        pt: { content: { "data-pt": "content" } },
        ptOptions: {
          mergeProps: (...sections: unknown[]) => ({
            ...Object.assign({}, ...sections),
            "data-merged": "yes",
          }),
        },
      },
    });
    const content = wrapper.find(".u-scroll-panel-content");

    expect(content.attributes("data-pt")).toBe("content");
    expect(content.attributes("data-merged")).toBe("yes");
  });

  it("adds no component or state classes when unstyled (row 12)", async () => {
    const wrapper = mount(UScrollPanel, { props: { unstyled: true }, attachTo: document.body });
    await nextFrame();
    const bar = wrapper.findAll('[role="scrollbar"]')[1]!;
    await bar.trigger("mousedown");

    expect(wrapper.html()).not.toContain("u-scroll-panel-bar");
    expect(wrapper.find("[class*='u-scroll-panel']").exists()).toBe(false);
    expect(document.body.className).not.toContain("u-scroll-panel");
    // PrimeVue sets the state attribute even when unstyled (row 12).
    expect(bar.element.getAttribute("data-p-scrollpanel-grabbed")).toBe("true");
    expect(document.body.getAttribute("data-p-scrollpanel-grabbed")).toBe("true");
    document.dispatchEvent(new MouseEvent("mouseup"));
    expect(bar.element.getAttribute("data-p-scrollpanel-grabbed")).toBe("false");
    expect(document.body.getAttribute("data-p-scrollpanel-grabbed")).toBe("false");
    wrapper.unmount();
  });

  it("scopes per-instance dt tokens to the root (row 12a)", () => {
    const wrapper = mount(UScrollPanel, {
      props: { dt: { bar: { size: "21px" } } },
      attachTo: document.body,
    });
    const attr = Object.keys(wrapper.attributes()).find((name) => name.startsWith("pc"));
    const css = Array.from(document.querySelectorAll("style"), (style) => style.textContent).join();

    expect(attr).toBeTruthy();
    expect(css).toContain(`[${attr}]`);
    expect(css).toContain("21px");
    wrapper.unmount();
  });
});
