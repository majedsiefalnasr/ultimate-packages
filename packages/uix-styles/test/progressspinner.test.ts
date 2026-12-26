import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { style } from "../src/progressspinner";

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

describe("uix-styles/progressspinner", () => {
  it("matches the upstream module after the selector, keyframe and camelCase token renames", () => {
    const upstream = fixture.modules.progressspinner
      .replace(/\.p-progressspinner/g, ".u-progress-spinner")
      .replace(/\bp-progressspinner/g, "u-progressspinner")
      .replace(
        /color\.(one|two|three|four)/g,
        (_, n: string) => `color${n[0]!.toUpperCase()}${n.slice(1)}`
      );
    expect(normalize(style)).toBe(normalize(upstream));
  });
});
