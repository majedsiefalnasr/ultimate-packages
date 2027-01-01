import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import ts from "typescript";
import { inventory } from "./pilot.mjs";

const load = () => JSON.parse(readFileSync("scripts/inventory/vue-choice-range.json", "utf8"));
const run = (input) => inventory({ root: process.cwd(), input });
const families = [
  "checkbox",
  "checkbox-group",
  "knob",
  "radio-button",
  "rating",
  "select-button",
  "slider",
  "toggle-button",
  "toggle-switch",
];

test("Vue choice and range rejects missing sources, invented exports, dangling relationships and same-ticket deferrals", () => {
  const missing = load();
  missing.records[0].files.pop();
  assert.ok(run(missing).problems.some((p) => p.kind === "disposition"));
  const stale = load();
  stale.dispositions.push({ path: "missing.ts", reason: "Stale exclusion" });
  assert.ok(run(stale).problems.some((p) => p.subject === "missing.ts"));
  const invented = load();
  invented.records[0].exports.push("@ultimate/vue#ImaginaryHook");
  assert.ok(run(invented).problems.some((p) => p.kind === "export"));
  const dangling = load();
  dangling.records[0].relationships.push("imaginary.foundation");
  assert.ok(run(dangling).problems.some((p) => p.kind === "reference"));
  const deferred = load();
  const alias = deferred.aliases.shift();
  deferred.pending.push({ id: alias.id, batch: "ticket-115", reason: "Incorrect deferral" });
  assert.ok(run(deferred).problems.some((p) => p.kind === "ownership" && p.subject === alias.id));
  const unowned = load();
  unowned.aliases.shift();
  assert.ok(run(unowned).problems.some((p) => p.kind === "ownership"));
});

