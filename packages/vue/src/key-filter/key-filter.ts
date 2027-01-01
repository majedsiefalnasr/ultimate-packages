import { createDirective } from "@ultimate/vue-core";
import type { DirectiveBinding, ObjectDirective } from "vue";

export type UKeyFilterPattern =
  "pint" | "int" | "pnum" | "money" | "num" | "hex" | "email" | "alpha" | "alphanum";

export interface UKeyFilterOptions {
  pattern?: RegExp | UKeyFilterPattern;
  validateOnly?: boolean;
}

type KeyFilterValue = RegExp | UKeyFilterPattern | UKeyFilterOptions | undefined;
type Target = HTMLInputElement | HTMLTextAreaElement;

/** PrimeVue's masks: each one is tested against a single character. */
const DEFAULT_MASKS: Record<UKeyFilterPattern, RegExp> = {
  pint: /[\d]/,
  int: /[\d-]/,
  pnum: /[\d.]/,
  money: /[\d.\s,]/,
  num: /[\d\-.]/,
  hex: /[0-9a-f]/i,
  email: /[a-z0-9_.\-@]/i,
  alpha: /[a-z_]/i,
  alphanum: /[a-z0-9_]/,
};

function resolvePattern(pattern: RegExp | UKeyFilterPattern | undefined): RegExp {
  if (pattern instanceof RegExp) return pattern;
  if (pattern && pattern in DEFAULT_MASKS) return DEFAULT_MASKS[pattern];
  return /./;
}

type Binding = Pick<DirectiveBinding<KeyFilterValue>, "value" | "modifiers">;

interface Filter {
  regex: RegExp;
  validateOnly: boolean;
}

/** An explicit pattern wins; otherwise the last modifier names the preset (`v-key-filter.int`). */
function resolveBinding({ value, modifiers }: Binding): Filter {
  const preset = Object.keys(modifiers ?? {}).pop() as UKeyFilterPattern | undefined;
  if (value && typeof value === "object" && !(value instanceof RegExp)) {
    return {
      regex: resolvePattern(value.pattern ?? preset),
      validateOnly: Boolean(value.validateOnly),
    };
  }
  return { regex: resolvePattern(value ?? preset), validateOnly: false };
}

interface State extends Filter {
  composing: boolean;
  syncing: boolean;
  listeners: Record<string, (event: Event) => void>;
}

const states = new WeakMap<Target, State>();

function findTarget(el: HTMLElement): Target | null {
  if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) return el;
  return el.querySelector<Target>("input, textarea");
}

/** The value the field would hold if `text` replaced the current selection. */
function wouldBeValue(target: Target, text: string): string {
  const start = target.selectionStart ?? target.value.length;
  const end = target.selectionEnd ?? target.value.length;
  return target.value.slice(0, start) + text + target.value.slice(end);
}

/** Catches what `keypress` cannot, such as IME-composed text. */
function trimRejectedValue(target: Target, state: State): void {
  if (state.composing || state.syncing || state.validateOnly) return;
  if (state.regex.test(target.value)) return;
  const trimmed = target.value.slice(0, -1);
  if (trimmed === target.value) return;
  target.value = trimmed;
  // v-model has already read the rejected value; let it read the corrected one.
  state.syncing = true;
  target.dispatchEvent(new Event("input", { bubbles: true }));
  state.syncing = false;
}

function createListeners(target: Target, state: State): State["listeners"] {
  return {
    keypress: (event) => {
      const e = event as KeyboardEvent;
      if (e.ctrlKey || e.altKey || e.metaKey || e.key === "Enter" || e.key === "Tab") return;
      const candidate = state.validateOnly ? wouldBeValue(target, e.key) : e.key;
      if (!state.regex.test(candidate)) e.preventDefault();
    },
    paste: (event) => {
      const e = event as ClipboardEvent;
      if (!e.clipboardData) return;
      const text = e.clipboardData.getData("text");
      const valid = state.validateOnly
        ? state.regex.test(wouldBeValue(target, text))
        : [...text].every((char) => state.regex.test(char));
      if (!valid) e.preventDefault();
    },
    input: () => trimRejectedValue(target, state),
    compositionstart: () => {
      state.composing = true;
    },
    compositionend: () => {
      state.composing = false;
      trimRejectedValue(target, state);
    },
  };
}

function bindFilter(el: HTMLElement, binding: Binding): void {
  const target = findTarget(el);
  if (!target) return;

  const existing = states.get(target);
  if (existing) {
    Object.assign(existing, resolveBinding(binding));
    return;
  }

  const state: State = {
    ...resolveBinding(binding),
    composing: false,
    syncing: false,
    listeners: {},
  };
  state.listeners = createListeners(target, state);
  for (const [type, listener] of Object.entries(state.listeners)) {
    target.addEventListener(type, listener);
  }
  states.set(target, state);
}

function unbindFilter(el: HTMLElement): void {
  const target = findTarget(el);
  const state = target && states.get(target);
  if (!target || !state) return;
  for (const [type, listener] of Object.entries(state.listeners)) {
    target.removeEventListener(type, listener);
  }
  states.delete(target);
}

/**
 * Ultimate-owned adaptation of PrimeVue's `KeyFilter` directive: filters typed and pasted
 * characters on an `<input>` or `<textarea>`, on the bound element or inside it. With
 * `validateOnly`, keys and paste are tested as the whole value they would produce.
 */
export const UKeyFilter: ObjectDirective<HTMLElement, KeyFilterValue> = createDirective({
  name: "key-filter",
  hooks: {
    mounted(el, binding) {
      bindFilter(el, binding);
    },
    updated(el, binding) {
      bindFilter(el, binding);
    },
    unmounted(el) {
      unbindFilter(el);
    },
  },
});
