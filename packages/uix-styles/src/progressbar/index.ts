/**
 * ProgressBar structural CSS: a copy of `@primeuix/styles` 2.0.3's progressbar
 * with selectors adapted to Ultimate's DOM (GAP-064 G3-A mapping). Shared by
 * the Angular, React and Vue progress bar style modules (ADR-082).
 */
export const style = /*css*/ `
.u-progress-bar{display: block;position: relative;overflow: hidden;height: dt('progressbar.height');background: dt('progressbar.background');border-radius: dt('progressbar.border.radius');}
.u-progress-bar-value{margin: 0;background: dt('progressbar.value.background');}
.u-progress-bar-label{color: dt('progressbar.label.color');font-size: dt('progressbar.label.font.size');font-weight: dt('progressbar.label.font.weight');}
.u-progress-bar:not(.u-progress-bar-indeterminate) .u-progress-bar-value{height: 100%;width: 0%;position: absolute;display: none;display: flex;align-items: center;justify-content: center;overflow: hidden;transition: width 1s ease-in-out;}
.u-progress-bar:not(.u-progress-bar-indeterminate) .u-progress-bar-label{display: inline-flex;}
.u-progress-bar-indeterminate .u-progress-bar-value::before{content: '';position: absolute;background: inherit;inset-block-start: 0;inset-inline-start: 0;inset-block-end: 0;will-change: inset-inline-start, inset-inline-end;animation: u-progressbar-indeterminate-anim 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;}
.u-progress-bar-indeterminate .u-progress-bar-value::after{content: '';position: absolute;background: inherit;inset-block-start: 0;inset-inline-start: 0;inset-block-end: 0;will-change: inset-inline-start, inset-inline-end;animation: u-progressbar-indeterminate-anim-short 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) infinite;animation-delay: 1.15s;}
@keyframes u-progressbar-indeterminate-anim{0%{inset-inline-start: -35%;inset-inline-end: 100%;}60%{inset-inline-start: 100%;inset-inline-end: -90%;}100%{inset-inline-start: 100%;inset-inline-end: -90%;}}
@-webkit-keyframes u-progressbar-indeterminate-anim{0%{inset-inline-start: -35%;inset-inline-end: 100%;}60%{inset-inline-start: 100%;inset-inline-end: -90%;}100%{inset-inline-start: 100%;inset-inline-end: -90%;}}
@keyframes u-progressbar-indeterminate-anim-short{0%{inset-inline-start: -200%;inset-inline-end: 100%;}60%{inset-inline-start: 107%;inset-inline-end: -8%;}100%{inset-inline-start: 107%;inset-inline-end: -8%;}}
@-webkit-keyframes u-progressbar-indeterminate-anim-short{0%{inset-inline-start: -200%;inset-inline-end: 100%;}60%{inset-inline-start: 107%;inset-inline-end: -8%;}100%{inset-inline-start: 107%;inset-inline-end: -8%;}}
`;
