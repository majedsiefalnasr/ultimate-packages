/**
 * Ripple structural CSS: adapted from `@primeuix/styles` 2.0.3's ripple module
 * and PrimeNG's `ripplestyle.ts` extras (`docs/prime-reference/components/ripple.md:98-99`),
 * with selectors adapted to Ultimate's `u-*` prefix. Shared by the Angular,
 * React, and Vue ripple style modules (ADR-074, ADR-082).
 */
export const style = /*css*/ `
.u-ripple {
  overflow: hidden;
  position: relative;
}

.u-ink {
  display: block;
  position: absolute;
  background: dt('ripple.background');
  border-radius: 100%;
  transform: scale(0);
  pointer-events: none;
}

.u-ink-active {
  animation: u-ripple 0.4s linear;
}

.u-ripple-disabled .u-ink {
  display: none !important;
}

@keyframes u-ripple {
  100% {
    opacity: 0;
    transform: scale(2.5);
  }
}
`;
