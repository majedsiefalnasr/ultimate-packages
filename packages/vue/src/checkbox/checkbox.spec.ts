import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { UCheckbox } from "./index";

describe("UCheckbox — controlled (v-model)", () => {
  it("renders a native input[type=checkbox] plus a decorative box", () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: false, binary: true } });
    expect(wrapper.find('input[type="checkbox"]').exists()).toBe(true);
    expect(wrapper.find(".u-checkbox-box").exists()).toBe(true);
  });

  it("binary mode: checked reflects modelValue === trueValue", () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: true, binary: true } });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });

  it("binary mode: emits update:modelValue with trueValue/falseValue on change", async () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: false, binary: true } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([true]);
  });

  it("does not manage its own checked state when controlled — reflects the prop only", async () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: false, binary: true } });
    await wrapper.setProps({ modelValue: true });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });
});

describe("UCheckbox — uncontrolled (defaultValue)", () => {
  it("initializes checked state from defaultValue when modelValue is absent", () => {
    const wrapper = mount(UCheckbox, { props: { defaultValue: true, binary: true } });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });
});

describe("UCheckbox — indeterminate (real, verified prop; opposite finding from React's Checkbox)", () => {
  it("renders MinusIcon and sets the native input's indeterminate DOM property when indeterminate", () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: false, binary: true, indeterminate: true },
    });
    expect((wrapper.find("input").element as HTMLInputElement).indeterminate).toBe(true);
    expect(wrapper.findComponent({ name: "UMinusIcon" }).exists()).toBe(true);
  });

  it("clears indeterminate and emits update:indeterminate on change", async () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: false, binary: true, indeterminate: true },
    });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:indeterminate")?.[0]).toEqual([false]);
  });
});

describe("UCheckbox — binary: false (array-membership mode, no PrimeReact equivalent)", () => {
  it("checked reflects whether the checkbox's value is a member of the modelValue array", () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: ["a", "b"], value: "a" } });
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });

  it("checking adds the value to the array, unchecking removes it", async () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: ["a"], value: "b" } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["a", "b"]]);
  });
});

describe("UCheckbox — accessibility", () => {
  it("aria-invalid reflects the invalid prop", () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: false, binary: true, invalid: true } });
    expect(wrapper.find("input").attributes("aria-invalid")).toBe("true");
  });

  it("disabled/readonly/required/name/tabindex pass through to the native input", () => {
    const wrapper = mount(UCheckbox, {
      props: {
        modelValue: false,
        binary: true,
        disabled: true,
        readonly: true,
        required: true,
        name: "agree",
        tabindex: 5,
      },
    });
    const input = wrapper.find("input");
    expect(input.attributes("disabled")).toBeDefined();
    expect(input.attributes("readonly")).toBeDefined();
    expect(input.attributes("required")).toBeDefined();
    expect(input.attributes("name")).toBe("agree");
    expect(input.attributes("tabindex")).toBe("5");
  });
});

