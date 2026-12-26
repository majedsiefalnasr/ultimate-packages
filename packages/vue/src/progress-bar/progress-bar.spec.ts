import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { UProgressBar } from "./index";

describe("UProgressBar", () => {
  it("renders a determinate bar with the value width and label text", () => {
    const wrapper = mount(UProgressBar, { props: { value: 42 } });
    const value = wrapper.find(".u-progress-bar-value");
    expect(value.attributes("style")).toContain("width: 42%");
    expect(wrapper.find(".u-progress-bar-label").text()).toBe("42%");
  });

  it("hides the label when showValue is false", () => {
    const wrapper = mount(UProgressBar, { props: { value: 50, showValue: false } });
    expect(wrapper.find(".u-progress-bar-label").exists()).toBe(false);
  });

  it("renders indeterminate mode without a value/label", () => {
    const wrapper = mount(UProgressBar, { props: { mode: "indeterminate" } });
    expect(wrapper.find(".u-progress-bar-label").exists()).toBe(false);
    expect(wrapper.find(".u-progress-bar").classes()).toContain("u-progress-bar-indeterminate");
  });

  it("sets role=progressbar and aria-valuenow in determinate mode", () => {
    const wrapper = mount(UProgressBar, { props: { value: 75 } });
    const root = wrapper.find(".u-progress-bar");
    expect(root.attributes("role")).toBe("progressbar");
    expect(root.attributes("aria-valuenow")).toBe("75");
  });

  it("appends a custom unit to the value label", () => {
    const wrapper = mount(UProgressBar, { props: { value: 3, unit: " MB" } });
    expect(wrapper.find(".u-progress-bar-label").text()).toBe("3 MB");
  });
});

describe("UProgressBar Prime parity", () => {
  const root = (wrapper: ReturnType<typeof mount>) => wrapper.find('[role="progressbar"]');

  it("has no default value: no label and no aria-valuenow", () => {
    const wrapper = mount(UProgressBar);
    expect(wrapper.find(".u-progress-bar-label").exists()).toBe(false);
    expect(root(wrapper).attributes("aria-valuenow")).toBeUndefined();
  });

  it.each([0, null])("hides the label for value %s", (value) => {
    const wrapper = mount(UProgressBar, { props: { value }, slots: { default: "custom" } });
    expect(wrapper.find(".u-progress-bar-label").exists()).toBe(false);
  });

  it("keeps aria-valuenow in indeterminate mode when a value is given", () => {
    const wrapper = mount(UProgressBar, { props: { mode: "indeterminate", value: 30 } });
    expect(root(wrapper).attributes("aria-valuenow")).toBe("30");
    expect(root(wrapper).attributes("aria-valuemin")).toBe("0");
    expect(root(wrapper).attributes("aria-valuemax")).toBe("100");
  });

  it("replaces the label with the default slot", () => {
    const wrapper = mount(UProgressBar, { props: { value: 20 }, slots: { default: "custom" } });
    expect(wrapper.find(".u-progress-bar-label").text()).toBe("custom");
  });

  it("keeps class, style, id and native attributes on the root", () => {
    const wrapper = mount(UProgressBar, {
      attrs: { id: "upload", class: "mine", style: "height: 4px", "aria-label": "Upload" },
    });
    const el = root(wrapper).element as HTMLElement;
    expect(el.id).toBe("upload");
    expect(el.classList.contains("mine")).toBe(true);
    expect(el.classList.contains("u-progress-bar")).toBe(true);
    expect(el.style.height).toBe("4px");
    expect(el.getAttribute("aria-label")).toBe("Upload");
  });

  it("applies pt sections, also with ptOptions set", () => {
    const wrapper = mount(UProgressBar, {
      props: {
        value: 50,
        pt: { root: { "data-r": "1" }, value: { "data-v": "1" }, label: { class: "lbl" } },
      },
    });
    expect(root(wrapper).attributes("data-r")).toBe("1");
    expect(wrapper.find(".u-progress-bar-value").attributes("data-v")).toBe("1");
    expect(wrapper.find(".u-progress-bar-label").classes()).toContain("lbl");

    const replaced = mount(UProgressBar, {
      props: { value: 50, pt: { value: { class: "only" } }, ptOptions: { mergeProps: false } },
    });
    expect(replaced.find(".only").exists()).toBe(true);
  });

  it("drops its classes when unstyled", () => {
    const wrapper = mount(UProgressBar, { props: { value: 50, unstyled: true } });
    expect(root(wrapper).attributes("class") ?? "").toBe("");
    expect(root(wrapper).element.firstElementChild?.getAttribute("class") ?? "").toBe("");
  });

  it("applies a per-instance dt as a scoped style and removes it on unmount", async () => {
    const wrapper = mount(UProgressBar, {
      props: { dt: { value: { background: "rgb(1, 2, 3)" } } },
      attachTo: document.body,
    });
    const scoped = () =>
      Array.from(document.head.querySelectorAll("style")).some((s) =>
        s.textContent?.includes("rgb(1, 2, 3)")
      );
    expect(scoped()).toBe(true);
    wrapper.unmount();
    expect(scoped()).toBe(false);
  });
});
