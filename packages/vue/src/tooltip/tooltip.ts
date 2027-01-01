import { createScopedTheme, type ScopedTheme } from "@ultimate/uix-styled";
import {
  alignTooltip,
  createElement,
  setAttributes,
  type TooltipSide,
} from "@ultimate/uix-utils/dom";
import { uuid } from "@ultimate/uix-utils/uuid";
import {
  createDirective,
  getPassThroughValue,
  registerComponentStyle,
  useZIndex,
  vueCoreStyleSheet,
  Z_INDEX_KEYS,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/vue-core";
import { tooltipStyleModule } from "./tooltip-style";

export interface TooltipBindingValue {
  value: string;
  disabled?: boolean;
  /** When false, `value` is rendered as raw HTML. Only use it with content you trust. */
  escape?: boolean;
  class?: string;
  fitContent?: boolean;
  id?: string;
  showDelay?: number;
  hideDelay?: number;
  /** When false, the tooltip stays open while the pointer is over it. */
  autoHide?: boolean;
  /** Events that show the tooltip. The `.focus` modifier means `"focus"`. Default `"both"`. */
  event?: "hover" | "focus" | "both";
  /** Preferred side, also set by the `.top`, `.bottom`, `.left` and `.right` modifiers. */
  position?: TooltipSide;
  /** Pass-through attributes for the `root`, `arrow` and `text` sections. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
  unstyled?: boolean;
  /** Design tokens scoped to this tooltip. */
  dt?: Record<string, unknown>;
}

interface TooltipState {
  binding: TooltipBindingValue;
  panel?: HTMLElement;
  panelId: string;
  attrSelector: string;
  theme?: ScopedTheme;
  showTimer?: ReturnType<typeof setTimeout>;
  hideTimer?: ReturnType<typeof setTimeout>;
  listeners: [string, (event: Event) => void][];
}

type Modifiers = Partial<Record<string, boolean>>;

const SIDES: TooltipSide[] = ["top", "bottom", "left", "right"];

const stateByElement = new WeakMap<HTMLElement, TooltipState>();
const { set: setZIndex, clear: clearZIndex } = useZIndex();

function normalizeBinding(
  value: string | TooltipBindingValue | undefined,
  modifiers: Modifiers
): TooltipBindingValue {
  // An option passed as `undefined` keeps the default or the modifier.
  const options: Partial<TooltipBindingValue> = Object.fromEntries(
    Object.entries((typeof value === "string" ? { value } : value) ?? {}).filter(
      ([, option]) => option !== undefined
    )
  );
  return {
    escape: true,
    fitContent: true,
    autoHide: true,
    showDelay: 0,
    hideDelay: 0,
    event: modifiers.focus ? "focus" : "both",
    position: SIDES.find((side) => modifiers[side]) ?? "right",
    ...options,
    value: options.value ?? "",
  };
}

// Object literals in a template are new on every render, so compare contents.
function isSame(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) =>
      isSame((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key])
    )
  );
}

function addOwnedDescribedBy(el: HTMLElement, id: string): void {
  const existing = el.getAttribute("aria-describedby");
  const tokens = existing ? existing.split(" ").filter(Boolean) : [];
  if (!tokens.includes(id)) tokens.push(id);
  el.setAttribute("aria-describedby", tokens.join(" "));
}

function removeOwnedDescribedBy(el: HTMLElement, id: string): void {
  const existing = el.getAttribute("aria-describedby");
  if (!existing) return;
  const tokens = existing.split(" ").filter((token) => token && token !== id);
  if (tokens.length > 0) el.setAttribute("aria-describedby", tokens.join(" "));
  else el.removeAttribute("aria-describedby");
}

function createSection(
  binding: TooltipBindingValue,
  section: "root" | "arrow" | "text",
  className?: string
): HTMLElement {
  const { classes } = tooltipStyleModule;
  const element = createElement("div", {
    class: binding.unstyled
      ? className
      : [section === "root" ? "u-tooltip" : classes[section], className],
  }) as HTMLElement;
  setAttributes(
    element,
    getPassThroughValue(
      binding.pt,
      section,
      {},
      { name: "tooltip", options: binding.ptOptions }
    ) as Record<string, unknown>
  );
  return element;
}

