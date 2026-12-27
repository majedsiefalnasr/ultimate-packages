<template>
  <transition name="u-message" appear v-bind="ptm('transition')">
    <div
      v-if="visible"
      :class="cx('root', { severity })"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      :data-severity="severity"
      :data-p="severity"
      v-bind="ptmi('root')"
    >
      <div :class="cx('contentWrapper')" v-bind="ptm('contentWrapper')">
        <slot v-if="$slots.container" name="container" :closeCallback="close"></slot>
        <div v-else :class="cx('content')" :data-p="severity" v-bind="ptm('content')">
          <slot name="icon" :class="cx('icon')">
            <span v-if="resolvedIcon" :class="cx('icon')" :data-p="severity" v-bind="ptm('icon')">
              <i :class="resolvedIcon" aria-hidden="true"></i>
            </span>
          </slot>
          <span :class="cx('text')" :data-p="severity" v-bind="ptm('text')">
            <slot></slot>
          </span>
          <button
            v-if="closable"
            type="button"
            :class="cx('closeButton')"
            :aria-label="closeAriaLabel"
            :data-p="severity"
            v-bind="ptm('closeButton')"
            @click="close($event)"
          >
            <slot name="closeicon">
              <i
                v-if="closeIcon"
                :class="[cx('closeIcon'), closeIcon]"
                :data-p="severity"
                aria-hidden="true"
                v-bind="ptm('closeIcon')"
              ></i>
              <span
                v-else
                :class="cx('closeIcon')"
                :data-p="severity"
                aria-hidden="true"
                v-bind="ptm('closeIcon')"
                >&times;</span
              >
            </slot>
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Message` component (see
// .vendor-extracted/vue/message/Message.vue). Extends `createBaseMessage`
// (status/display component, not a form control).
//
// Matches PrimeVue's assertive/atomic alert semantics, `<transition>` wrapper,
// `#container`/`#icon`/`#closeicon` slots, `ptmi('root')` attribute forwarding,
// inherited `pt`/`ptOptions` (ADR-077), `unstyled`/`dt` (ADR-085), and shared
// `@ultimate/uix-styles/message` CSS (ADR-082). Keeps default severity icon
// classes inside the `#icon` slot fallback for backwards compatibility.
import { createBaseMessage } from "./BaseMessage";

const DEFAULT_ICON_CLASS = {
  info: "pi pi-info-circle",
  success: "pi pi-check",
  warn: "pi pi-exclamation-triangle",
  error: "pi pi-times-circle",
};

export default {
  name: "UMessage",
  extends: createBaseMessage(),
  inheritAttrs: false,
  emits: ["close"],
  data() {
    return {
      visible: true,
    };
  },
  computed: {
    resolvedIcon() {
      return this.icon ?? DEFAULT_ICON_CLASS[this.severity] ?? null;
    },
  },
  mounted() {
    if (this.life) {
      this.autoCloseTimer = setTimeout(() => {
        this.visible = false;
      }, this.life);
    }
  },
  beforeUnmount() {
    if (this.autoCloseTimer) clearTimeout(this.autoCloseTimer);
  },
  methods: {
    close(event) {
      this.visible = false;
      this.$emit("close", { originalEvent: event });
    },
  },
};
</script>
