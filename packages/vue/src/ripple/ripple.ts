import { mergeProps, watch } from "vue";
import {
  addClass,
  createElement,
  getHeight,
  getOffset,
  getOuterHeight,
  getOuterWidth,
  getWidth,
  removeClass,
} from "@ultimate/uix-utils/dom";
import {
  createDirective,
  getPassThroughValue,
  registerComponentStyle,
  ultimateConfig,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/vue-core";
import { rippleStyleModule } from "./ripple-style";

/** Value of `v-ripple="{ pt, ptOptions }"`, applied when the ink is created. */
export interface RippleBindingValue {
  pt?: PassThrough<{ root?: Record<string, unknown> | string }>;
  ptOptions?: PassThroughOptions;
}

interface RippleState {
  options?: RippleBindingValue;
  ink?: HTMLElement;
  addedHostClass: boolean;
  addedHostAttr: boolean;
  mouseDownListener?: (event: MouseEvent) => void;
  animationEndListener?: (event: AnimationEvent) => void;
  timeout?: ReturnType<typeof setTimeout>;
  stopWatch: () => void;
}

const stateByElement = new WeakMap<HTMLElement, RippleState>();

function createInk(options: RippleBindingValue | undefined): HTMLElement {
  const root = getPassThroughValue(
    options?.pt,
    "root",
    {},
    { name: "ripple", options: options?.ptOptions }
  );
  const ink = createElement(
    "span",
    mergeProps(
      {
        class: "u-ink",
        role: "presentation",
        "aria-hidden": true,
        "data-u-ink": "true",
        "data-u-ink-active": "false",
        "data-uc-name": "ripple",
      },
      root
    )
  );
  if (!ink) {
    throw new Error("Failed to create ripple ink element");
  }
  return ink;
}

function onAnimationEnd(state: RippleState): (event: AnimationEvent) => void {
  return () => {
    if (state.timeout) {
      clearTimeout(state.timeout);
      state.timeout = undefined;
    }
    if (state.ink) {
      removeClass(state.ink, "u-ink-active");
      state.ink.setAttribute("data-u-ink-active", "false");
    }
  };
}

function onMouseDown(el: HTMLElement, state: RippleState): (event: MouseEvent) => void {
  return (event: MouseEvent) => {
    const { ink } = state;
    if (!ink || getComputedStyle(ink).display === "none") {
      return;
    }

    removeClass(ink, "u-ink-active");
    ink.setAttribute("data-u-ink-active", "false");

    if (state.timeout) {
      clearTimeout(state.timeout);
      state.timeout = undefined;
    }

    if (!getHeight(ink) && !getWidth(ink)) {
      const diameter = Math.max(getOuterWidth(el), getOuterHeight(el));
      ink.style.height = `${diameter}px`;
      ink.style.width = `${diameter}px`;
    }

    const offset = getOffset(el);
    const offsetLeft = typeof offset.left === "number" ? offset.left : 0;
    const offsetTop = typeof offset.top === "number" ? offset.top : 0;
    const x = event.pageX - offsetLeft - getWidth(ink) / 2;
    const y = event.pageY - offsetTop - getHeight(ink) / 2;

    ink.style.left = `${x}px`;
    ink.style.top = `${y}px`;

    addClass(ink, "u-ink-active");
    ink.setAttribute("data-u-ink-active", "true");

    // Belt-and-suspenders cleanup matching upstream's 401ms timeout
    // (the .u-ink-active keyframe animation is 0.4s in @ultimate/uix-styles/ripple).
    state.timeout = setTimeout(() => {
      if (state.ink) {
        removeClass(state.ink, "u-ink-active");
        state.ink.setAttribute("data-u-ink-active", "false");
      }
      state.timeout = undefined;
    }, 401);
  };
}

function mountRipple(el: HTMLElement, state: RippleState): void {
  if (state.ink) return;

  registerComponentStyle("ripple", rippleStyleModule);

  if (!el.classList.contains("u-ripple")) {
    addClass(el, "u-ripple");
    state.addedHostClass = true;
  }
  if (!el.hasAttribute("data-u-ripple")) {
    el.setAttribute("data-u-ripple", "true");
    state.addedHostAttr = true;
  }

  const ink = createInk(state.options);
  el.appendChild(ink);
  state.ink = ink;

  state.mouseDownListener = onMouseDown(el, state);
  state.animationEndListener = onAnimationEnd(state);

  el.addEventListener("mousedown", state.mouseDownListener);
  ink.addEventListener("animationend", state.animationEndListener as EventListener);
}

function unmountRipple(el: HTMLElement, state: RippleState): void {
  if (state.timeout) {
    clearTimeout(state.timeout);
    state.timeout = undefined;
  }
  if (state.mouseDownListener) {
    el.removeEventListener("mousedown", state.mouseDownListener);
    state.mouseDownListener = undefined;
  }
  if (state.ink) {
    if (state.animationEndListener) {
      state.ink.removeEventListener("animationend", state.animationEndListener as EventListener);
      state.animationEndListener = undefined;
    }
    state.ink.remove();
    state.ink = undefined;
  }
  if (state.addedHostClass) {
    removeClass(el, "u-ripple");
    state.addedHostClass = false;
  }
  if (state.addedHostAttr) {
    el.removeAttribute("data-u-ripple");
    state.addedHostAttr = false;
  }
}

/**
 * Vue custom directive (`v-ripple`, ADR-034). Listens for `mousedown` on the
 * host, sizes/positions the `.u-ink` span from host geometry, and toggles
 * `.u-ink-active` to run the CSS keyframe animation from
 * `@ultimate/uix-styles/ripple` (ADR-074, ADR-082). Gated by the reactive
 * global `ultimateConfig.ripple` flag.
 */
export const rippleDirective = createDirective<RippleBindingValue | undefined>({
  name: "ripple",
  hooks: {
    mounted(el, binding) {
      const state: RippleState = {
        options: binding.value,
        addedHostClass: false,
        addedHostAttr: false,
        stopWatch: () => {},
      };

      state.stopWatch = watch(
        () => ultimateConfig.ripple,
        (enabled) => {
          if (enabled) {
            mountRipple(el, state);
          } else {
            unmountRipple(el, state);
          }
        },
        { immediate: true }
      );

      stateByElement.set(el, state);
    },
    updated(el, binding) {
      const state = stateByElement.get(el);
      if (!state) return;
      state.options = binding.value;
      // Vue rewrites the whole class attribute when the host's bound class changes.
      if (state.ink && !el.classList.contains("u-ripple")) {
        addClass(el, "u-ripple");
        state.addedHostClass = true;
      }
    },
    unmounted(el) {
      const state = stateByElement.get(el);
      if (!state) return;

      state.stopWatch();
      unmountRipple(el, state);
      stateByElement.delete(el);
    },
  },
});
