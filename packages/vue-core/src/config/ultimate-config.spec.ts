import { afterEach, describe, expect, it } from "vitest";
import { setUltimateRipple, ultimateConfig } from "./ultimate-config";

afterEach(() => {
  ultimateConfig.ripple = false;
});

describe("ultimateConfig (Vue)", () => {
  it("defaults ripple to false", () => {
    expect(ultimateConfig.ripple).toBe(false);
  });

  it("updates ripple reactively via setUltimateRipple", () => {
    setUltimateRipple(true);
    expect(ultimateConfig.ripple).toBe(true);
    setUltimateRipple(false);
    expect(ultimateConfig.ripple).toBe(false);
  });
});
