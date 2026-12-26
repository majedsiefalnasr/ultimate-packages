import { afterEach, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, inject, nextTick } from "vue";
import { Theme } from "@ultimate/uix-styled";
import { UButton } from "../button";
import { UInputText } from "../input-text";
import { UTextarea } from "../textarea";
import { UFluid } from "./index";

afterEach(() => {
  document.body.innerHTML = "";
  document.head.querySelectorAll("style").forEach((style) => style.remove());
});

const controls = { components: { UFluid, UButton, UInputText, UTextarea } };

describe("UFluid", () => {
  it("row 1: renders a u-fluid root around the default slot", () => {
    const wrapper = mount(UFluid, { slots: { default: "<span>content</span>" } });
    expect(wrapper.element.tagName).toBe("DIV");
    expect(wrapper.classes()).toEqual(["u-fluid"]);
    expect(wrapper.find("span").text()).toBe("content");
  });

  describe("row 2: ambient fluid", () => {
    it("makes descendant controls fluid and leaves outside controls alone", () => {
      const wrapper = mount({
        ...controls,
        template: `
          <div>
            <UFluid>
              <section><UInputText id="in" /></section>
              <UTextarea id="in-area" />
              <UButton id="in-button" label="Save" />
            </UFluid>
            <UInputText id="out" />
            <UTextarea id="out-area" />
            <UButton id="out-button" label="Save" />
          </div>
        `,
      });
      expect(wrapper.find("#in").classes()).toContain("u-inputtext-fluid");
      expect(wrapper.find("#in-area").classes()).toContain("u-textarea-fluid");
      expect(wrapper.find("#in-button").classes()).toContain("u-button-fluid");
      expect(wrapper.find("#out").classes()).not.toContain("u-inputtext-fluid");
      expect(wrapper.find("#out-area").classes()).not.toContain("u-textarea-fluid");
      expect(wrapper.find("#out-button").classes()).not.toContain("u-button-fluid");
    });

    it("lets a control opt out with fluid set to false", () => {
      const wrapper = mount({
        ...controls,
        template: `
          <UFluid>
            <UInputText id="input" :fluid="false" />
            <UButton id="button" label="Save" :fluid="false" />
          </UFluid>
        `,
      });
      expect(wrapper.find("#input").classes()).not.toContain("u-inputtext-fluid");
      expect(wrapper.find("#button").classes()).not.toContain("u-button-fluid");
    });

    it("still applies when the wrapper is unstyled", () => {
      const wrapper = mount({
        ...controls,
        template: `<UFluid unstyled><UInputText id="input" /></UFluid>`,
      });
      expect(wrapper.find("#input").classes()).toContain("u-inputtext-fluid");
    });
  });

  it("row 3: class, style and native attributes reach the root", () => {
    const wrapper = mount(UFluid, {
      attrs: { class: "mine", style: "width: 10rem", id: "f1", "aria-label": "Form" },
    });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["mine", "u-fluid"]));
    expect((wrapper.element as HTMLElement).style.width).toBe("10rem");
    expect(wrapper.attributes("id")).toBe("f1");
    expect(wrapper.attributes("aria-label")).toBe("Form");
  });

  it("row 4: pt reaches the root", () => {
    const wrapper = mount(UFluid, {
      props: {
        pt: { root: { "data-r": "1", class: "extra" } },
      },
    });
    expect(wrapper.attributes("data-r")).toBe("1");
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["extra", "u-fluid"]));
    expect(wrapper.attributes("data-pc-name")).toBe("fluid");
    expect(wrapper.attributes("data-pc-section")).toBe("root");
  });

  it("row 5: a custom ptOptions merger changes the rendered root attributes", async () => {
    const wrapper = mount(UFluid, { props: { pt: { root: { "data-part": "root" } } } });
    expect(wrapper.attributes("data-merged")).toBeUndefined();

    await wrapper.setProps({
      ptOptions: {
        mergeProps: (_global: unknown, self: unknown, datasets: unknown) => ({
          ...(self as object),
          ...(datasets as object),
          "data-merged": "yes",
        }),
      },
    });
    expect(wrapper.attributes("data-merged")).toBe("yes");
    expect(wrapper.attributes("data-part")).toBe("root");
  });

  it("row 4: the wrapper is the parent instance of projected content", () => {
    let parent: unknown;
    const Probe = defineComponent({
      setup() {
        parent = inject("$parentInstance", undefined);
        return () => null;
      },
    });
    const wrapper = mount({
      components: { UFluid, Probe },
      template: `<UFluid><Probe /></UFluid>`,
    });
    const fluid = wrapper.findComponent(UFluid);
    expect((parent as { $el: Element }).$el).toBe(fluid.element);
  });

  it("row 6: unstyled drops the u-fluid class and keeps pt and attributes", () => {
    const wrapper = mount(UFluid, {
      props: { unstyled: true, pt: { root: { class: "extra" } } },
      attrs: { id: "f1" },
      slots: { default: "content" },
    });
    expect(wrapper.classes()).toEqual(["extra"]);
    expect(wrapper.attributes("id")).toBe("f1");
    expect(wrapper.text()).toBe("content");
  });

  it("row 7: dt variables are scoped to the instance and follow changes", async () => {
    Theme.setTheme({
      preset: {},
      options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
    });
    const wrapper = mount(UFluid, {
      props: { dt: { gap: "1rem" } },
      attachTo: document.body,
    });
    const attr = wrapper.element.getAttributeNames().find((name: string) => /^pc\d*/.test(name));
    expect(attr).toBeDefined();
    const css = () => [...document.head.querySelectorAll("style")].map((s) => s.textContent).join();
    expect(css()).toContain(`[${attr}]{--u-fluid-gap:1rem;}`);

    await wrapper.setProps({ dt: { gap: "2rem" } });
    await nextTick();
    expect(css()).toContain(`[${attr}]{--u-fluid-gap:2rem;}`);

    await wrapper.setProps({ dt: undefined });
    expect(css()).not.toContain("--u-fluid-gap");
    wrapper.unmount();
  });
});
