import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { inventory } from "./pilot.mjs";

const scope = "angular-overlays-notifications";
const load = () => JSON.parse(readFileSync(`scripts/inventory/${scope}.json`, "utf8"));
const run = (input) => inventory({ root: process.cwd(), input });
const families = [
  "dialog",
  "drawer",
  "popover",
  "confirm-dialog",
  "confirm-popup",
  "dynamic-dialog",
  "tooltip",
  "toast",
  "message",
  "block-ui",
];
const metadata = {
  dialog: "DIALOG_METADATA",
  drawer: "DRAWER_METADATA",
  popover: "POPOVER_METADATA",
  "confirm-dialog": "CONFIRM_DIALOG_METADATA",
  "confirm-popup": "CONFIRM_POPUP_METADATA",
  "dynamic-dialog": "DYNAMIC_DIALOG_METADATA",
  tooltip: "TOOLTIP_METADATA",
  toast: "TOAST_METADATA",
  message: "MESSAGE_METADATA",
  "block-ui": "BLOCK_UI_METADATA",
};
const uixStyles = { dialog: "dialog", tooltip: "tooltip", toast: "toast", message: "message" };
const auraLine = {
  dialog: "    dialog,",
  drawer: "    drawer,",
  popover: "    popover,",
  "confirm-dialog": "    confirmdialog: confirmDialog,",
  "confirm-popup": "    confirmpopup: confirmPopup,",
  tooltip: "    tooltip,",
  toast: "    toast,",
  message: "    message,",
  "block-ui": "    blockui: blockUI,",
};

test("overlay and notification inventory rejects missing sources, invented exports, dangling relationships and same-ticket deferrals", () => {
  const missing = load();
  missing.records[0].files.pop();
  assert.ok(run(missing).problems.some((p) => p.kind === "disposition"));
  const stale = load();
  stale.dispositions.push({ path: "missing.ts", reason: "Stale exclusion" });
  assert.ok(run(stale).problems.some((p) => p.subject === "missing.ts"));
  const invented = load();
  invented.records[0].exports.push("@ultimate/ng#ImaginaryOverlay");
  assert.ok(run(invented).problems.some((p) => p.kind === "export"));
  const dangling = load();
  dangling.records[0].relationships.push("imaginary.foundation");
  assert.ok(run(dangling).problems.some((p) => p.kind === "reference"));
  const deferred = load();
  const alias = deferred.aliases.shift();
  deferred.pending.push({ id: alias.id, batch: "ticket-122", reason: "Incorrect deferral" });
  assert.ok(run(deferred).problems.some((p) => p.kind === "ownership" && p.subject === alias.id));
  const unowned = load();
  unowned.aliases.shift();
  assert.ok(run(unowned).problems.some((p) => p.kind === "ownership"));
});

test("every exported source declaration is interpreted and entries match the barrel and package manifest", () => {
  const input = load();
  const manifest = JSON.parse(readFileSync("packages/ng/package.json", "utf8"));
  const root = readFileSync("packages/ng/src/index.ts", "utf8");
  assert.deepEqual(input.records.map((r) => r.id.slice(8)).sort(), [...families].sort());
  for (const record of input.records) {
    const family = record.id.slice(8);
    const subpath = manifest.exports[`./${family}`];
    const exposed = record.exports.filter((e) => e.startsWith(`@ultimate/ng/${family}#`));
    assert.equal(exposed.length > 0, Boolean(subpath), `${family} manifest subpath mismatch`);
    if (!subpath) assert.ok(record.surface.includes(`no ./${family} manifest subpath`), family);
    const barrel = root.includes(`/${family}"`);
    assert.equal(
      record.exports.some((e) => e.startsWith("@ultimate/ng#")),
      barrel,
      `${family} root barrel mismatch`
    );
    if (!barrel) assert.ok(record.surface.includes("not re-exported by the root barrel"));
    for (const file of record.files.filter((f) => !f.endsWith("/index.ts"))) {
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
        for (const name of names)
          assert.ok(`${record.name} ${record.surface}`.includes(name), `${file}#${name}`);
      }
    }
  }
});

