import { describe, it, expect } from "vitest";
import { defineComponent } from "vue";
import { mount } from "@vue/test-utils";
import { Theme } from "@ultimate/uix-styled";
import { URadioButton } from "./index";

describe("URadioButton — controlled (v-model)", () => {
  it("renders a native input[type=radio] plus a decorative box", () => {
    const wrapper = mount(URadioButton, { props: { modelValue: null, value: "a" } });
    expect(wrapper.find('input[type="radio"]').exists()).toBe(true);
    expect(wrapper.find(".u-radio-button-box").exists()).toBe(true);
  });

  it("checked reflects modelValue === value", () => {
    const wrapper = mount(URadioButton, { props: { modelValue: "a", value: "a" } });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });

  it("emits update:modelValue with this radio's value on change", async () => {
    const wrapper = mount(URadioButton, { props: { modelValue: null, value: "a" } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["a"]);
  });

  it("does not manage its own checked state when controlled — reflects the prop only", async () => {
    const wrapper = mount(URadioButton, { props: { modelValue: null, value: "a" } });
    await wrapper.setProps({ modelValue: "a" });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });
});

describe("URadioButton — binary mode", () => {
  it("binary mode: checked reflects modelValue truthiness, not value matching", () => {
    const wrapper = mount(URadioButton, { props: { modelValue: true, binary: true } });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });

  it("binary mode: emits update:modelValue with the inverted boolean on change", async () => {
    const wrapper = mount(URadioButton, { props: { modelValue: false, binary: true } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([true]);
  });
});

describe("URadioButton — accessibility and pass-through", () => {
  it("aria-invalid reflects the invalid prop", () => {
    const wrapper = mount(URadioButton, { props: { modelValue: null, value: "a", invalid: true } });
    expect(wrapper.find("input").attributes("aria-invalid")).toBe("true");
  });

  it("disabled/readonly/required/name/tabindex pass through to the native input", () => {
    const wrapper = mount(URadioButton, {
      props: {
        modelValue: null,
        value: "a",
        disabled: true,
        readonly: true,
        required: true,
        name: "group",
        tabindex: 5,
      },
    });
    const input = wrapper.find("input");
    expect(input.attributes("disabled")).toBeDefined();
    expect(input.attributes("readonly")).toBeDefined();
    expect(input.attributes("required")).toBeDefined();
    expect(input.attributes("name")).toBe("group");
    expect(input.attributes("tabindex")).toBe("5");
  });

  it("disabled prevents onChange from emitting", async () => {
    const wrapper = mount(URadioButton, {
      props: { modelValue: null, value: "a", disabled: true },
    });
    await wrapper.find("input").trigger("change");
    expect(wrapper.emitted("update:modelValue")).toBeFalsy();
  });

  it("emits focus/blur events", async () => {
    const wrapper = mount(URadioButton, { props: { modelValue: null, value: "a" } });
    await wrapper.find("input").trigger("focus");
    await wrapper.find("input").trigger("blur");
    expect(wrapper.emitted("focus")).toBeTruthy();
    expect(wrapper.emitted("blur")).toBeTruthy();
  });
});

describe("URadioButton — focus, pass-through, unstyled and dt", () => {
  const base = { modelValue: "a", value: "a" };

  it("focuses the native input through focus()", () => {
    const wrapper = mount(URadioButton, { props: base, attachTo: document.body });
    (wrapper.vm as unknown as { focus: () => void }).focus();
    expect(document.activeElement).toBe(wrapper.find("input").element);
    wrapper.unmount();
  });

  it("applies pass-through sections with the checked context", () => {
    const wrapper = mount(URadioButton, {
      props: {
        ...base,
        pt: {
          root: { "data-slot": "root" },
          input: { "data-slot": "input" },
          box: ({ context }: { context: { checked: boolean; disabled: boolean } }) => ({
            "data-slot": `box-${context.checked}-${context.disabled}`,
          }),
          icon: { "data-slot": "icon" },
        },
      },
    });
    expect(wrapper.attributes("data-slot")).toBe("root");
    expect(wrapper.attributes("data-pc-name")).toBe("radiobutton");
    expect(wrapper.find("input").attributes("data-slot")).toBe("input");
    expect(wrapper.find(".u-radio-button-box").attributes("data-slot")).toBe("box-true-false");
    expect(wrapper.find(".u-radio-button-icon").attributes("data-slot")).toBe("icon");
  });

  it("puts fall-through attributes on the root only", () => {
    const wrapper = mount(URadioButton, {
      props: base,
      attrs: { "data-testid": "accept", class: "own" },
    });
    expect(wrapper.attributes("data-testid")).toBe("accept");
    expect(wrapper.classes()).toContain("own");
    expect(wrapper.find("input").attributes("data-testid")).toBeUndefined();
  });

  it("renders no Ultimate classes when unstyled", () => {
    const wrapper = mount(URadioButton, { props: { ...base, unstyled: true } });
    expect(wrapper.html()).not.toContain("u-radio-button");
  });

  it("applies the size and variant classes", () => {
    const wrapper = mount(URadioButton, { props: { ...base, size: "small", variant: "filled" } });
    expect(wrapper.classes()).toContain("u-radio-button-sm");
    expect(wrapper.classes()).toContain("p-variant-filled");
  });

  it("registers the shared radiobutton styles", () => {
    mount(URadioButton, { props: base, attachTo: document.body });
    const css = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent)
      .join("");
    expect(css).toContain(".u-radio-button-sm");
  });

  it("scopes the dt tokens to the instance", () => {
    Theme.setTheme({
      preset: { components: { radiobutton: { width: "1rem" } } },
      options: { prefix: "u", darkModeSelector: "system", cssLayer: false },
    });
    mount(URadioButton, { props: { ...base, dt: { width: "3rem" } }, attachTo: document.body });
    const css = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent)
      .join("");
    expect(css).toContain("--u-radiobutton-width:3rem");
  });
});

describe("URadioButton — sibling checked state", () => {
  async function clickBoth(template: string) {
    const Host = defineComponent({ components: { URadioButton }, template });
    const wrapper = mount(Host, { attachTo: document.body });
    const inputs = wrapper.findAll("input");
    await inputs[0].setValue(true);
    await inputs[1].setValue(true);
    const checked = wrapper
      .findAll(".u-radio-button")
      .map((radio) => radio.classes().includes("u-radio-button-checked"));
    wrapper.unmount();
    return checked;
  }

  it("drops the checked state on a sibling with the same name and no binding", async () => {
    expect(
      await clickBoth(
        `<div><URadioButton name="g" value="a" /><URadioButton name="g" value="b" /></div>`
      )
    ).toEqual([false, true]);
  });

  it("leaves radios with the same name in another form alone", async () => {
    expect(
      await clickBoth(
        `<div><form><URadioButton name="g" value="a" /></form><form><URadioButton name="g" value="b" /></form></div>`
      )
    ).toEqual([true, true]);
  });

  it("leaves radios with a different name alone", async () => {
    expect(
      await clickBoth(
        `<div><URadioButton name="g1" value="a" /><URadioButton name="g2" value="b" /></div>`
      )
    ).toEqual([true, true]);
  });
});
