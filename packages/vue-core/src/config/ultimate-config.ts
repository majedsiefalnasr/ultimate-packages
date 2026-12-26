import { reactive } from "vue";

export interface UltimateConfig {
  /** Whether to enable the ripple effect on interactive components. Defaults to `true`. */
  ripple: boolean;
}

/**
 * Minimal reactive global configuration for Ultimate Vue components and
 * directives (matching Angular's `UltimateConfig` default of `true`).
 */
export const ultimateConfig: UltimateConfig = reactive({
  ripple: true,
});

export function setUltimateRipple(enabled: boolean): void {
  ultimateConfig.ripple = enabled;
}