test("inputs, outputs, services, overlay, timers, accessibility and cleanup facts are recorded from source", () => {
  const by = (id) => load().records.find((r) => r.id === id);
  for (const [id, terms] of Object.entries({
    "angular.dialog": [
      "ComponentIdGenerator",
      "NullInjectorError",
      "visibleChange",
      "closeOnEscape",
      "ESCAPE_PRIORITIES.DIALOG",
      "scroll lock",
      "restores focus",
      "does not move focus",
      "uFocusTrapDisabled",
      "aria-labelledby",
      "DialogClassesParams",
      "dialogStyleModule",
    ],
    "angular.drawer": [
      "complementary",
      "SIDEBAR",
      "dismissible",
      "onKeyDown",
      "both paths",
      "applyVisible",
      "No aria-modal",
      "DrawerClassesParams",
      "drawerStyleModule",
    ],
    "angular.popover": [
      "dismissable",
      "selfClick",
      "OVERLAY_PANEL",
      "instanceCount",
      "aria-modal",
      "ZIndex.clear",
      "popoverStyleModule",
    ],
    "angular.confirm-dialog": [
      "UConfirmationService",
      "alertdialog",
      "without calling reject",
      "not cleared",
      "rejectVisible",
      "confirmDialogStyleModule",
    ],
    "angular.confirm-popup": [
      "UConfirmationService",
      "OVERLAY_PANEL",
      "instanceCount",
      "target",
      "does not call reject",
      "confirmPopupStyleModule",
    ],
    "angular.dynamic-dialog": [
      "UDialogService",
      "open$",
      "no unsubscribe",
      "inputValues",
      "data",
      "dynamicDialogStyleModule",
    ],
    "angular.tooltip": [
      "directive",
      "aria-describedby",
      "ComponentIdGenerator",
      "alignTooltip",
      "TOOLTIP_METADATA",
      "tooltipStyleModule",
    ],
    "angular.toast": [
      "UToastService",
      "setTimeout",
      "nextId",
      "aria-live",
      "sticky",
      "toastStyleModule",
    ],
    "angular.message": [
      "setTimeout",
      "does not emit onClose",
      "200ms",
      "life",
      "aria-live",
      "messageStyleModule",
    ],
    "angular.block-ui": [
      "isBlocked",
      "maskVisible",
      "maskRef",
      "block()",
      "unblock()",
      "getElement()",
      "getBlockableElement()",
      "ng-template #content",
      "onUnblocked is emitted after the mask has left the DOM",
      "300 ms",
      "1100 + baseZIndex",
      "scroll lock",
      "aria-busy",
      "blockUiStyleModule",
      "blockui",
    ],
  }))
    for (const term of terms) assert.ok(by(id).surface.includes(term), `${id}: ${term}`);
});

const ngCoreIds = {
  UBaseComponent: "basecomponent",
  UBind: "bind",
  UOverlay: "overlay",
  UFocusTrap: "focus-trap",
  UTimesIcon: "icons",
  ComponentIdGenerator: "id",
  UConfirmationService: "confirmation",
  UConfirmation: "confirmation",
  UDialogService: "dialog-service",
  UDynamicDialogOpenRequest: "dialog-service",
  UToastService: "toast-service",
  UToastMessageOptions: "toast-service",
};
// Families whose template uses overlay-mask classes that only the shared base stylesheet defines.
const sharedBaseClasses = { dialog: "u-overlay-mask", "block-ui": "u-overlay-mask" };
const parse = (file) =>
  ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true);

function dependencies(file) {
  const ids = [];
  for (const statement of parse(file).statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    const from = statement.moduleSpecifier.text;
    if (from.startsWith("@angular/")) continue;
    const names = (statement.importClause?.namedBindings?.elements ?? []).map((e) => e.name.text);
    const subpath = from.match(/^@ultimate\/(uix-styles|uix-utils)\/(.+)$/);
    if (subpath) ids.push(`${subpath[1]}.${subpath[2]}`);
    else if (from === "@ultimate/uix-utils")
      ids.push(...names.map((n) => `uix-utils.${n.toLowerCase()}`));
    else if (from === "@ultimate/uix-motion") ids.push("uix-motion.config");
    else if (from === "@ultimate/ng-core")
      ids.push(...names.map((n) => `ng-core.${ngCoreIds[n] ?? `unmapped-${n}`}`));
    else if (/^\.\.\/([\w-]+)\/\1$/.test(from)) ids.push(`ng.${from.split("/")[1]}`);
    else if (!from.startsWith("./")) ids.push(`unmapped-${from}`);
  }
  return ids;
}

test("relationships are exactly the dependencies the family sources import", () => {
  const base = readFileSync("packages/uix-styles/src/base/index.ts", "utf8");
  for (const record of load().records) {
    const family = record.id.slice(8);
    const expected = new Set([`ng.${family}`, "component-metadata.records"]);
    if (family !== "dynamic-dialog") expected.add("themes.presets");
    for (const file of record.files) for (const id of dependencies(file)) expected.add(id);
    if (sharedBaseClasses[family]) {
      assert.ok(base.includes(sharedBaseClasses[family]));
      expected.add("uix-styles.base");
    }
    const canonical = {
      "uix-styles.toast": "uixstyles.toast",
      "uix-styles.message": "uixstyles.message",
    };
    assert.deepEqual(
      [...record.relationships].sort(),
      [...expected].map((id) => canonical[id] ?? `package.ultimate.${id}`).sort(),
      record.id
    );
  }
});

