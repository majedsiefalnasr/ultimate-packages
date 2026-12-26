/**
 * ProgressSpinner structural CSS: a copy of `@primeuix/styles` 2.0.3's
 * progressspinner rules with selectors adapted to Ultimate's DOM (GAP-064 G3-A
 * mapping). Shared by the Angular, React and Vue progress-spinner style modules
 * (ADR-082).
 */
export const style = /*css*/ `
.u-progress-spinner{position: relative;margin: 0 auto;width: 100px;height: 100px;display: inline-block;}
.u-progress-spinner::before{content: '';display: block;padding-top: 100%;}
.u-progress-spinner-spin{height: 100%;transform-origin: center center;width: 100%;position: absolute;top: 0;bottom: 0;left: 0;right: 0;margin: auto;animation: u-progressspinner-rotate 2s linear infinite;}
.u-progress-spinner-circle{stroke-dasharray: 89, 200;stroke-dashoffset: 0;stroke: dt('progressspinner.colorOne');animation: u-progressspinner-dash 1.5s ease-in-out infinite, u-progressspinner-color 6s ease-in-out infinite;stroke-linecap: round;}
@keyframes u-progressspinner-rotate{100%{transform: rotate(360deg);}}
@keyframes u-progressspinner-dash{0%{stroke-dasharray: 1, 200;stroke-dashoffset: 0;}50%{stroke-dasharray: 89, 200;stroke-dashoffset: -35px;}100%{stroke-dasharray: 89, 200;stroke-dashoffset: -124px;}}
@keyframes u-progressspinner-color{100%, 0%{stroke: dt('progressspinner.colorOne');}40%{stroke: dt('progressspinner.colorTwo');}66%{stroke: dt('progressspinner.colorThree');}80%, 90%{stroke: dt('progressspinner.colorFour');}}
`;
