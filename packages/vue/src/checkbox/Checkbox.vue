<template>
  <div
    :class="cx('root', styleParams)"
    :data-p-checked="checked"
    :data-p-indeterminate="dIndeterminate || undefined"
    :data-p-disabled="disabled"
    :data-p="dataP"
    v-bind="getPTOptions('root')"
  >
    <input
      ref="input"
      :id="inputId"
      type="checkbox"
      :class="[cx('input'), inputClass]"
      :style="inputStyle"
      :value="value"
      :name="groupName"
      :checked="checked"
      :tabindex="tabindex"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :aria-labelledby="ariaLabelledby"
      :aria-label="ariaLabel"
      :aria-invalid="invalid || undefined"
      v-bind="getPTOptions('input')"
      @focus="onFocus"
      @blur="onBlur"
      @change="onChange"
    />
    <div :class="cx('box')" :data-p="dataP" v-bind="getPTOptions('box')">
      <slot
        name="icon"
        :checked="checked"
        :indeterminate="dIndeterminate"
        :class="cx('icon')"
        :data-p="dataP"
      >
        <UCheckIcon
          v-if="checked"
          :class="cx('icon')"
          aria-hidden="true"
          :data-p="dataP"
          v-bind="getPTOptions('icon')"
        />
        <UMinusIcon
          v-else-if="dIndeterminate"
          :class="cx('icon')"
          aria-hidden="true"
          :data-p="dataP"
          v-bind="getPTOptions('icon')"
        />
      </slot>
    </div>
  </div>
</template>

<script>
import { cn } from "@ultimate/uix-utils/classnames";
import { contains, equals } from "@ultimate/uix-utils/object";
import { CheckIcon as UCheckIcon, MinusIcon as UMinusIcon } from "@ultimate/vue-core";
import { createBaseCheckbox } from "./BaseCheckbox";

// Real rendered DOM verified against .vendor-extracted/vue/checkbox/Checkbox.vue:
// a native input[type=checkbox] carrying the state and aria attributes, plus a
// decorative div.box rendering CheckIcon/MinusIcon or the `icon` slot (scoped
// with `checked`, `indeterminate`, `class` and `dataP`). The root carries
// `data-p-checked`, `data-p-indeterminate`, `data-p-disabled` and `data-p`.
// `pt` sections get a `{ checked, indeterminate, disabled }` context, and
// `inheritAttrs` is off because the root's `ptmi` places the attributes.
//
// Inside a UCheckboxGroup the checkbox reads and writes the group's value,
// takes the group's `name` and shows the group's invalid state. The
// `@primevue/forms` integration is not ported (ADR-039).
export default {
  name: "UCheckbox",
  extends: createBaseCheckbox(),
  inheritAttrs: false,
  emits: ["change", "focus", "blur", "update:indeterminate"],
  components: { UCheckIcon, UMinusIcon },
  inject: {
    $pcCheckboxGroup: { default: undefined },
  },
  data() {
    return { dIndeterminate: this.indeterminate };
  },
  watch: {
    indeterminate(newValue) {
      this.dIndeterminate = newValue;
      this.updateIndeterminate();
    },
  },
  mounted() {
    this.updateIndeterminate();
  },
  updated() {
    this.updateIndeterminate();
  },
  computed: {
    groupName() {
      return this.$pcCheckboxGroup ? this.$pcCheckboxGroup.groupName : this.name;
    },
    checked() {
      if (this.dIndeterminate) return false;

      const value = this.$pcCheckboxGroup ? this.$pcCheckboxGroup.dValue : this.dValue;

      return this.binary ? value === this.trueValue : contains(this.value, value);
    },
    styleParams() {
      return {
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$pcCheckboxGroup ? this.$pcCheckboxGroup.invalid : this.invalid,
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
    getPTOptions(key) {
      const resolve = key === "root" ? this.ptmi : this.ptm;

      return resolve(key, {
        context: {
          checked: this.checked,
          indeterminate: this.dIndeterminate,
          disabled: this.disabled,
        },
      });
    },
    onFocus(event) {
      this.$emit("focus", event);
    },
    onBlur(event) {
      this.$emit("blur", event);
    },
    onChange(event) {
      if (this.disabled || this.readonly) {
        // The click already flipped the native state.
        event.target.checked = this.checked;
        this.updateIndeterminate();
        return;
      }

      const target = this.$pcCheckboxGroup ?? this;
      let newValue;

      if (this.binary) {
        newValue = this.dIndeterminate
          ? this.trueValue
          : this.checked
            ? this.falseValue
            : this.trueValue;
      } else {
        const current = Array.isArray(target.dValue) ? target.dValue : [];
        newValue =
          this.checked || this.dIndeterminate
            ? current.filter((item) => !equals(item, this.value))
            : [...current, this.value];
      }

      if (this.dIndeterminate) {
        this.dIndeterminate = false;
        this.$emit("update:indeterminate", false);
      }

      target.writeValue(newValue, event);
      this.$emit("change", event);
    },
    updateIndeterminate() {
      if (this.$refs.input) this.$refs.input.indeterminate = this.dIndeterminate;
    },
  },
};
</script>
