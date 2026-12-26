<template>
  <div
    :class="cx('root', { orientation })"
    role="meter"
    :aria-valuemin="min"
    :aria-valuemax="max"
    :aria-valuenow="totalPercent"
    v-bind="ptmi('root')"
  >
    <template v-if="labelPosition === 'start'">
      <slot
        v-if="$slots.label"
        name="label"
        :value="value"
        :totalPercent="totalPercent"
        :percentages="percentages"
      />
      <ol v-else :class="cx('labelList', { labelOrientation })" v-bind="ptm('labelList')">
        <li v-for="(item, index) in value" :key="index" :class="cx('label')" v-bind="ptm('label')">
          <i
            v-if="item.icon"
            :class="[cx('labelIcon'), item.icon]"
            :style="{ color: item.color }"
            v-bind="ptm('labelIcon')"
          ></i>
          <span
            v-else
            :class="cx('labelMarker')"
            :style="{ backgroundColor: item.color }"
            v-bind="ptm('labelMarker')"
          ></span>
          <span :class="cx('labelText')" v-bind="ptm('labelText')">
            {{ item.label }} ({{ roundedPercentValue(item.value) }})
          </span>
        </li>
      </ol>
    </template>

    <slot
      v-if="$slots.start"
      name="start"
      :value="value"
      :totalPercent="totalPercent"
      :percentages="percentages"
      :cumulativePercentages="cumulativePercentages"
    />

    <div :class="cx('meters')" v-bind="ptm('meters')">
      <template v-for="(item, index) in value" :key="index">
        <slot
          v-if="$slots.meter"
          name="meter"
          :value="item"
          :index="index"
          :orientation="orientation"
          :size="roundedPercentValue(item.value)"
          :totalPercent="totalPercent"
          :class="cx('meter')"
        />
        <span
          v-else-if="roundedPercent(item.value) > 0"
          :class="cx('meter')"
          :style="meterStyle(item)"
          v-bind="ptm('meter', { context: { value: item, index } })"
        ></span>
      </template>
    </div>

    <slot
      v-if="$slots.end"
      name="end"
      :value="value"
      :totalPercent="totalPercent"
      :percentages="percentages"
      :cumulativePercentages="cumulativePercentages"
    />

    <template v-if="labelPosition === 'end'">
      <slot
        v-if="$slots.label"
        name="label"
        :value="value"
        :totalPercent="totalPercent"
        :percentages="percentages"
      />
      <ol v-else :class="cx('labelList', { labelOrientation })" v-bind="ptm('labelList')">
        <li v-for="(item, index) in value" :key="index" :class="cx('label')" v-bind="ptm('label')">
          <i
            v-if="item.icon"
            :class="[cx('labelIcon'), item.icon]"
            :style="{ color: item.color }"
            v-bind="ptm('labelIcon')"
          ></i>
          <span
            v-else
            :class="cx('labelMarker')"
            :style="{ backgroundColor: item.color }"
            v-bind="ptm('labelMarker')"
          ></span>
          <span :class="cx('labelText')" v-bind="ptm('labelText')">
            {{ item.label }} ({{ roundedPercentValue(item.value) }})
          </span>
        </li>
      </ol>
    </template>
  </div>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `MeterGroup` component (see
// .vendor-extracted/vue/metergroup/MeterGroup.vue). Extends
// `createBaseMeterGroup()` (inheriting `pt`, `ptOptions`, `unstyled`, `dt`),
// binds `ptmi('root')` on the root meter element with `inheritAttrs: false`,
// retains unrounded fractional precision for segment sizing while rounding
// legend text and visibility filtering (matching pinned PrimeVue runtime),
// and supports `labelPosition`, `labelOrientation`, and the `label`, `meter`,
// `start`, and `end` slots.
import { createBaseMeterGroup } from "./BaseMeterGroup";

export default {
  name: "UMeterGroup",
  extends: createBaseMeterGroup(),
  inheritAttrs: false,
  computed: {
    // Running raw sums of the item values, as PrimeVue's `percentages` returns them.
    percentages() {
      let running = 0;
      return (this.value || []).map((item) => (running += item.value || 0));
    },
    cumulativePercentages() {
      return this.percentages.map((sum) => this.roundedPercent(sum));
    },
    totalPercent() {
      const sum = (this.value || []).reduce((total, item) => total + (item.value || 0), 0);
      return this.roundedPercent(sum);
    },
  },
  methods: {
    percent(meter = 0) {
      if (this.max === this.min) return 100;
      const percentOfItem = ((meter - this.min) / (this.max - this.min)) * 100;
      return Math.max(0, Math.min(100, percentOfItem));
    },
    roundedPercent(meter = 0) {
      return Math.round(this.percent(meter));
    },
    percentValue(meter) {
      return `${this.percent(meter)}%`;
    },
    roundedPercentValue(meter) {
      return `${this.roundedPercent(meter)}%`;
    },
    meterStyle(item) {
      return {
        background: item.color,
        width: this.orientation === "horizontal" ? this.percentValue(item.value) : undefined,
        height: this.orientation === "vertical" ? this.percentValue(item.value) : undefined,
      };
    },
  },
};
</script>
