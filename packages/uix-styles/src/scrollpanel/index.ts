/**
 * ScrollPanel structural CSS shared by Angular, React and Vue (ADR-082).
 * Layout follows Prime's pinned ScrollPanel sources with Ultimate selectors.
 */
export const style = /*css*/ `
.u-scroll-panel-content-container{overflow: hidden;width: 100%;height: 100%;position: relative;z-index: 1;float: left;}
.u-scroll-panel-content{height: calc(100% + calc(2 * dt('scrollpanel.bar.size')));width: calc(100% + calc(2 * dt('scrollpanel.bar.size')));padding-inline: 0 calc(2 * dt('scrollpanel.bar.size'));padding-block: 0 calc(2 * dt('scrollpanel.bar.size'));position: relative;overflow: auto;box-sizing: border-box;scrollbar-width: none;}
.u-scroll-panel-content::-webkit-scrollbar{display: none;}
.u-scroll-panel-bar{position: relative;border-radius: dt('scrollpanel.bar.border.radius');z-index: 2;cursor: pointer;opacity: 0;outline-color: transparent;background: dt('scrollpanel.bar.background');border: 0 none;transition: outline-color dt('scrollpanel.transition.duration'), opacity dt('scrollpanel.transition.duration');}
.u-scroll-panel-bar:focus-visible{box-shadow: dt('scrollpanel.bar.focus.ring.shadow');outline: dt('scrollpanel.bar.focus.ring.width') dt('scrollpanel.bar.focus.ring.style') dt('scrollpanel.bar.focus.ring.color');outline-offset: dt('scrollpanel.bar.focus.ring.offset');}
.u-scroll-panel-bar-y{width: dt('scrollpanel.bar.size');inset-block-start: 0;}
.u-scroll-panel-bar-x{height: dt('scrollpanel.bar.size');inset-block-end: 0;}
.u-scroll-panel-bar-hidden{visibility: hidden;}
.u-scroll-panel:hover .u-scroll-panel-bar, .u-scroll-panel:active .u-scroll-panel-bar, .u-scroll-panel-bar:focus-visible{opacity: 1;}
.u-scroll-panel-bar-grabbed{user-select: none;}
/* Zero specificity, so a consumer class can override the host display. */
:where(.u-scroll-panel){display: block;}
.u-scroll-panel{position: relative;}
`;
