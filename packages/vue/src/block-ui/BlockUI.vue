<template>
  <div ref="container" :class="cx('root')" :aria-busy="isBlocked" v-bind="ptmi('root')">
    <slot />
    <Teleport to="body" :disabled="!(fullScreen && inActiveView)">
      <div
        v-if="visible"
        ref="mask"
        :class="cx('mask', { fullScreen, leaving })"
        v-bind="ptm('mask')"
      ></div>
    </Teleport>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `BlockUI` component (see
// .vendor-extracted/vue/blockui/BlockUI.vue). Confirmed against real
// source: `blocked` is a plain visibility-toggle prop, not a form control.
// Renders a mask over its own default slot content (real source's `target`
// "block another element" mode is excluded, same "smaller surface than
// upstream" precedent as every sibling component).
//
// `block()`, `unblock()` and `getElement()` are the imperative API: the mask
// follows an internal state that `blocked` and the methods both drive. The
// leave animation delays removal; a 300 ms timer removes the mask if
// `animationend` never fires, so (unlike PrimeVue) an early `animationend`
// cannot leave the mask behind.
//
// When `fullScreen` is set the mask blocks the viewport, registers a body-scroll
// lock through vue-core's `useScrollLock`, blurs the focused element and
// restores focus on unblock. As in PrimeVue, the full-screen mask is moved to
// `body` so no ancestor can constrain it; it therefore does not inherit a
// per-instance `dt` scope. The server renders it in place.
import { useScrollLock, useZIndex } from "@ultimate/vue-core";
import { createBaseBlockUI } from "./BaseBlockUI";

const { set: setZIndex, clear: clearZIndex } = useZIndex();
const { register: registerScrollLock, unregister: unregisterScrollLock } = useScrollLock();

/** PrimeVue's default `zIndex.modal`, used when `baseZIndex` is 0. */
const MODAL_Z_INDEX = 1100;
/** Longest wait for the leave animation before the mask is removed anyway. */
const LEAVE_FALLBACK_MS = 300;

let instanceCount = 0;

/** Whether a <KeepAlive> above has deactivated the instance (Vue's internal flag). */
function inDeactivatedView(instance) {
  for (let current = instance; current; current = current.parent) {
    if (current.isDeactivated) return true;
  }
  return false;
}

export default {
  name: "UBlockUI",
  extends: createBaseBlockUI(),
  inheritAttrs: false,
  emits: ["blocked", "unblocked"],
  data() {
    return { isBlocked: this.blocked, visible: this.blocked, leaving: false, inActiveView: false };
  },
  created() {
    this.lockId = `u-block-ui-${++instanceCount}`;
    this.engaged = false;
    this.locked = false;
    this.activeElement = null;
    this.leaveTimer = undefined;
    this.stopListening = undefined;
  },
  mounted() {
    // A view mounted while already deactivated gets no `deactivated` call.
    this.inActiveView = !inDeactivatedView(this.$);
    if (this.blocked) this.block();
  },
  // Under <KeepAlive> a teleported mask would stay on `body` over the next view,
  // and its scroll lock would stay on the page.
  activated() {
    this.inActiveView = true;
    if (this.engaged) this.lockScreen();
  },
  deactivated() {
    this.inActiveView = false;
    this.dropLock();
  },
  beforeUnmount() {
    this.clearLeave();
    this.releaseLock();
    clearZIndex(this.$refs.mask);
  },
  watch: {
    blocked(newValue) {
      if (newValue) this.block();
      else this.unblock();
    },
    // After the leave class is in the DOM, so its animation can be measured.
    leaving: {
      flush: "post",
      handler(value) {
        if (value) this.finishLeave();
      },
    },
  },
  methods: {
    /** Shows the mask. */
    block() {
      if (this.engaged) return;
      this.engaged = true;
      this.clearLeave();
      this.isBlocked = true;
      this.visible = true;
      this.leaving = false;
      this.lockScreen();
      this.$nextTick(() => this.layerMask());
      this.$emit("blocked");
    },
    /** Hides the mask once its leave animation has finished. */
    unblock() {
      if (!this.engaged) return;
      this.engaged = false;
      this.isBlocked = false;
      this.releaseLock();
      this.leaving = true;
    },
    /** The root element. */
    getElement() {
      return this.$refs.container;
    },
    layerMask() {
      const mask = this.$refs.mask;
      if (!mask || !this.autoZIndex || !this.engaged) return;
      clearZIndex(mask);
      setZIndex("modal", mask, this.baseZIndex || MODAL_Z_INDEX);
    },
    finishLeave() {
      const mask = this.$refs.mask;
      if (this.engaged || !mask) return;
      if (!(parseFloat(getComputedStyle(mask).animationDuration || "0") > 0)) {
        this.removeMask();
        return;
      }
      this.clearLeave();
      // Ignore a bubbled `animationend` from animated mask content.
      const onEnd = (event) => {
        if (event && event.target !== mask) return;
        this.removeMask();
      };
      mask.addEventListener("animationend", onEnd);
      this.stopListening = () => mask.removeEventListener("animationend", onEnd);
      this.leaveTimer = setTimeout(() => onEnd(), LEAVE_FALLBACK_MS);
    },
    removeMask() {
      this.clearLeave();
      clearZIndex(this.$refs.mask);
      this.leaving = false;
      this.visible = false;
      // As in PrimeVue, report unblocked once the mask is gone.
      this.$nextTick(() => {
        if (!this.engaged) this.$emit("unblocked");
      });
    },
    clearLeave() {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = undefined;
      this.stopListening?.();
      this.stopListening = undefined;
    },
    lockScreen() {
      if (this.locked || !this.fullScreen || !this.inActiveView) return;
      registerScrollLock(this.lockId);
      this.locked = true;
      // Keep the element focused before a <KeepAlive> round trip.
      this.activeElement ??= document.activeElement;
      document.activeElement?.blur?.();
    },
    /** Removes the scroll lock, leaving focus alone. */
    dropLock() {
      if (!this.locked) return;
      unregisterScrollLock(this.lockId);
      this.locked = false;
    },
    releaseLock() {
      if (this.locked) {
        this.dropLock();
        this.activeElement?.focus?.();
      }
      this.activeElement = null;
    },
  },
};
</script>