describe("UCheckbox — PrimeVue parity", () => {
  const input = (wrapper: ReturnType<typeof mount>) =>
    wrapper.find("input").element as HTMLInputElement;

  it("emits focus and blur from the input", async () => {
    const wrapper = mount(UCheckbox, { props: { binary: true } });
    await wrapper.find("input").trigger("focus");
    await wrapper.find("input").trigger("blur");
    expect(wrapper.emitted("focus")).toHaveLength(1);
    expect(wrapper.emitted("blur")).toHaveLength(1);
  });

  it("restores the native state after a read-only click", async () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: false, binary: true, readonly: true },
      attachTo: document.body,
    });
    input(wrapper).click();
    await nextTick();
    expect(input(wrapper).checked).toBe(false);
    expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    expect(wrapper.emitted("change")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps the mixed state after a read-only click", async () => {
    const wrapper = mount(UCheckbox, {
      props: { binary: true, indeterminate: true, readonly: true },
      attachTo: document.body,
    });
    input(wrapper).click();
    await nextTick();
    expect(input(wrapper).indeterminate).toBe(true);
    expect(input(wrapper).checked).toBe(false);
    wrapper.unmount();
  });

  it("matches array values by equality, not by reference", async () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: [{ id: 1 }, { id: 2 }], value: { id: 1 } },
    });
    expect(input(wrapper).checked).toBe(true);
    await wrapper.find("input").setValue(false);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([[{ id: 2 }]]);
  });

  it("starts a new array when the array-mode model is empty", async () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: null, value: "a" } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([["a"]]);
  });

  it("emits value-change and change with the event", async () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: false, binary: true } });
    await wrapper.find("input").setValue(true);
    expect(wrapper.emitted("value-change")?.[0]).toEqual([true]);
    expect(wrapper.emitted("change")?.[0][0]).toBeInstanceOf(Event);
  });

  it("marks the state classes", () => {
    const wrapper = mount(UCheckbox, {
      props: {
        modelValue: true,
        binary: true,
        disabled: true,
        invalid: true,
        variant: "filled",
        size: "small",
      },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "u-checkbox",
        "u-component",
        "u-checkbox-checked",
        "p-disabled",
        "p-invalid",
        "p-variant-filled",
        "u-checkbox-sm",
        "u-inputfield-sm",
      ])
    );
  });

  it("puts the large size classes on the root", () => {
    const wrapper = mount(UCheckbox, { props: { binary: true, size: "large" } });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(["u-checkbox-lg", "u-inputfield-lg"]));
  });

  it("sets the data-p attributes", () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: true, binary: true, disabled: true, invalid: true, size: "large" },
    });
    expect(wrapper.attributes("data-p-checked")).toBe("true");
    expect(wrapper.attributes("data-p-disabled")).toBe("true");
    expect(wrapper.attributes("data-p-indeterminate")).toBeUndefined();
    for (const selector of [".u-checkbox-box", "svg"]) {
      expect(wrapper.find(selector).attributes("data-p")).toBe("invalid checked disabled large");
    }
    expect(wrapper.attributes("data-p")).toBe("invalid checked disabled large");
  });

  it("sets data-p-indeterminate while indeterminate", () => {
    const wrapper = mount(UCheckbox, { props: { binary: true, indeterminate: true } });
    expect(wrapper.attributes("data-p-indeterminate")).toBe("true");
  });

  it("hides the default icons from assistive technology", () => {
    const wrapper = mount(UCheckbox, { props: { modelValue: true, binary: true } });
    expect(wrapper.find("svg").attributes("aria-hidden")).toBe("true");
  });

  it("passes the state to the icon slot", () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: true, binary: true },
      slots: {
        icon: `<template #icon="slot"><i :class="slot.class" :data-state="slot.checked + ':' + slot.indeterminate" :data-slot-p="slot.dataP" /></template>`,
      },
    });
    const icon = wrapper.find("i");
    expect(icon.classes()).toContain("u-checkbox-icon");
    expect(icon.attributes("data-state")).toBe("true:false");
    expect(icon.attributes("data-slot-p")).toBe("checked");
    expect(wrapper.find("svg").exists()).toBe(false);
  });

  it("applies pass-through sections with the checked context", () => {
    const wrapper = mount(UCheckbox, {
      props: {
        modelValue: true,
        binary: true,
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
    expect(wrapper.attributes("data-pc-name")).toBe("checkbox");
    expect(wrapper.find("input").attributes("data-slot")).toBe("input");
    expect(wrapper.find(".u-checkbox-box").attributes("data-slot")).toBe("box-true-false");
    expect(wrapper.find("svg").attributes("data-slot")).toBe("icon");
  });

  it("puts fall-through attributes on the root only", () => {
    const wrapper = mount(UCheckbox, {
      props: { binary: true },
      attrs: { "data-testid": "accept", class: "own" },
    });
    expect(wrapper.attributes("data-testid")).toBe("accept");
    expect(wrapper.classes()).toContain("own");
    expect(wrapper.find("input").attributes("data-testid")).toBeUndefined();
  });

  it("renders no Ultimate classes when unstyled", () => {
    const wrapper = mount(UCheckbox, {
      props: { modelValue: true, binary: true, unstyled: true },
    });
    expect(wrapper.html()).not.toContain("u-checkbox");
  });

  it("registers the shared checkbox styles", () => {
    mount(UCheckbox, { props: { binary: true }, attachTo: document.body });
    const css = Array.from(document.querySelectorAll("style"))
      .map((style) => style.textContent)
      .join("");
    expect(css).toContain(".u-checkbox-box");
  });
});
