export const style = /*css*/ `
    .u-scroller {
        position: relative;
        overflow: auto;
        contain: strict;
        transform: translateZ(0);
        will-change: scroll-position;
        outline: 0 none;
    }

    .u-scroller-content {
        position: absolute;
        top: 0;
        left: 0;
        min-height: 100%;
        min-width: 100%;
        will-change: transform;
    }

    .u-scroller-spacer {
        position: absolute;
        top: 0;
        left: 0;
        height: 1px;
        width: 1px;
        transform-origin: 0 0;
        pointer-events: none;
    }

    .u-scroller-loader {
        position: sticky;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .u-scroller-loader-mask {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .u-scroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }

    .u-scroller-loading > .u-scroller-content,
    .u-scroller-content-loading {
        transform: none !important;
        min-height: 0;
        position: sticky;
    }

    .u-scroller-inline .u-scroller-content {
        position: static;
    }

    .u-scroller-horizontal > .u-scroller-content {
        display: flex;
    }

    .u-scroller-row {
        display: flex;
    }
`;
