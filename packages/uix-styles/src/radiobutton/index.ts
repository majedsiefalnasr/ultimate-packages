export const style = /*css*/ `
    .u-radio-button {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
    }

    .u-radio-button-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: 50%;
    }

    .u-radio-button-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        border: 1px solid dt('radiobutton.border.color');
        background: dt('radiobutton.background');
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
        transition:
            background dt('radiobutton.transition.duration'),
            color dt('radiobutton.transition.duration'),
            border-color dt('radiobutton.transition.duration'),
            box-shadow dt('radiobutton.transition.duration'),
            outline-color dt('radiobutton.transition.duration');
        outline-color: transparent;
        box-shadow: dt('radiobutton.shadow');
    }

    .u-radio-button-icon {
        transition-duration: dt('radiobutton.transition.duration');
        background: transparent;
        font-size: dt('radiobutton.icon.size');
        width: dt('radiobutton.icon.size');
        height: dt('radiobutton.icon.size');
        border-radius: 50%;
        backface-visibility: hidden;
        transform: translateZ(0) scale(0.1);
    }

    .u-radio-button:not(.p-disabled):has(.u-radio-button-input:hover) .u-radio-button-box {
        border-color: dt('radiobutton.hover.border.color');
    }

    .u-radio-button-checked .u-radio-button-box {
        border-color: dt('radiobutton.checked.border.color');
        background: dt('radiobutton.checked.background');
    }

    .u-radio-button-checked .u-radio-button-box .u-radio-button-icon {
        background: dt('radiobutton.icon.checked.color');
        transform: translateZ(0) scale(1, 1);
        visibility: visible;
    }

    .u-radio-button-checked:not(.p-disabled):has(.u-radio-button-input:hover) .u-radio-button-box {
        border-color: dt('radiobutton.checked.hover.border.color');
        background: dt('radiobutton.checked.hover.background');
    }

    .u-radio-button:not(.p-disabled):has(.u-radio-button-input:hover).u-radio-button-checked .u-radio-button-box .u-radio-button-icon {
        background: dt('radiobutton.icon.checked.hover.color');
    }

    .u-radio-button:not(.p-disabled):has(.u-radio-button-input:focus-visible) .u-radio-button-box {
        border-color: dt('radiobutton.focus.border.color');
        box-shadow: dt('radiobutton.focus.ring.shadow');
        outline: dt('radiobutton.focus.ring.width') dt('radiobutton.focus.ring.style') dt('radiobutton.focus.ring.color');
        outline-offset: dt('radiobutton.focus.ring.offset');
    }

    .u-radio-button-checked:not(.p-disabled):has(.u-radio-button-input:focus-visible) .u-radio-button-box {
        border-color: dt('radiobutton.checked.focus.border.color');
    }

    .u-radio-button.p-invalid > .u-radio-button-box {
        border-color: dt('radiobutton.invalid.border.color');
    }

    .u-radio-button.p-variant-filled .u-radio-button-box {
        background: dt('radiobutton.filled.background');
    }

    .u-radio-button.p-variant-filled.u-radio-button-checked .u-radio-button-box {
        background: dt('radiobutton.checked.background');
    }

    .u-radio-button.p-variant-filled:not(.p-disabled):has(.u-radio-button-input:hover).u-radio-button-checked .u-radio-button-box {
        background: dt('radiobutton.checked.hover.background');
    }

    .u-radio-button.p-disabled {
        opacity: 1;
    }

    .u-radio-button.p-disabled .u-radio-button-box {
        background: dt('radiobutton.disabled.background');
        border-color: dt('radiobutton.checked.disabled.border.color');
    }

    .u-radio-button-checked.p-disabled .u-radio-button-box .u-radio-button-icon {
        background: dt('radiobutton.icon.disabled.color');
    }

    .u-radio-button-sm,
    .u-radio-button-sm .u-radio-button-box {
        width: dt('radiobutton.sm.width');
        height: dt('radiobutton.sm.height');
    }

    .u-radio-button-sm .u-radio-button-icon {
        font-size: dt('radiobutton.icon.sm.size');
        width: dt('radiobutton.icon.sm.size');
        height: dt('radiobutton.icon.sm.size');
    }

    .u-radio-button-lg,
    .u-radio-button-lg .u-radio-button-box {
        width: dt('radiobutton.lg.width');
        height: dt('radiobutton.lg.height');
    }

    .u-radio-button-lg .u-radio-button-icon {
        font-size: dt('radiobutton.icon.lg.size');
        width: dt('radiobutton.icon.lg.size');
        height: dt('radiobutton.icon.lg.size');
    }
`;
