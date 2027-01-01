import {
  createElement,
  focus,
  getFirstFocusableElement,
  getFocusTrapBoundary,
  getLastFocusableElement,
  isFocusableElement,
} from "@ultimate/uix-utils/dom";
import { createDirective, type DirectiveBinding } from "../directive/base-directive";

export interface FocusTrapBindingValue {
  disabled?: boolean;
  autoFocus?: boolean;
  autoFocusSelector?: string;
  firstFocusableSelector?: string;
  lastFocusableSelector?: string;
  tabIndex?: number;
  onFocusIn?: (event: FocusEvent) => void;
  onFocusOut?: (event: FocusEvent) => void;
}

export interface FocusTrapPublicApi {
  autoFocus(options?: FocusTrapBindingValue): void;
}

export interface FocusTrapElement extends HTMLElement {
  $focustrap?: FocusTrapPublicApi;
}

interface TrapState {
  observer?: MutationObserver;
  focusInListener?: (event: FocusEvent) => void;
  focusOutListener?: (event: FocusEvent) => void;
  firstSentinel?: HTMLElement;
  lastSentinel?: HTMLElement;
}

const stateByElement = new WeakMap<HTMLElement, TrapState>();

function getComputedSelector(selector?: string): string {
  return `:not(.u-hidden-focusable):not([data-u-hidden-focusable="true"])${selector ?? ""}`;
}

function createSentinel(tabIndex: number, onFocus: (event: FocusEvent) => void): HTMLElement {
  const el = createElement("span", {
    class: "u-hidden-accessible u-hidden-focusable",
    tabIndex,
    role: "presentation",
    "aria-hidden": true,
    "data-u-hidden-accessible": true,
    "data-u-hidden-focusable": true,
  });
  if (!el) throw new Error("createElement failed to create sentinel span");
  el.addEventListener("focus", onFocus as EventListener);
  return el;
}

function bind(el: HTMLElement, binding: FocusTrapBindingValue): void {
  const state: TrapState = {};
  stateByElement.set(el, state);

  const onFirstHiddenFocus = (event: FocusEvent) => {
    const related = event.relatedTarget as HTMLElement | null;
    const target =
      getFocusTrapBoundary(el, related, state.lastSentinel, "first") === "first"
        ? getFirstFocusableElement(el, getComputedSelector(binding.firstFocusableSelector))
        : getLastFocusableElement(el, getComputedSelector(binding.lastFocusableSelector));
    if (target) focus(target as HTMLElement);
  };

  const onLastHiddenFocus = (event: FocusEvent) => {
    const related = event.relatedTarget as HTMLElement | null;
    const target =
      getFocusTrapBoundary(el, related, state.firstSentinel, "last") === "last"
        ? getLastFocusableElement(el, getComputedSelector(binding.lastFocusableSelector))
        : getFirstFocusableElement(el, getComputedSelector(binding.firstFocusableSelector));
    if (target) focus(target as HTMLElement);
  };

  state.firstSentinel = createSentinel(binding.tabIndex ?? 0, onFirstHiddenFocus);
  state.lastSentinel = createSentinel(binding.tabIndex ?? 0, onLastHiddenFocus);
  el.prepend(state.firstSentinel);
  el.append(state.lastSentinel);

  state.observer = new MutationObserver((mutations) => {
    const selector = getComputedSelector();
    const findNextFocusableElement = (node: Node | null): HTMLElement | null => {
      if (!node) return null;
      if (node instanceof HTMLElement) {
        if (isFocusableElement(node)) {
          return isFocusableElement(node, selector)
            ? node
            : (getFirstFocusableElement(el, selector) as HTMLElement | null);
        }
        const nested = getFirstFocusableElement(node, selector) as HTMLElement | null;
        if (nested) return nested;
      }
      return findNextFocusableElement(node.nextSibling);
    };

    for (const mutation of mutations) {
      if (mutation.type !== "childList" || el.contains(document.activeElement)) continue;
      const target = findNextFocusableElement(mutation.nextSibling);
      if (target) focus(target);
    }
  });
  state.observer.observe(el, { childList: true });

  state.focusInListener = (event) => binding.onFocusIn?.(event);
  state.focusOutListener = (event) => binding.onFocusOut?.(event);
  el.addEventListener("focusin", state.focusInListener);
  el.addEventListener("focusout", state.focusOutListener);
}

function attachPublicApi(el: HTMLElement): void {
  (el as FocusTrapElement).$focustrap = {
    autoFocus: (options) => autoElementFocus(el, { ...options, autoFocus: true }),
  };
}

function unbind(el: HTMLElement): void {
  const state = stateByElement.get(el);
  if (!state) return;
  state.observer?.disconnect();
  if (state.focusInListener) el.removeEventListener("focusin", state.focusInListener);
  if (state.focusOutListener) el.removeEventListener("focusout", state.focusOutListener);
  stateByElement.delete(el);
}

function autoElementFocus(el: HTMLElement, binding: FocusTrapBindingValue): void {
  let target = getFirstFocusableElement(
    el,
    `[autofocus]${getComputedSelector(binding.autoFocusSelector)}`
  );
  if (binding.autoFocus && !target) {
    target = getFirstFocusableElement(el, getComputedSelector(binding.firstFocusableSelector));
  }
  if (target) focus(target as HTMLElement);
}

export const focusTrapDirective = createDirective<FocusTrapBindingValue | undefined>({
  name: "focustrap",
  hooks: {
    mounted(el, binding: DirectiveBinding<FocusTrapBindingValue | undefined>) {
      const value = binding.value ?? {};
      attachPublicApi(el);
      if (!value.disabled) {
        bind(el, value);
        autoElementFocus(el, value);
      }
    },
    updated(el, binding) {
      if (binding.value?.disabled) unbind(el);
    },
    unmounted(el) {
      unbind(el);
      delete (el as FocusTrapElement).$focustrap;
    },
  },
});
