<template>
  <UPortal :appendTo="appendTo">
    <div
      ref="container"
      :class="cx('root', { position })"
      v-bind="mergeAttrs(ptm('root', { props: $props }))"
    >
      <transition-group name="u-toast-message" tag="div" @after-leave="onAfterLeave">
        <div
          v-for="message of messages"
          :key="message.id"
          :class="cx('message', { severity: message.severity })"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          v-bind="ptm('message', { context: { message } })"
          @mouseenter="onMouseEnter(message.id)"
          @mouseleave="onMouseLeave(message.id)"
        >
          <slot
            v-if="$slots.container"
            name="container"
            :message="message"
            :closeCallback="() => remove(message.id)"
          ></slot>
          <div
            v-else
            :class="cx('messageContent')"
            v-bind="ptm('messageContent', { context: { message } })"
          >
            <slot
              v-if="$slots.message"
              name="message"
              :message="message"
              :closeCallback="() => remove(message.id)"
            ></slot>
            <template v-else>
              <div :class="cx('messageText')" v-bind="ptm('messageText', { context: { message } })">
                <div
                  v-if="message.summary"
                  :class="cx('summary')"
                  v-bind="ptm('summary', { context: { message } })"
                >
                  {{ message.summary }}
                </div>
                <div
                  v-if="message.detail"
                  :class="cx('detail')"
                  v-bind="ptm('detail', { context: { message } })"
                >
                  {{ message.detail }}
                </div>
              </div>
            </template>
            <div v-if="message.closable !== false">
              <button
                type="button"
                :class="cx('closeButton')"
                aria-label="Close"
                v-bind="ptm('closeButton', { context: { message } })"
                @click="remove(message.id)"
              >
                &times;
              </button>
            </div>
          </div>
        </div>
      </transition-group>
    </div>
  </UPortal>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Toast` component.
// Supports `group` routing, seven viewport positions, per-message `life`
// (PrimeVue semantics: falsy/0 starts no timer; unset falls back to container
// `life`, default 3000ms), `sticky`, `closable`, pause-on-hover,
// `<transition-group>` enter/leave motion, `UPortal` (`appendTo`, default
// `"self"`), managed `ZIndex` stacking (`baseZIndex`/`autoZIndex`), responsive
// `breakpoints`, `#message`/`#container` headless slots, forwarded `$attrs`,
// `pt`/`ptOptions`, `unstyled`, per-instance `dt`, and Aura tokens via
// `@ultimate/uix-styles/toast`.
import { Portal as UPortal, toastEventBus } from "@ultimate/vue-core";
import { ZIndex, mergeProps, uuid } from "@ultimate/uix-utils";
import { createBaseToast } from "./BaseToast";

/** Used when `baseZIndex` is 0, as PrimeVue falls back to `config.zIndex.modal`. */
const DEFAULT_BASE_Z_INDEX = 1100;

let nextId = 0;

function kebabCase(key) {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
}

function buildBreakpointCss(attrSelector, breakpoints) {
  return Object.entries(breakpoints)
    .map(([bp, styles]) => {
      const decls = Object.entries(styles)
        .map(([prop, val]) => `${kebabCase(prop)}: ${val} !important;`)
        .join(" ");
      return `@media screen and (max-width: ${bp}) { [${attrSelector}] { ${decls} } }`;
    })
    .join("\n");
}