test("every exported source declaration is interpreted and entries match root barrel and manifest", () => {
  const input = load();
  const manifest = JSON.parse(readFileSync("packages/vue/package.json", "utf8"));
  const root = readFileSync("packages/vue/src/index.ts", "utf8");
  assert.deepEqual(input.records.map((r) => r.id.slice("vue.".length)).sort(), [...families]);
  for (const record of input.records) {
    const family = record.id.slice("vue.".length);
    assert.ok(root.includes(`export * from "./${family}";`), `${family} root barrel`);
    assert.equal(manifest.exports[`./${family}`].import, `./dist/${family}/index.mjs`);
    assert.equal(manifest.exports[`./${family}`].types, `./dist/${family}/index.d.mts`);
    for (const file of record.files.filter((f) => f.endsWith(".ts") && !f.endsWith("/index.ts"))) {
      const source = ts.createSourceFile(
        file,
        readFileSync(file, "utf8"),
        ts.ScriptTarget.Latest,
        true
      );
      for (const statement of source.statements) {
        if (!statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
        const names = ts.isVariableStatement(statement)
          ? statement.declarationList.declarations.map((d) => d.name.getText(source))
          : [statement.name?.getText(source)].filter(Boolean);
        for (const name of names) assert.ok(record.surface.includes(name), `${file}#${name}`);
      }
    }
  }
});

test("props, emits, slots, v-model, composition and source-only quirks are recorded from source", () => {
  const by = (id) => load().records.find((r) => r.id === id);
  const terms = {
    "vue.checkbox": [
      "update:indeterminate",
      "$pcCheckboxGroup",
      "ptmi('root')",
      "UMinusIcon",
      "createBaseInput",
      "u-checkbox-sm",
      "@ultimate/uix-styles/checkbox",
    ],
    "vue.radio-button": [
      "binary",
      "!!dValue",
      "createBaseInput",
      "clearSiblings",
      "ptmi",
      "@ultimate/uix-styles/radiobutton",
    ],
    "vue.toggle-button": [
      "createBaseEditableHolder",
      "dValue === true",
      "ripple",
      "isNotEmpty",
      "single space",
    ],
    "vue.toggle-switch": ['role="switch"', "trueValue", "no name", "createBaseEditableHolder"],
    "vue.select-button": [
      "vue.toggle-button",
      "synthetic Event",
      "allowEmpty",
      "fluid: false",
      "never applied",
    ],
    "vue.rating": [
      "native radio focus and blur events",
      "rate",
      "no readonly or disabled guard",
      "onicon",
      "hidden-accessible",
      "ptmi('root')",
    ],
    "vue.slider": [
      "touchmove",
      "inset-inline-start",
      "any other orientation",
      "no ordering guard",
      "slideend",
      "ariaLabel",
    ],
    "vue.knob": [
      "bare clamped number",
      "event.code",
      "fixed 10",
      "without a guard",
      "{value}",
      "ptmi('root')",
      "touchstart",
    ],
  };
  for (const [id, list] of Object.entries(terms))
    for (const term of list) assert.ok(by(id).surface.includes(term), `${id}: ${term}`);
  for (const record of load().records) {
    assert.equal(
      record.relationships.includes("package.ultimate.themes.presets"),
      record.id !== "vue.checkbox-group",
      `${record.id}: the Aura preset has no checkboxgroup key`
    );
    assert.equal(
      record.relationships.includes("package.ultimate.component-metadata.records"),
      existsSync(`packages/component-metadata/src/records/${record.id.slice("vue.".length)}.ts`),
      `${record.id}: metadata link`
    );
    assert.equal(
      record.relationships.includes("package.ultimate.uix-styles.checkbox"),
      record.id === "vue.checkbox",
      `${record.id}: only vue.checkbox links the checkbox styles`
    );
  }
  assert.ok(by("vue.toggle-button").relationships.includes("package.ultimate.vue.ripple"));
  assert.ok(by("vue.select-button").relationships.includes("package.ultimate.vue.toggle-button"));
  assert.ok(by("vue.checkbox").relationships.includes("package.ultimate.vue-core.icons"));
});

test("aliases, pending targets and product checks keep ticket boundaries and honest claims", () => {
  const input = load();
  assert.deepEqual(
    input.aliases.map((a) => [a.id, a.record]).sort(),
    families.map((f) => [`package.ultimate.vue.${f}`, `vue.${f}`]).sort()
  );
  const coverage = JSON.parse(readFileSync(input.ownership.path, "utf8")).ownership;
  assert.equal(input.ownership.ticket, 115);
  for (const alias of input.aliases)
    assert.ok(coverage.some((o) => o.id === alias.id && o.tickets.includes(115)));
  for (const pending of input.pending) {
    const owner = coverage.find((o) => o.id === pending.id);
    assert.ok(owner && !owner.tickets.includes(115), pending.id);
  }
  for (const record of input.records) {
    assert.ok(!record.claims.some((c) => c.state === "failed"));
    const check = record.claims.find((c) => c.command);
    assert.equal(check.state, "verified");
    assert.equal(check.outcome, "passed");
    assert.equal(check.revision, input.revision);
    assert.ok(check.command.includes(`src/${record.id.slice("vue.".length)}/`), record.id);
    assert.ok(check.limitations.length > 0);
    assert.ok(record.claims.some((c) => c.state === "ci-enforced"));
  }
  const views = run(input).views;
  for (const alias of input.aliases)
    assert.ok(
      views[`${alias.record}.md`].includes(`${alias.id} → [${alias.record}](${alias.record}.md)`)
    );
});

test("Vue choice and range reconciles scope, preserves authorship and generated views are byte-exact", () => {
  const input = load();
  const authored = JSON.stringify(input);
  const result = run(input);
  assert.deepEqual(result.problems, []);
  assert.equal(input.records.length, families.length);
  assert.equal(JSON.stringify(input), authored);
  assert.deepEqual(run(input).views, result.views);
  for (const [name, text] of Object.entries(result.views))
    assert.equal(readFileSync(`docs/inventory/vue-choice-range/${name}`, "utf8"), text);
});
