<template>
  <div
    :class="cx('root', styleParams)"
    :data-p-checked="checked"
    :data-p-disabled="disabled"
    :data-p="dataP"
    v-bind="getPTOptions('root')"
  >
    <input
      ref="input"
      type="radio"
      :id="inputId"
      :class="[cx('input'), inputClass]"
      :style="inputStyle"
      :value="value"
      :name="name"
      :checked="checked"
      :tabindex="tabindex"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :aria-labelledby="ariaLabelledby"
      :aria-label="ariaLabel"
      :aria-invalid="invalid || undefined"
      v-bind="getPTOptions('input')"
      @change="onChange"
      @focus="onFocus"
      @blur="onBlur"
    />
    <div :class="cx('box')" :data-p="dataP" v-bind="getPTOptions('box')">
      <div :class="cx('icon')" :data-p="dataP" v-bind="getPTOptions('icon')" />
    </div>
  </div>
</template>

<script>
import { cn } from "@ultimate/uix-utils/classnames";
import { createBaseRadioButton } from "./BaseRadioButton";

// Live radio buttons. The browser unchecks the previous native radio of a group,
// but this component's own `dValue` would stay set, so a sibling kept its checked
// class. On selection, the radios with the same `name` in the same form owner are
// cleared. Private to this file: no group component or public registry.
const radios = new Set();

// Real rendered DOM verified against .vendor-extracted/vue/radiobutton/RadioButton.vue
// (this task's own Step 1): dual-element pattern — a real native
// input[type=radio] carrying checked/disabled/readonly/required/tabindex/
// name/aria-labelledby/aria-label/aria-invalid, plus a separate decorative
// div.box/div.icon pair, matching UCheckbox's own established shape.
//
// $pcRadioButtonGroup ambient-context injection is NOT ported (out of this
// task's scope — no RadioButtonGroup capability is part of Batch 1's §3
// list): `checked`/`onChange` operate on this component's own dValue
// directly via writeValue(), never a radio-group ambient context — same
// boundary cut UCheckbox's own doc comment already documents for
// $pcCheckboxGroup.
//
// `pt` sections get a `{ checked, disabled }` context, and `inheritAttrs` is off
// because the root's `ptmi` places the attributes.
export default {
  name: "URadioButton",
  extends: createBaseRadioButton(),
  inheritAttrs: false,
  emits: ["change", "focus", "blur"],
  mounted() {
    radios.add(this);
  },
  beforeUnmount() {
    radios.delete(this);
  },
  computed: {
    checked() {
      return this.dValue != null && (this.binary ? !!this.dValue : this.dValue === this.value);
    },
    styleParams() {
      return {
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.invalid,
        variant: this.resolvedVariant,
        size: this.size,
      };
    },
    dataP() {
      return cn({
        invalid: this.invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.resolvedVariant === "filled",
        [this.size]: this.size,
      });
    },
  },
  methods: {
    /** Focuses the native input. */
    focus() {
      this.$refs.input.focus();
    },
    getPTOptions(key) {
      const resolve = key === "root" ? this.ptmi : this.ptm;

      return resolve(key, { context: { checked: this.checked, disabled: this.disabled } });
    },
    clearSiblings() {
      if (!this.name) return;

      const form = this.$refs.input.form;

      for (const radio of radios) {
        if (radio !== this && radio.name === this.name && radio.$refs.input?.form === form) {
          radio.dValue = null;
        }
      }
    },
    onChange(event) {
      if (this.disabled || this.readonly) return;

      const newValue = this.binary ? !this.checked : this.value;
      this.writeValue(newValue, event);
      this.clearSiblings();
      this.$emit("change", event);
    },
    onFocus(event) {
      this.$emit("focus", event);
    },
    onBlur(event) {
      this.$emit("blur", event);
    },
  },
};
</script>
