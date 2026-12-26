import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderHook } from "@testing-library/react";
import { UltimateConfigProvider, useUltimateConfig } from "./ultimate-config";

describe("UltimateConfig (React)", () => {
  it("defaults ripple to true without a provider", () => {
    const { result } = renderHook(() => useUltimateConfig());
    expect(result.current.ripple).toBe(true);
  });

  it("allows disabling and re-enabling ripple via UltimateConfigProvider", () => {
    let ripple = false;
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <UltimateConfigProvider value={{ ripple }}>{children}</UltimateConfigProvider>
    );

    const { result, rerender } = renderHook(() => useUltimateConfig(), { wrapper });
    expect(result.current.ripple).toBe(false);

    ripple = true;
    rerender();
    expect(result.current.ripple).toBe(true);
  });
});
