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
      >
        <slot
          v-if="$slots.item"
          name="item"
          :item="item"
          :index="index"
          :active="isActive(index)"
          :label="labelOf(item)"
          :props="{
            action: {
              class: cx('itemLink'),
              tabindex: index === tabStop ? 0 : -1,
              'aria-disabled': isItemDisabled(item, index),
              onClick: (event) => onItemClick(event, item, index),
            },
            step: { class: cx('itemNumber') },
            label: { class: cx('itemLabel') },
          }"
        />
        <a
          v-else
          :href="item.url || '#'"
          :target="item.target"
          :class="cx('itemLink')"
          :tabindex="index === tabStop ? 0 : -1"
          :aria-disabled="isItemDisabled(item, index)"
          v-bind="ptm('itemLink', itemContext(item, index))"
          @click="onItemClick($event, item, index)"
        >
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
  methods: {
    valueOf(field) {
      return typeof field === "function" ? field() : field;
    },
    isVisible(item) {
      return this.valueOf(item.visible) !== false;
    },
    labelOf(item) {
      return this.valueOf(item.label);
    },
    isActive(index) {
      return index === this.d_activeStep;
    },
    isItemDisabled(item, index) {
      return !!this.valueOf(item.disabled) || (this.readonly && !this.isActive(index));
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
      const links = Array.from(event.currentTarget.children, (li) => li.querySelector("a"));
      const current = links.indexOf(document.activeElement);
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
          target = positions.slice(0, Math.max(current, 0)).reverse().find(isEnabled);
          break;
        case "Home":
          target = positions.find(isEnabled);
          break;
        case "End":
          target = [...positions].reverse().find(isEnabled);
          break;
        case "Space":
          // Enter already activates a focused link; Space does not.
          if (current >= 0) {
            event.preventDefault();
            links[current].click();
          }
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
      if (this.readonly || this.valueOf(item.disabled)) {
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