test("every declared input, output and pass-through section is recorded", () => {
  for (const record of load().records) {
    const family = record.id.slice(8);
    const file = `packages/ng/src/${family}/${family}.ts`;
    const text = readFileSync(file, "utf8");
    const listed = record.surface.slice(record.surface.search(/Inputs?:|No inputs/));
    const declared = { input: [], output: [] };
    const source = parse(file);
    const visit = (node) => {
      if (ts.isPropertyDeclaration(node) && node.initializer) {
        const call = node.initializer;
        if (ts.isCallExpression(call) && ["input", "output"].includes(call.expression.getText()))
          declared[call.expression.getText()].push(node.name.getText(source));
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    const inputs = listed.split(/Outputs?:|No outputs/)[0];
    const outputs = listed.slice(inputs.length).split(". ")[0];
    const named = (part, name) => new RegExp(`\\b${name}\\b`).test(part);
    for (const name of declared.input) assert.ok(named(inputs, name), `${family} input ${name}`);
    for (const name of declared.output) assert.ok(named(outputs, name), `${family} output ${name}`);
    const sections = [
      ...text.matchAll(/ptm\("(\w+)"|ptms\(\["(\w+)", "(\w+)"\]|createSection\("(\w+)"/g),
    ]
      .flatMap((m) => m.slice(1))
      .filter(Boolean);
    const none = record.surface.includes("applies no pass-through section");
    assert.equal(none, sections.length === 0, `${family} pass-through statement`);
    if (!none) {
      const list = record.surface.match(/[Pp]ass-through sections:? ([^.)]*)/)[1];
      for (const name of sections) assert.ok(named(list, name), `${family} pt ${name}`);
    }
  }
});

test("generated API pages are excluded as generated files", () => {
  const pages = load().dispositions.filter((d) => d.path.endsWith(".api.mdx"));
  assert.equal(pages.length, families.length);
  for (const page of pages) {
    assert.ok(readFileSync(page.path, "utf8").startsWith("{/* Generated by"), page.path);
    assert.ok(page.reason.startsWith("Generated API documentation"), page.path);
  }
});

test("aliases, pending targets and product checks keep ticket boundaries and honest claims", () => {
  const input = load();
  assert.deepEqual(
    input.aliases.map((a) => [a.id, a.record]).sort(),
    families.map((f) => [`package.ultimate.ng.${f}`, `angular.${f}`]).sort()
  );
  const coverage = JSON.parse(readFileSync(input.ownership.path, "utf8")).ownership;
  assert.equal(input.ownership.ticket, 122);
  for (const alias of input.aliases)
    assert.deepEqual(coverage.find((o) => o.id === alias.id).tickets, [122]);
  const styles = JSON.parse(readFileSync("scripts/inventory/shared-component-styles.json", "utf8"));
  for (const pending of input.pending) {
    const owner = coverage.find((o) => o.id === pending.id);
    if (owner) assert.ok(!owner.tickets.includes(122), pending.id);
    else {
      assert.ok(
        styles.records.some((r) => r.id === pending.id),
        pending.id
      );
      assert.equal(styles.ownership.ticket, 146);
    }
  }
  const aura = readFileSync("packages/themes/src/presets/aura/index.ts", "utf8");
  for (const record of input.records) {
    const family = record.id.slice(8);
    assert.ok(!record.claims.some((c) => ["verified", "failed"].includes(c.state)));
    const check = record.claims.find((c) => c.command);
    assert.equal(check.state, "not-run");
    assert.ok(check.limitations.length > 0);
    assert.ok(record.claims.some((c) => c.state === "ci-enforced"));
    const source = `packages/component-metadata/src/records/${family}.ts`;
    assert.ok(
      record.surface.includes(`Metadata: ${metadata[family]} exists in ${source}`),
      record.id
    );
    assert.ok(
      record.evidence.some(
        (e) => e.path === source && e.contains === `export const ${metadata[family]}`
      ),
      record.id
    );
    assert.ok(!record.surface.includes("no metadata relationship"), record.id);
    if (uixStyles[family]) {
      assert.ok(record.surface.includes(`@ultimate/uix-styles/${uixStyles[family]}`), record.id);
    } else {
      assert.ok(record.surface.includes("No dedicated @ultimate/uix-styles"), record.id);
    }
    for (const e of record.evidence) {
      assert.ok(readFileSync(e.path, "utf8").includes(e.contains), `${record.id}: ${e.contains}`);
    }
    if (family === "dynamic-dialog") {
      assert.ok(!aura.toLowerCase().includes("dynamic"));
      assert.ok(record.surface.includes("no Aura registry key"));
      assert.ok(!record.relationships.includes("package.ultimate.themes.presets"));
    } else {
      assert.ok(record.relationships.includes("package.ultimate.themes.presets"), record.id);
      assert.ok(
        record.evidence.some(
          (e) => e.path.endsWith("aura/index.ts") && e.contains === auraLine[family]
        )
      );
    }
  }
  const views = run(input).views;
  for (const alias of input.aliases)
    assert.ok(
      views[`${alias.record}.md`].includes(`${alias.id} → [${alias.record}](${alias.record}.md)`)
    );
});

test("overlay and notification inventory reconciles scope, preserves authorship and generated views are byte-exact", () => {
  const input = load();
  const authored = JSON.stringify(input);
  const result = run(input);
  assert.deepEqual(result.problems, []);
  assert.equal(input.records.length, families.length);
  assert.equal(JSON.stringify(input), authored);
  assert.deepEqual(run(input).views, result.views);
  for (const [name, text] of Object.entries(result.views))
    assert.equal(readFileSync(`docs/inventory/${scope}/${name}`, "utf8"), text);
});
