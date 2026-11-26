import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { UCheckbox } from "../checkbox";
import { UCheckboxGroup } from "./index";

function mountGroup(attributes = "", initial: string[] = ["a"]) {
  return mount(
    defineComponent({
      components: { UCheckbox, UCheckboxGroup },
      setup() {
        return { selected: ref(initial) };
      },
      template: `
        <UCheckboxGroup v-model="selected" ${attributes}>
          <UCheckbox value="a" />
          <UCheckbox value="b" />
        </UCheckboxGroup>`,
    }),
    { attachTo: document.body }
  );
}

const inputs = (wrapper: ReturnType<typeof mountGroup>) =>
  wrapper.findAll("input").map((input) => input.element as HTMLInputElement);

describe("UCheckboxGroup", () => {
  it("renders its slot inside the group root", () => {
    const wrapper = mountGroup();
    const root = wrapper.find(".u-checkbox-group");
    expect(root.classes()).toContain("u-component");
    expect(root.findAll("input")).toHaveLength(2);
    wrapper.unmount();
  });

  it("checks the children whose value is in the group value", () => {
    const wrapper = mountGroup();
    expect(inputs(wrapper).map((input) => input.checked)).toEqual([true, false]);
    wrapper.unmount();
  });

  it("writes child changes to the group value", async () => {
    const wrapper = mountGroup();
    await wrapper.findAll("input")[1].setValue(true);
    expect(wrapper.vm.selected).toEqual(["a", "b"]);
    await wrapper.findAll("input")[0].setValue(false);
    expect(wrapper.vm.selected).toEqual(["b"]);
    const group = wrapper.findComponent(UCheckboxGroup);
    expect(group.emitted("value-change")).toHaveLength(2);
    wrapper.unmount();
  });

  it("follows a changed group value", async () => {
    const wrapper = mountGroup();
    wrapper.vm.selected = ["b"];
    await nextTick();
    expect(inputs(wrapper).map((input) => input.checked)).toEqual([false, true]);
    wrapper.unmount();
  });

  it("keeps its own value when uncontrolled", () => {
    const wrapper = mount(
      defineComponent({
        components: { UCheckbox, UCheckboxGroup },
        template: `<UCheckboxGroup :default-value="['b']"><UCheckbox value="b" /></UCheckboxGroup>`,
      })
    );
    expect((wrapper.find("input").element as HTMLInputElement).checked).toBe(true);
  });

  it("gives every child the same generated name", async () => {
    const wrapper = mountGroup();
    await nextTick();
    const names = inputs(wrapper).map((input) => input.name);
    expect(names[0]).toMatch(/^checkbox-group-/);
    expect(names[1]).toBe(names[0]);
    wrapper.unmount();
  });

  it("gives every child the group's name", () => {
    const wrapper = mountGroup('name="toppings"');
    expect(inputs(wrapper).map((input) => input.name)).toEqual(["toppings", "toppings"]);
    wrapper.unmount();
  });

  it("shows the group's invalid state on every child root", () => {
    const wrapper = mountGroup("invalid");
    const roots = wrapper.findAll(".u-checkbox");
    expect(roots.every((root) => root.classes().includes("p-invalid"))).toBe(true);
    wrapper.unmount();
  });

  it("applies pass-through to the group root", () => {
    const wrapper = mountGroup(`:pt="{ root: { 'data-slot': 'group' } }"`);
    const root = wrapper.find(".u-checkbox-group");
    expect(root.attributes("data-slot")).toBe("group");
    expect(root.attributes("data-pc-name")).toBe("checkboxgroup");
    wrapper.unmount();
  });

  it("renders no Ultimate class when unstyled", () => {
    const wrapper = mountGroup("unstyled");
    expect(wrapper.find(".u-checkbox-group").exists()).toBe(false);
    wrapper.unmount();
  });
});
