import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { style } from "../src/skeleton";

const fixture = JSON.parse(
  readFileSync(
    join(
      dirname(fileURLToPath(import.meta.url)),
      "../../themes/test/fixtures/primeuix-styles-g3a.json"
    ),
    "utf8"
  )
) as { modules: Record<string, string> };

const normalize = (css: string) => css.replace(/\s+/g, "");

describe("uix-styles/skeleton", () => {
  it("is the upstream module on the wave class, plus the Ultimate root positioning", () => {
    // Ultimate marks the animated state with `u-skeleton-wave` instead of
    // upstream's `p-skeleton-animation-none` opt-out, and keeps upstream's
    // inline `position: relative` as a rule.
    const upstream = fixture.modules
      .skeleton!.replace(/\.p-skeleton::after/g, ".u-skeleton-wave::after")
      .replace(/\.p-skeleton-animation-none::after\s*\{[^}]*\}/, "")
      .replace(/\bp-skeleton/g, "u-skeleton");
    expect(normalize(style)).toBe(normalize(`${upstream} .u-skeleton { position: relative; }`));
  });
});
