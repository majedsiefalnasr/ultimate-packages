/**
 * Inplace structural CSS: a copy of `@primeuix/styles` 2.0.3's inplace with
 * selectors adapted to Ultimate's DOM (GAP-064 G3-B mapping). Shared by the
 * Angular, React and Vue inplace style modules (ADR-082).
 */
export const style = /*css*/ `
.u-inplace-display[data-p-disabled="true"], .u-inplace-display[data-p-disabled="true"] *{cursor: default;pointer-events: none;user-select: none;}
.u-inplace-display[data-p-disabled="true"]{opacity: dt('disabled.opacity');}
.u-inplace-display{display: inline-block;cursor: pointer;border: 1px solid transparent;padding: dt('inplace.padding');border-radius: dt('inplace.border.radius');transition: background dt('inplace.transition.duration'), color dt('inplace.transition.duration'), outline-color dt('inplace.transition.duration'), box-shadow dt('inplace.transition.duration');outline-color: transparent;}
.u-inplace-display:not([data-p-disabled="true"]):hover{background: dt('inplace.display.hover.background');color: dt('inplace.display.hover.color');}
.u-inplace-display:focus-visible{box-shadow: dt('inplace.focus.ring.shadow');outline: dt('inplace.focus.ring.width') dt('inplace.focus.ring.style') dt('inplace.focus.ring.color');outline-offset: dt('inplace.focus.ring.offset');}
.u-inplace-content{display: block;}
`;
