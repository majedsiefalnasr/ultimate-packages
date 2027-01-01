import type { StyleModule } from "@ultimate/react-core";

/**
 * Ultimate-owned adaptation of PrimeReact's `BreadCrumbBase`'s style
 * registration (see `.vendor-extracted/react/breadcrumb/BreadCrumbBase.js`),
 * shaped to match `useComponentBase`'s `StyleModule` contract — no
 * `@ultimate/uix-styles/breadcrumb` entry exists yet, so `css`/`classes`
 * are authored locally (same precedent as `menuStyleModule`'s own locally
 * authored `css`/`classes`).
 */
const css = /*css*/ `
.u-breadcrumb-menuitem[data-u-disabled="true"], .u-breadcrumb-menuitem[data-u-disabled="true"] *{cursor: default;pointer-events: none;user-select: none;}
.u-breadcrumb-menuitem[data-u-disabled="true"]{opacity: dt('disabled.opacity');}
.u-breadcrumb{background: dt('breadcrumb.background');padding: dt('breadcrumb.padding');overflow-x: auto;}
.u-breadcrumb-menu{margin: 0;padding: 0;list-style-type: none;display: flex;align-items: center;flex-wrap: nowrap;gap: dt('breadcrumb.gap');}
.u-breadcrumb-separator{display: flex;align-items: center;color: dt('breadcrumb.separator.color');}
.u-breadcrumb::-webkit-scrollbar{display: none;}
.u-breadcrumb-action{cursor: pointer;text-decoration: none;display: flex;align-items: center;gap: dt('breadcrumb.item.gap');transition: background dt('breadcrumb.transition.duration'), color dt('breadcrumb.transition.duration'), outline-color dt('breadcrumb.transition.duration'), box-shadow dt('breadcrumb.transition.duration');border-radius: dt('breadcrumb.item.border.radius');outline-color: transparent;color: dt('breadcrumb.item.color');}
.u-breadcrumb-action:focus-visible{box-shadow: dt('breadcrumb.item.focus.ring.shadow');outline: dt('breadcrumb.item.focus.ring.width') dt('breadcrumb.item.focus.ring.style') dt('breadcrumb.item.focus.ring.color');outline-offset: dt('breadcrumb.item.focus.ring.offset');}
.u-breadcrumb-action:hover .u-breadcrumb-label{color: dt('breadcrumb.item.hover.color');}
.u-breadcrumb-label{transition: inherit;}
.u-breadcrumb-icon{color: dt('breadcrumb.item.icon.color');transition: inherit;}
.u-breadcrumb-action:hover .u-breadcrumb-icon{color: dt('breadcrumb.item.icon.hover.color');}
`;

const classes = {
  root: "u-breadcrumb u-component",
  menu: "u-breadcrumb-menu",
  home: "u-breadcrumb-home u-breadcrumb-menuitem",
  menuitem: (params: { item?: boolean } = {}) => [
    "u-breadcrumb-menuitem",
    { "u-breadcrumb-item": !!params.item },
  ],
  action: "u-breadcrumb-action",
  icon: "u-breadcrumb-icon",
  label: "u-breadcrumb-label",
  separator: "u-breadcrumb-separator",
  separatorIcon: "u-breadcrumb-separator-icon",
};

export const breadcrumbStyleModule: StyleModule = { css, classes };
