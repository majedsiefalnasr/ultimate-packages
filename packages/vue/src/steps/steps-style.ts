import { style as css } from "@ultimate/uix-styles/steps";

import type { StyleModule } from "@ultimate/vue-core";

/**
 * Ultimate-owned adaptation of PrimeVue's `StepsStyle` (see
 * `.vendor-extracted/vue/steps/style/StepsStyle.js`), shaped to match
 * `createBaseComponent`'s `styleModule: {css, classes}` contract; the CSS comes from
 * `@ultimate/uix-styles/steps` (ADR-082).
 * GAP-064 G3-C1: the css below is the applicable @primeuix/styles 2.0.3 structural CSS mapped to this component's DOM (see packages/themes/test/utils/g3c1-port.mjs).
 */

const classes = {
  root: () => ["u-steps u-component"],
  list: "u-steps-list",
  item: (params: Record<string, unknown> = {}) => [
    "u-steps-item",
    {
      "u-steps-item-active": Boolean(params.active),
      "u-steps-item-disabled": Boolean(params.disabled),
    },
  ],
  itemLink: "u-steps-item-link",
  itemNumber: "u-steps-item-number",
  itemLabel: "u-steps-item-label",
};

export const stepsStyleModule: StyleModule = { css, classes };
