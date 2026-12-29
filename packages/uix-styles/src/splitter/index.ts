/**
 * Splitter structural CSS: a copy of `@primeuix/styles` 2.0.3's splitter with
 * selectors adapted to Ultimate's DOM (GAP-064 G3-B mapping), plus
 * `touch-action` on the gutter. Shared by the Angular, React and Vue splitter
 * style modules (ADR-082).
 */
export const style = /*css*/ `
.u-splitter{display: flex;flex-wrap: nowrap;border: 1px solid dt('splitter.border.color');background: dt('splitter.background');border-radius: dt('border.radius.md');color: dt('splitter.color');}
.u-splitter-vertical{flex-direction: column;}
.u-splitter-gutter{flex-grow: 0;flex-shrink: 0;display: flex;align-items: center;justify-content: center;z-index: 1;background: dt('splitter.gutter.background');}
.u-splitter-gutter-handle{border-radius: dt('splitter.handle.border.radius');background: dt('splitter.handle.background');transition: outline-color dt('splitter.transition.duration'), box-shadow dt('splitter.transition.duration');outline-color: transparent;}
.u-splitter-gutter-handle:focus-visible{box-shadow: dt('splitter.handle.focus.ring.shadow');outline: dt('splitter.handle.focus.ring.width') dt('splitter.handle.focus.ring.style') dt('splitter.handle.focus.ring.color');outline-offset: dt('splitter.handle.focus.ring.offset');}
.u-splitter-horizontal[data-resizing]{cursor: col-resize;user-select: none;}
.u-splitter-vertical[data-resizing]{cursor: row-resize;user-select: none;}
.u-splitter-horizontal > .u-splitter-gutter > .u-splitter-gutter-handle{height: dt('splitter.handle.size');width: 100%;}
.u-splitter-vertical > .u-splitter-gutter > .u-splitter-gutter-handle{width: dt('splitter.handle.size');height: 100%;}
.u-splitter-horizontal > .u-splitter-gutter{cursor: col-resize;}
.u-splitter-vertical > .u-splitter-gutter{cursor: row-resize;}
.u-splitter-panel{flex-grow: 1;overflow: hidden;}
.u-splitter-panel-nested{display: flex;}
.u-splitter-panel .u-splitter{flex-grow: 1;min-width: 0;min-height: 0;border: 0 none;}
.u-splitter-gutter{touch-action: none;}
`;
