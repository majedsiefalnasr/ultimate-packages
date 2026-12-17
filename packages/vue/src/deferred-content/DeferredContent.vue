<template>
  <div ref="container" v-bind="ptmi('root')">
    <slot v-if="loaded"></slot>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `DeferredContent` component (see
// PrimeVue `deferredcontent/DeferredContent.vue`). Same trigger rule as
// Prime: on mount, and on each window `scroll` until it fires, the slot
// loads once the root's top edge is at or above the bottom of the viewport
// (`document.documentElement.clientHeight >= rect.top`). A root already
// above the viewport therefore loads at once, and a scroll inside a nested
// scroller never triggers it. Loading is one-way.
//
// Extends the base component, so `pt`, `ptOptions`, `unstyled` and `dt` are
// inherited. Prime ships no stylesheet for this component, so the style
// module is empty and `unstyled`/`dt` have no classes or tokens to act on.
import { createBaseDeferredContent } from "./BaseDeferredContent";

export default {
  name: "UDeferredContent",
  extends: createBaseDeferredContent(),
  inheritAttrs: false,
  emits: ["load"],
  data() {
    return {
      loaded: false,
    };
  },
  mounted() {
    if (!this.loaded) {
      if (this.shouldLoad()) this.load();
      else this.bindScrollListener();
    }
  },
  beforeUnmount() {
    this.unbindScrollListener();
  },
  methods: {
    bindScrollListener() {
      this.documentScrollListener = (event) => {
        if (this.shouldLoad()) {
          this.load(event);
          this.unbindScrollListener();
        }
      };
      window.addEventListener("scroll", this.documentScrollListener);
    },
    unbindScrollListener() {
      if (this.documentScrollListener) {
        window.removeEventListener("scroll", this.documentScrollListener);
        this.documentScrollListener = null;
      }
    },
    shouldLoad() {
      if (this.loaded) return false;
      const rect = this.$refs.container.getBoundingClientRect();
      return document.documentElement.clientHeight >= rect.top;
    },
    load(event) {
      this.loaded = true;
      this.$emit("load", event);
    },
  },
};
</script>
