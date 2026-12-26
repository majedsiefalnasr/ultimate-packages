import { reactive } from "vue";

export interface UltimateConfig {
  /** Whether to enable the ripple effect on interactive components. Defaults to `false`, as in Prime. */
  ripple: boolean;
}

/**
 * Minimal reactive global configuration for Ultimate Vue components and
 * directives (matching Angular's `UltimateConfig` default of `false`).
 */
export const ultimateConfig: UltimateConfig = reactive({
  ripple: false,
});

export function setUltimateRipple(enabled: boolean): void {
  ultimateConfig.ripple = enabled;
}
