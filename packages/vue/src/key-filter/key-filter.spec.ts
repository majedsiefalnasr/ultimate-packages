import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { UKeyFilter, type UKeyFilterPattern } from "./key-filter";

const global = { directives: { "key-filter": UKeyFilter } };

function render(template: string, data: Record<string, unknown> = {}) {
  const wrapper = mount({ template, data: () => ({ ...data }) }, { global });
  const input = wrapper.element as HTMLInputElement;
  return { wrapper, input };
}

function keypress(input: HTMLElement, key: string): boolean {
  const event = new KeyboardEvent("keypress", { key, cancelable: true });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

function paste(input: HTMLElement, text: string): boolean {
  const event = new Event("paste", { cancelable: true }) as ClipboardEvent;
  Object.defineProperty(event, "clipboardData", { value: { getData: () => text } });
  input.dispatchEvent(event);
  return event.defaultPrevented;
}

function type(input: HTMLInputElement, value: string): void {
  input.value = value;
  input.dispatchEvent(new Event("input"));
}

describe("UKeyFilter", () => {
  it.each<[UKeyFilterPattern, string, string]>([
    ["pint", "7", "-"],
    ["int", "-", "."],
    ["pnum", ".", "-"],
    ["money", ",", "-"],
    ["num", "-", ","],
    ["hex", "F", "g"],
    ["email", "@", "+"],
    ["alpha", "_", "1"],
    ["alphanum", "z", "Z"],
  ])("preset %s allows %s after digits and blocks %s", (pattern, allowed, blocked) => {
    const { input } = render(`<input v-key-filter="'${pattern}'" />`);
    input.value = "12";
    expect(keypress(input, allowed)).toBe(false);
    expect(keypress(input, blocked)).toBe(true);
  });

  it("tests the typed key alone, not the value plus the key", () => {
    const { input } = render(`<input v-key-filter="pattern" />`, { pattern: /^[a-z]$/ });
    input.value = "ab";
    expect(keypress(input, "c")).toBe(false);
    expect(keypress(input, "1")).toBe(true);
  });

  it("does not block Enter or modified keys", () => {
    const { input } = render(`<input v-key-filter="'int'" />`);
    expect(keypress(input, "Enter")).toBe(false);
    const event = new KeyboardEvent("keypress", { key: "a", ctrlKey: true, cancelable: true });
    input.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it("filters pasted text one character at a time", () => {
    const { input } = render(`<input v-key-filter="'int'" />`);
    expect(paste(input, "12a3")).toBe(true);
    expect(paste(input, "123")).toBe(false);
  });

  it("tests the would-be value for keys and paste when validateOnly is set", () => {
    const { input } = render(`<input v-key-filter="{ pattern, validateOnly: true }" />`, {
      pattern: /^\d{0,3}$/,
    });
    input.value = "12";
    input.setSelectionRange(2, 2);
    expect(keypress(input, "3")).toBe(false);
    expect(paste(input, "34")).toBe(true);
    input.setSelectionRange(0, 2);
    expect(paste(input, "345")).toBe(false);
  });

  it("does not rewrite the value on input when validateOnly is set", () => {
    const { input } = render(`<input v-key-filter="{ pattern: /^\\d*$/, validateOnly: true }" />`);
    type(input, "1a");
    expect(input.value).toBe("1a");
  });

  it("removes the last character of invalid input and keeps v-model in step", async () => {
    const { wrapper, input } = render(`<input v-model="text" v-key-filter="pattern" />`, {
      text: "",
      pattern: /^\d*$/,
    });
    type(input, "1~");
    await nextTick();
    expect(input.value).toBe("1");
    expect((wrapper.vm as unknown as { text: string }).text).toBe("1");
  });

  it("waits for IME composition to end before checking the value", () => {
    const { input } = render(`<input v-key-filter="pattern" />`, { pattern: /^\d*$/ });
    input.dispatchEvent(new Event("compositionstart"));
    type(input, "1a");
    expect(input.value).toBe("1a");
    input.dispatchEvent(new Event("compositionend"));
    expect(input.value).toBe("1");
  });

  it("applies an updated pattern without losing its listeners", async () => {
    const { wrapper, input } = render(`<input v-key-filter="pattern" />`, { pattern: "int" });
    expect(keypress(input, "a")).toBe(true);
    await wrapper.setData({ pattern: "alpha" });
    expect(keypress(input, "a")).toBe(false);
  });

  it("filters a textarea host", () => {
    const { input } = render(`<textarea v-key-filter="'int'" />`);
    expect(keypress(input, "a")).toBe(true);
    expect(paste(input, "a")).toBe(true);
  });

  it("finds a textarea inside the host element", () => {
    const wrapper = mount({ template: `<div v-key-filter="'int'"><textarea /></div>` }, { global });
    expect(keypress(wrapper.find("textarea").element, "a")).toBe(true);
  });

  it("selects a preset from the binding modifier, as PrimeVue does", () => {
    const { input } = render(`<input v-key-filter.int />`);
    expect(keypress(input, "a")).toBe(true);
    expect(keypress(input, "5")).toBe(false);
  });

  it("combines a modifier preset with validateOnly, and lets an explicit pattern win", () => {
    const only = render(`<input v-key-filter.int="{ validateOnly: true }" />`).input;
    type(only, "1a");
    expect(only.value).toBe("1a");
    only.value = "";
    expect(keypress(only, "a")).toBe(true);
    const explicit = render(`<input v-key-filter.int="'alpha'" />`).input;
    expect(keypress(explicit, "a")).toBe(false);
  });

  it("does not block Tab", () => {
    const { input } = render(`<input v-key-filter="'int'" />`);
    expect(keypress(input, "Tab")).toBe(false);
  });
});
