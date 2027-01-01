import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import ts from "typescript";
import { inventory } from "./pilot.mjs";

const families = [
  "accordion",
  "accordion-panel",
  "accordion-header",
  "accordion-content",
  "tabs",
  "stepper",
  "steps",
];
const read = (path) => readFileSync(path, "utf8");
const load = () => JSON.parse(read("scripts/inventory/vue-disclosure-steps.json"));
const run = (input) => inventory({ root: process.cwd(), input });

test("Vue disclosure and steps reconcile every scoped source and public entry", () => {
  const input = load();
  assert.deepEqual(run(input).problems, []);
  assert.deepEqual(input.records.map((r) => r.id).sort(), families.map((f) => `vue.${f}`).sort());
  const listed = execFileSync(
    "git",
    ["ls-files", ...families.map((f) => `packages/vue/src/${f}/`)],
    { encoding: "utf8" }
  )
    .trim()
    .split("\n");
  const accounted = [
    ...input.records.flatMap((r) => r.files),
    ...input.dispositions.map((d) => d.path),
  ];
  assert.deepEqual(accounted.sort(), listed.sort());
  assert.equal(listed.length, 51);
  assert.equal(input.dispositions.length, 16);
  assert.equal(new Set(accounted).size, listed.length);
  assert.equal(input.records.flatMap((r) => r.exports).length, 48);
  const manifest = JSON.parse(read("packages/vue/package.json"));
  const entries = input.packages[0].entries;
  const rootBarrel = read("packages/vue/src/index.ts");
  assert.equal(manifest.exports["."].import, "./dist/index.mjs");
  assert.equal(entries.length, families.length * 2);
  for (const f of families) {
    const familySource = `packages/vue/src/${f}/index.ts`;
    assert.ok(rootBarrel.includes(`export * from "./${f}";`));
    assert.equal(
      entries.filter((entry) => entry.subpath === "." && entry.source === familySource).length,
      1
    );
    assert.equal(
      entries.filter((entry) => entry.subpath === `./${f}` && entry.source === familySource).length,
      1
    );
    assert.equal(manifest.exports[`./${f}`].import, `./dist/${f}/index.mjs`);
    assert.ok(read("packages/vue/tsup.config.ts").includes(`"${f}/index"`));
  }
  const missing = load();
  missing.records[0].files.pop();
  assert.ok(run(missing).problems.some((p) => p.kind === "disposition"));
  const invented = load();
  invented.records[0].exports.push("@ultimate/vue#InventedDisclosure");
  assert.ok(run(invented).problems.some((p) => p.kind === "export"));
});

test("owned declarations, compositions and contracts have consumer interpretations", () => {
  for (const record of load().records) {
    for (const file of record.files.filter((f) => f.endsWith(".ts") && !f.endsWith("/index.ts"))) {
      const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true);
      for (const statement of source.statements) {
        if (!statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
        const names = ts.isVariableStatement(statement)
          ? statement.declarationList.declarations.map((d) => d.name.getText(source))
          : [statement.name?.getText(source)].filter(Boolean);
        for (const name of names) assert.ok(record.surface.includes(name), `${file}#${name}`);
      }
    }
    for (const file of record.files.filter((f) => f.endsWith(".vue"))) {
      const name = /name: "(\w+)"/.exec(read(file))[1];
      assert.ok(record.surface.includes(name), `${file}#${name}`);
    }
  }
  const metadataRecords = execFileSync(
    "git",
    ["ls-files", "packages/component-metadata/src/records/"],
    { encoding: "utf8" }
  )
    .trim()
    .split("\n");
  for (const family of families)
    assert.ok(metadataRecords.includes(`packages/component-metadata/src/records/${family}.ts`));
  const input = load();
  const attempts = JSON.parse(read("docs/inventory/vue-disclosure-steps/product-attempts.json"));
  for (const record of input.records) {
    if (record.id === "vue.steps") {
      assert.ok(record.relationships.includes("package.ultimate.uix-styles.steps"));
      assert.ok(record.relationships.includes("package.ultimate.component-metadata.records"));
      assert.ok(
        read("packages/vue/src/steps/steps-style.ts").includes("@ultimate/uix-styles/steps")
      );
    } else if (record.id === "vue.stepper") {
      assert.ok(record.surface.includes("@ultimate/uix-styles/stepper"));
      assert.ok(record.surface.includes("Metadata: STEPPER_METADATA."));
      assert.ok(record.relationships.includes("package.ultimate.component-metadata.records"));
      assert.ok(record.files.some((path) => read(path).includes("@ultimate/uix-styles/stepper")));
    } else {
      assert.ok(record.surface.includes("No direct UIX style-module import"));
      assert.ok(
        record.files.every(
          (path) => !/\b(?:from|import)\s*(?:\(\s*)?["']@ultimate\/uix-styles\//.test(read(path))
        )
      );
    }
    const verified = record.claims.filter((claim) => claim.state === "verified");
    assert.equal(verified.length, 1);
    assert.equal(verified[0].revision, input.revision);
    assert.equal(verified[0].outcome, "passed");
    assert.equal(
      verified[0].output,
      "Vitest 2.1.9: 5 files passed, 98 tests passed (accordion 9, tabs 17, stepper 34, steps 16, steps-gaps 22)."
    );
    assert.equal(attempts.attempts.length, 2);
    assert.ok(attempts.attempts.every((attempt) => attempt.outcome === "failed"));
    const ci = record.claims.find((claim) => claim.state === "ci-enforced");
    assert.ok(ci);
    assert.ok(
      record.evidence.some((e) => e.path === "package.json" && e.contains.includes('"test":'))
    );
    assert.ok(
      !record.evidence.some((e) => e.path === "package.json" && e.contains.includes("test:scripts"))
    );
  }
  const by = (f) => load().records.find((r) => r.id === `vue.${f}`);
  for (const [f, terms] of Object.entries({
    accordion: ["multiple", "tab-open", "accordionStyleModule"],
    "accordion-panel": ["$pcAccordionPanel", "disabled"],
    "accordion-header": ["toggleicon", "NumpadEnter"],
    "accordion-content": ["v-show", "region"],
    tabs: ["ResizeObserver", "selectOnFocus", "lazy", "PageUp/Down"],
    stepper: ["UStepperSeparator", "activateCallback", "linear"],
    steps: ["readonly", "item.command", "ArrowRight"],
  }))
    for (const term of terms) assert.ok(by(f).surface.includes(term), `${f}: ${term}`);
});

test("ownership rejects local deferral and dangling targets", () => {
  const input = load();
  assert.equal(input.ownership.ticket, 130);
  assert.deepEqual(
    input.aliases.map((a) => [a.id, a.record]).sort(),
    families.map((f) => [`package.ultimate.vue.${f}`, `vue.${f}`]).sort()
  );
  const deferred = load();
  const alias = deferred.aliases.shift();
  deferred.pending.push({ id: alias.id, batch: "ticket-130", reason: "Invalid local deferral" });
  assert.ok(run(deferred).problems.some((p) => p.kind === "ownership"));
  const dangling = load();
  dangling.records[0].relationships.push("nonexistent.foundation");
  assert.ok(run(dangling).problems.some((p) => p.kind === "reference"));
});

test("generation preserves authored records and matches deterministic indexed views", () => {
  const input = load();
  const before = JSON.stringify(input);
  const result = run(input);
  assert.deepEqual(result.problems, []);
  assert.equal(JSON.stringify(input), before);
  assert.deepEqual(run(input).views, result.views);
  for (const [name, text] of Object.entries(result.views))
    assert.equal(read(`docs/inventory/vue-disclosure-steps/${name}`), text);
});