function showTooltip(el: HTMLElement, state: TooltipState): void {
  const { binding } = state;
  if (binding.disabled || !binding.value) return;
  hideTooltip(el, state);

  if (!binding.unstyled) registerComponentStyle("tooltip", tooltipStyleModule);

  const panel = createSection(binding, "root", binding.class);
  const arrow = createSection(binding, "arrow");
  const text = createSection(binding, "text");

  // `escape` defaults to true (a text node); `escape: false` is the caller's
  // explicit opt-in to raw HTML, as in PrimeVue's `Tooltip.js` `create()`.
  if (binding.escape === false) {
    text.innerHTML = binding.value;
  } else {
    text.textContent = binding.value;
  }

  panel.id = state.panelId;
  panel.setAttribute("role", "tooltip");
  // The shared `.u-tooltip` rule is `display: none`; an inline display outranks it.
  panel.style.position ||= "absolute";
  panel.style.display ||= "inline-block";
  if (binding.fitContent !== false) panel.style.width ||= "fit-content";
  if (!binding.unstyled && binding.autoHide) panel.style.pointerEvents ||= "none";
  panel.append(arrow, text);

  if (binding.dt && Object.keys(binding.dt).length > 0) {
    state.theme ??= createScopedTheme(vueCoreStyleSheet, "tooltip", state.attrSelector);
    state.theme.update(binding.dt);
    panel.setAttribute(state.attrSelector, "");
  }

  if (binding.autoHide === false) {
    panel.addEventListener("mouseenter", () => clearTimeout(state.hideTimer));
    panel.addEventListener("mouseleave", (event) => {
      if (!el.contains(event.relatedTarget as Node | null)) scheduleHide(el, state);
    });
  }

  document.body.appendChild(panel);
  state.panel = panel;

  alignTooltip(panel, el, binding.position ?? "right", {
    arrow,
    onSide: (side) => {
      if (binding.unstyled) return;
      panel.classList.remove(...SIDES.map((name) => `u-tooltip-${name}`));
      panel.classList.add(`u-tooltip-${side}`);
    },
  });

  setZIndex(Z_INDEX_KEYS.tooltip, panel, 1100);
  addOwnedDescribedBy(el, state.panelId);
}

function hideTooltip(el: HTMLElement, state: TooltipState): void {
  if (!state.panel) return;
  clearZIndex(state.panel);
  state.panel.remove();
  state.panel = undefined;
  removeOwnedDescribedBy(el, state.panelId);
}

function scheduleShow(el: HTMLElement, state: TooltipState): void {
  clearTimeout(state.hideTimer);
  clearTimeout(state.showTimer);
  state.showTimer = setTimeout(() => showTooltip(el, state), state.binding.showDelay ?? 0);
}

function scheduleHide(el: HTMLElement, state: TooltipState): void {
  clearTimeout(state.showTimer);
  clearTimeout(state.hideTimer);
  state.hideTimer = setTimeout(() => hideTooltip(el, state), state.binding.hideDelay ?? 0);
}

function bind(el: HTMLElement, binding: TooltipBindingValue): void {
  const state: TooltipState = {
    binding,
    panelId: binding.id ?? uuid("u_tooltip"),
    attrSelector: uuid("pc"),
    listeners: [],
  };

  const show = () => scheduleShow(el, state);
  const hide = () => scheduleHide(el, state);

  if (binding.event !== "focus") {
    state.listeners.push(
      ["mouseenter", show],
      [
        "mouseleave",
        (event) => {
          const next = (event as MouseEvent).relatedTarget as Node | null;
          if (binding.autoHide === false && state.panel?.contains(next)) return;
          hide();
        },
      ],
      ["click", hide]
    );
  }
  if (binding.event !== "hover") {
    state.listeners.push(["focus", show], ["blur", hide]);
  }
  state.listeners.push([
    "keydown",
    (event) => {
      if ((event as KeyboardEvent).key === "Escape") hide();
    },
  ]);

  for (const [type, listener] of state.listeners) el.addEventListener(type, listener);

  stateByElement.set(el, state);
}

function unbind(el: HTMLElement): void {
  const state = stateByElement.get(el);
  if (!state) return;
  clearTimeout(state.showTimer);
  clearTimeout(state.hideTimer);
  for (const [type, listener] of state.listeners) el.removeEventListener(type, listener);
  hideTooltip(el, state);
  state.theme?.update(undefined);
  stateByElement.delete(el);
}

// A Vue custom directive bound to its target, like PrimeVue 4.5.5's
// `v-tooltip` (ADR-034). It adds `aria-describedby` to the target while the
// tooltip is shown, keeping any value already there, which PrimeVue does not do.
export const tooltipDirective = createDirective<string | TooltipBindingValue | undefined>({
  name: "tooltip",
  hooks: {
    mounted(el, binding) {
      bind(el, normalizeBinding(binding.value, binding.modifiers ?? {}));
    },
    updated(el, binding) {
      const next = normalizeBinding(binding.value, binding.modifiers ?? {});
      if (isSame(stateByElement.get(el)?.binding, next)) return;
      unbind(el);
      bind(el, next);
    },
    unmounted(el) {
      unbind(el);
    },
  },
});
