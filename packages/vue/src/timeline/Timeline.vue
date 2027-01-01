<template>
  <ol :class="cx('root', { layout, align })" v-bind="ptmi('root')" :data-p="dataP">
    <li
      v-for="(event, index) of value"
      :key="getKey(event, index)"
      :class="cx('event')"
      v-bind="getPTOptions('event', index)"
      :data-p="dataP"
    >
      <div
        :class="cx('eventOpposite')"
        v-bind="getPTOptions('eventOpposite', index)"
        :data-p="dataP"
      >
        <slot name="opposite" :item="event" :index="index"></slot>
      </div>
      <div
        :class="cx('eventSeparator')"
        v-bind="getPTOptions('eventSeparator', index)"
        :data-p="dataP"
      >
        <slot name="marker" :item="event" :index="index">
          <div
            :class="cx('eventMarker')"
            v-bind="getPTOptions('eventMarker', index)"
            :data-p="dataP"
          ></div>
        </slot>
        <slot v-if="index !== value.length - 1" name="connector" :item="event" :index="index">
          <div
            :class="cx('eventConnector')"
            v-bind="getPTOptions('eventConnector', index)"
            :data-p="dataP"
          ></div>
        </slot>
      </div>
      <div :class="cx('eventContent')" v-bind="getPTOptions('eventContent', index)" :data-p="dataP">
        <slot name="content" :item="event" :index="index"></slot>
      </div>
    </li>
  </ol>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Timeline` component (see
// .vendor-extracted/vue/timeline/Timeline.vue). Confirmed against real
// source (all 3 frameworks): extends the bare `BaseComponent` tier (no
// v-model/writeValue) — a display component visualizing a series of
// chained events, never a form control.
//
// Keeps PrimeVue's semantic `<ol>`/`<li>` markup, `value`/`align`/`layout`/
// `dataKey` surface, scoped slots (`opposite`, `marker`, `connector`,
// `content`) receiving `{ item, index }`, `data-p`, and `pt`/`ptOptions`/
// `unstyled`/`dt` via `createBaseComponent`.
import { cn, resolveFieldData } from "@ultimate/uix-utils";
import { createBaseTimeline } from "./BaseTimeline";

export default {
  name: "UTimeline",
  extends: createBaseTimeline(),
  inheritAttrs: false,
  methods: {
    getKey(item, index) {
      return this.dataKey ? resolveFieldData(item, this.dataKey) : index;
    },
    getPTOptions(key, index) {
      return this.ptm(key, {
        context: {
          index,
          count: this.value.length,
        },
      });
    },
  },
  computed: {
    dataP() {
      return cn({
        [this.layout]: this.layout,
        [this.align]: this.align,
      });
    },
  },
};
</script>
