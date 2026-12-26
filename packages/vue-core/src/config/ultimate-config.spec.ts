import { afterEach, describe, expect, it } from "vitest";
import { setUltimateRipple, ultimateConfig } from "./ultimate-config";

afterEach(() => {
  ultimateConfig.ripple = true;
});

describe("ultimateConfig (Vue)", () => {
  it("defaults ripple to true", () => {
    expect(ultimateConfig.ripple).toBe(true);
  });

  it("updates ripple reactively via setUltimateRipple", () => {
    setUltimateRipple(false);
    expect(ultimateConfig.ripple).toBe(false);
    setUltimateRipple(true);
    expect(ultimateConfig.ripple).toBe(true);
  });
});