export default {
  name: "UToast",
  extends: createBaseToast(),
  components: { UPortal },
  inheritAttrs: false,
  data() {
    return {
      messages: [],
    };
  },
  created() {
    this.timers = {};
    this.attrSelector = uuid("u-toast-bp");
    this.styleEl = null;
    this.zIndexApplied = false;
  },
  mounted() {
    toastEventBus.on("add", this.onAdd);
    toastEventBus.on("remove", this.onRemove);
    toastEventBus.on("remove-all", this.onRemoveAll);
    this.applyBreakpoints(this.breakpoints);
    if (this.breakpoints && !this.$refs.container) {
      this.$nextTick(() => this.applyBreakpoints(this.breakpoints));
    }
  },
  updated() {
    if (
      this.breakpoints &&
      this.$refs.container &&
      !this.$refs.container.hasAttribute(this.attrSelector)
    ) {
      this.applyBreakpoints(this.breakpoints);
    }
  },
  watch: {
    breakpoints: {
      deep: true,
      handler(val) {
        this.applyBreakpoints(val);
      },
    },
    messages(val) {
      // Clearing waits for the last leave transition (`onAfterLeave`).
      if (val.length > 0 && this.autoZIndex) this.syncZIndex(true, this.baseZIndex);
    },
  },
  beforeUnmount() {
    toastEventBus.off("add", this.onAdd);
    toastEventBus.off("remove", this.onRemove);
    toastEventBus.off("remove-all", this.onRemoveAll);
    this.clearTimers();
    this.syncZIndex(false, 0);
    this.removeBreakpointStyle();
  },
  methods: {
    mergeAttrs(ptAttrs) {
      return mergeProps(this.$attrs, ptAttrs) ?? {};
    },
    clearTimers() {
      Object.values(this.timers).forEach((state) => {
        if (state && state.timer !== undefined) clearTimeout(state.timer);
      });
      this.timers = {};
    },
    onAdd(message) {
      if ((message?.group ?? null) !== this.group) return;
      const id = nextId++;
      const entry = { ...message, id };
      this.messages = [...this.messages, entry];

      if (!entry.sticky) {
        // Match PrimeVue (`ToastMessage.vue`): only start a timer for truthy
        // duration, so `life: 0` stays open instead of expiring immediately.
        const duration = entry.life ?? this.life;
        if (duration) {
          this.timers[id] = {
            timer: setTimeout(() => this.remove(id), duration),
            remaining: duration,
            startedAt: Date.now(),
            paused: false,
          };
        }
      }
    },
    onRemove(message) {
      if (message && typeof message === "object" && "id" in message) {
        this.remove(message.id);
      }
    },
    onRemoveAll() {
      this.clearTimers();
      this.messages = [];
    },
    onMouseEnter(id) {
      const state = this.timers[id];
      if (!state || state.paused) return;
      if (state.timer !== undefined) {
        clearTimeout(state.timer);
        state.timer = undefined;
      }
      const elapsed = Date.now() - state.startedAt;
      state.remaining = Math.max(0, state.remaining - elapsed);
      state.paused = true;
    },
    onMouseLeave(id) {
      const state = this.timers[id];
      if (!state || !state.paused) return;
      state.paused = false;
      state.startedAt = Date.now();
      state.timer = setTimeout(() => this.remove(id), state.remaining);
    },
    remove(id) {
      this.messages = this.messages.filter((m) => m.id !== id);
      const state = this.timers[id];
      if (state) {
        if (state.timer !== undefined) clearTimeout(state.timer);
        delete this.timers[id];
      }
    },
    onAfterLeave() {
      if (this.messages.length === 0) this.syncZIndex(false, 0);
    },
    syncZIndex(active, baseZIndex) {
      const el = this.$refs.container;
      if (!el) return;
      if (active && !this.zIndexApplied) {
        ZIndex.set("modal", el, baseZIndex || DEFAULT_BASE_Z_INDEX);
        this.zIndexApplied = true;
      } else if (!active && this.zIndexApplied) {
        ZIndex.clear(el);
        this.zIndexApplied = false;
      }
    },
    applyBreakpoints(breakpoints) {
      const el = this.$refs.container;
      if (!breakpoints || Object.keys(breakpoints).length === 0) {
        if (el && typeof el.removeAttribute === "function") {
          el.removeAttribute(this.attrSelector);
        }
        this.removeBreakpointStyle();
        return;
      }
      if (typeof document === "undefined") return;
      if (el && typeof el.setAttribute === "function") {
        el.setAttribute(this.attrSelector, "");
      }
      if (!this.styleEl) {
        this.styleEl = document.createElement("style");
        this.styleEl.setAttribute("data-u-toast-breakpoints", this.attrSelector);
        document.head.appendChild(this.styleEl);
      }
      this.styleEl.textContent = buildBreakpointCss(this.attrSelector, breakpoints);
    },
    removeBreakpointStyle() {
      this.styleEl?.remove();
      this.styleEl = null;
    },
  },
};
</script>
