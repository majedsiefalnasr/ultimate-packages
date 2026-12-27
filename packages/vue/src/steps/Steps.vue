<template>
  <nav :class="cx('root')" v-bind="ptmi('root')">
    <ol :class="cx('list')" v-bind="ptm('list')" @keydown="onKeydown" @focusout="onFocusOut">
      <li
        v-for="{ item, index } in visibleSteps"
        :key="index"
        :class="[
          cx('item', { active: isActive(index), disabled: isItemDisabled(item, index) }),
          item.class,
        ]"
        :style="item.style"
        :aria-current="isActive(index) ? 'step' : undefined"
        v-bind="ptm('item', itemContext(item, index))"
        @focusin="focusedIndex = index"
        @click="onItemClick($event, item, index)"
      >
        <slot
          v-if="$slots.item"
          name="item"
          :item="item"
          :index="index"
          :active="isActive(index)"
          :label="labelOf(item)"
          :props="slotProps(item, index)"
        />
        <a v-else v-bind="linkProps(item, index)">
          <span :class="cx('itemNumber')" v-bind="ptm('itemNumber', itemContext(item, index))">{{
            index + 1
          }}</span>
          <span
            v-if="item.label"
            :class="cx('itemLabel')"
            v-bind="ptm('itemLabel', itemContext(item, index))"
            >{{ labelOf(item) }}</span
          >
        </a>
      </li>
    </ol>
  </nav>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Steps` component (see
// `.vendor-extracted/vue/steps/Steps.vue`). Renders a linear, read-only-
// by-default step *indicator* for a wizard workflow — distinct from
// `UStepper`, which is an interactive, content-switching component.
//
// Real PrimeVue's `Steps` (`extends BaseComponent`, no import of
// `primevue/menu`) is a standalone, independent component driven by a
// flat `model` array and an `activeStep`, not a composition of `Menu`.
//
// `d_activeStep` follows the `activeStep` prop and also moves on click, so
// the component works both controlled (`v-model:activeStep`) and not.
import { mergeProps } from "vue";
import { createBaseSteps } from "./BaseSteps";

export default {
  name: "USteps",
  extends: createBaseSteps(),
  inheritAttrs: false,
  emits: ["select", "update:activeStep"],
  data() {
    return {
      d_activeStep: this.activeStep,
      // Model index of the step that last received focus, while focus stays in the list.
      focusedIndex: null,
    };
  },
  created() {
    // A slot that binds `props.action` sees each event again as it bubbles to the list.
    this.handledEvents = new WeakSet();
  },
  computed: {
    visibleSteps() {
      return this.model
        .map((item, index) => ({ item, index }))
        .filter(({ item }) => this.isVisible(item));
    },
    // One tab stop: the focused step, else the active one, else the first enabled one.
    tabStop() {
      const enabled = this.visibleSteps.filter(
        ({ item, index }) => !this.isItemDisabled(item, index)
      );
      const stop =
        enabled.find(({ index }) => index === this.focusedIndex) ??
        enabled.find(({ index }) => this.isActive(index)) ??
        enabled[0];
      return stop?.index;
    },
  },
  watch: {
    activeStep(newValue) {
      this.d_activeStep = newValue;
    },
  },
  mounted() {
    this.syncSlotTabStops();
  },
  updated() {
    this.syncSlotTabStops();
  },
  methods: {
    stepAction(li) {
      return (
        li.querySelector("[data-u-steps-action]") ??
        li.querySelector("a, button, [role=link], [role=button]") ??
        li
      );
    },
    syncSlotTabStops() {
      const list = this.$el?.querySelector?.("ol");
      if (!this.$slots.item || !list) return;
      Array.from(list.children).forEach((li, position) => {
        const step = this.visibleSteps[position];
        if (!step) return;
        const action = this.stepAction(li);
        action.tabIndex = step.index === this.tabStop ? 0 : -1;
      });
    },
    // Shared by the default link and the slot's `props.action`.
    linkProps(item, index) {
      return mergeProps(
        {
          class: this.cx("itemLink"),
          href: item.url || "#",
          tabindex: index === this.tabStop ? 0 : -1,
          "aria-disabled": this.isItemDisabled(item, index),
        },
        this.ptm("itemLink", this.itemContext(item, index))
      );
    },
    slotProps(item, index) {
      const context = this.itemContext(item, index);
      return {
        action: mergeProps(this.linkProps(item, index), {
          "data-u-steps-action": "",
          onClick: (event) => this.onItemClick(event, item, index),
          onKeyDown: (event) => this.onKeydown(event),
        }),
        step: mergeProps({ class: this.cx("itemNumber") }, this.ptm("itemNumber", context)),
        label: mergeProps({ class: this.cx("itemLabel") }, this.ptm("itemLabel", context)),
      };
    },
    resolveField(field) {
      return typeof field === "function" ? field() : field;
    },
    isVisible(item) {
      // As PrimeVue: a function's result is read for truthiness, a plain value hides only on false.
      return typeof item.visible === "function" ? !!item.visible() : item.visible !== false;
    },
    labelOf(item) {
      return this.resolveField(item.label);
    },
    isActive(index) {
      return index === this.d_activeStep;
    },
    isItemDisabled(item, index) {
      return !!this.resolveField(item.disabled) || (this.readonly && !this.isActive(index));
    },
    itemContext(item, index) {
      return {
        context: {
          item,
          index,
          active: this.isActive(index),
          disabled: this.isItemDisabled(item, index),
        },
      };
    },
    onKeydown(event) {
      if (this.handledEvents.has(event)) return;
      this.handledEvents.add(event);
      const list = this.$el.querySelector("ol");
      const links = Array.from(list.children, (li) => this.stepAction(li));
      const current = links.indexOf(document.activeElement);
      // Keys pressed elsewhere in slot content, such as an input, stay with that content.
      if (current < 0) return;
      const positions = links.map((_, position) => position);
      const isEnabled = (position) => {
        const { item, index } = this.visibleSteps[position];
        return !!links[position] && !this.isItemDisabled(item, index);
      };

      let target;
      switch (event.code) {
        case "ArrowRight":
          target = positions.slice(current + 1).find(isEnabled);
          break;
        case "ArrowLeft":
          target = positions.slice(0, current).reverse().find(isEnabled);
          break;
        case "Home":
          target = positions.find(isEnabled);
          break;
        case "End":
          target = [...positions].reverse().find(isEnabled);
          break;
        case "Enter":
          // A link or button already activates on Enter.
          if (!links[current].matches("a[href], button")) links[current].click();
          return;
        case "Space":
          event.preventDefault();
          links[current].click();
          return;
        default:
          return;
      }

      event.preventDefault();
      if (target !== undefined) links[target].focus();
    },
    onFocusOut(event) {
      if (!event.currentTarget.contains(event.relatedTarget)) this.focusedIndex = null;
    },
    onItemClick(event, item, index) {
      if (
        event.target instanceof Element &&
        event.target.closest("input, textarea, select, [contenteditable]")
      )
        return;
      if (this.handledEvents.has(event)) return;
      this.handledEvents.add(event);
      if (this.readonly || this.resolveField(item.disabled)) {
        event.preventDefault();
        return;
      }
      this.$emit("select", { originalEvent: event, item, index });
      if (item.command) item.command({ originalEvent: event, item, index });
      if (index !== this.d_activeStep) {
        this.d_activeStep = index;
        this.$emit("update:activeStep", index);
      }
      if (!item.url) {
        event.preventDefault();
      }
    },
  },
};
</script>
