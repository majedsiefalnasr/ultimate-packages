import { style as css } from "@ultimate/uix-styles/steps";

/**
 * Ultimate-owned adaptation of PrimeNG's `StepsStyle` (see
 * `.vendor-extracted/ng/steps/style/stepsstyle.ts`), shaped to match
 * `UBaseComponent`'s `styleModule: {css, classes}` contract; the CSS comes from
 * `@ultimate/uix-styles/steps` (ADR-082).
 * The mapping of that CSS onto this component's DOM (GAP-064 G3-C1) is
 * `packages/themes/test/utils/g3c1-port.mjs`.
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
  itemLabel: "u-steps-item-label",
};

export const stepsStyleModule = { css, classes };
