import { style as css } from "@ultimate/uix-styles/steps";

import type { StyleModule } from "@ultimate/react-core";

/**
 * Ultimate-owned adaptation of PrimeReact's `StepsBase` style (see
 * `.vendor-extracted/react/steps/StepsBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract; the CSS comes from
 * `@ultimate/uix-styles/steps` (ADR-082), shared with Angular and Vue.
 */

const classes = {
  root: () => ["u-steps u-component"],
  list: "u-steps-list",
  item: (params: { active?: boolean; disabled?: boolean } = {}) => [
    "u-steps-item",
    { "u-steps-item-active": params.active, "u-steps-item-disabled": params.disabled },
  ],
  itemLink: "u-steps-item-link",
  itemNumber: "u-steps-item-number",
  itemIcon: "u-steps-item-icon",
  itemLabel: "u-steps-item-label",
};

export const stepsStyleModule: StyleModule = { css, classes };
