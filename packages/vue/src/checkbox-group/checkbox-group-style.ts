import type { StyleModule } from "@ultimate/vue-core";
import { style as checkboxGroupCss } from "@ultimate/uix-styles/checkboxgroup";

/**
 * Ultimate-owned adaptation of PrimeVue's `CheckboxGroupStyle`. The CSS is the
 * shared `@ultimate/uix-styles/checkboxgroup` module (ADR-082).
 */
const css = /*css*/ `
    ${checkboxGroupCss}
`;

const classes = {
  root: "u-checkbox-group u-component",
};

export const checkboxGroupStyleModule: StyleModule = { css, classes };
