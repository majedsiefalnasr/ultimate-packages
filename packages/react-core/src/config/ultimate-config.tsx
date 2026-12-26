import * as React from "react";

export interface UltimateConfig {
  /** Whether to enable the ripple effect on interactive components. Defaults to `false`, as in Prime. */
  ripple: boolean;
}

const DEFAULT_CONFIG: UltimateConfig = {
  ripple: false,
};

const UltimateConfigContext = React.createContext<UltimateConfig>(DEFAULT_CONFIG);

export interface UltimateConfigProviderProps {
  value?: Partial<UltimateConfig>;
  children?: React.ReactNode;
}

/**
 * Provides minimal global configuration for Ultimate React components.
 * Currently carries the `ripple` flag (matching Angular's `UltimateConfig`
 * default of `false`).
 */
export function UltimateConfigProvider({
  value,
  children,
}: UltimateConfigProviderProps): React.ReactElement {
  const merged = React.useMemo<UltimateConfig>(
    () => ({
      ripple: value?.ripple ?? DEFAULT_CONFIG.ripple,
    }),
    [value?.ripple]
  );

  return <UltimateConfigContext.Provider value={merged}>{children}</UltimateConfigContext.Provider>;
}

export function useUltimateConfig(): UltimateConfig {
  return React.useContext(UltimateConfigContext);
}
