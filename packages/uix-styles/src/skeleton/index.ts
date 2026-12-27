/**
 * Skeleton structural CSS: the applicable `@primeuix/styles` 2.0.3 skeleton
 * rules with selectors adapted to Ultimate's DOM (GAP-064 G3-A mapping). The
 * animated state is `u-skeleton-wave`, and the root positioning PrimeNG and
 * PrimeVue set inline is a rule here. Shared by the Angular, React and Vue
 * skeleton style modules (ADR-082).
 */
export const style = /*css*/ `
.u-skeleton{display: block;overflow: hidden;background: dt('skeleton.background');border-radius: dt('skeleton.border.radius');}
.u-skeleton-wave::after{content: '';animation: u-skeleton-animation 1.2s infinite;height: 100%;left: 0;position: absolute;right: 0;top: 0;transform: translateX(-100%);z-index: 1;background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));}
[dir='rtl'] .u-skeleton-wave::after{animation-name: u-skeleton-animation-rtl;}
.u-skeleton-circle{border-radius: 50%;}
@keyframes u-skeleton-animation{from{transform: translateX(-100%);}to{transform: translateX(100%);}}
@keyframes u-skeleton-animation-rtl{from{transform: translateX(100%);}to{transform: translateX(-100%);}}
.u-skeleton{position: relative;}
`;
