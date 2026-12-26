import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const SCRIPT_PATH = join(
  process.cwd(),
  "scripts/provenance/validate-runtime-dependency-approval.mjs"
);

const TIPTAP_PKGS = [
  "@tiptap/core",
  "@tiptap/pm",
  "@tiptap/starter-kit",
  "@tiptap/extension-text-style",
  "@tiptap/extension-text-align",
  "@tiptap/extension-image",
];

const RECORDED =
  [
    "| `chart.js` | `^4.5` | Chart | MIT | **Recorded 2026-12-16** (audit clean) |",
    ...TIPTAP_PKGS.map(
      (name) => `| \`${name}\` | \`^3.35.3\` | Editor | MIT | **Recorded 2026-12-26 (ADR-110)** |`
    ),
  ].join("\n") + "\n";
const NOT_YET = "| `chart.js` | `^4.5` | Chart | MIT | **Not yet** audit pending |\n";

function fixture(pkgJson, depsDoc = RECORDED) {
  const dir = mkdtempSync(join(tmpdir(), "rda-"));
  mkdirSync(join(dir, "packages/react"), { recursive: true });
  mkdirSync(join(dir, "docs/architecture"), { recursive: true });
  writeFileSync(
    join(dir, "packages/react/package.json"),
    JSON.stringify({ name: "@ultimate/react", ...pkgJson })
  );
  writeFileSync(join(dir, "docs/architecture/DEPENDENCIES.md"), depsDoc);
  return dir;
}
const run = (cwd) => spawnSync("node", [SCRIPT_PATH], { cwd, encoding: "utf8" });
const chartPeer = {
  peerDependencies: { react: "^19.0.0", "chart.js": "^4.5" },
  peerDependenciesMeta: { "chart.js": { optional: true } },
};

test("passes against the real repository", () => {
  const r = run(process.cwd());
  assert.equal(r.status, 0, r.stderr);
});

test("passes for framework peers and @ultimate dependencies only", () => {
  const dir = fixture({
    dependencies: { "@ultimate/uix-utils": "workspace:*", tslib: "^2" },
    peerDependencies: { react: "^19" },
  });
  assert.equal(run(dir).status, 0);
});

test("passes for the approved chart.js optional peer once its checks are recorded", () => {
  assert.equal(run(fixture(chartPeer)).status, 0);
});

test("fails for a non-framework runtime peer that is not approved", () => {
  const r = run(fixture({ peerDependencies: { react: "^19", lodash: "^4" } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /lodash/);
});

test("fails for a non-framework runtime dependency that is not approved", () => {
  const r = run(fixture({ dependencies: { lodash: "^4" } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /lodash/);
});

test("fails when chart.js is a hard dependency instead of an optional peer", () => {
  const r = run(fixture({ dependencies: { "chart.js": "^4.5" } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /optional peer/);
});

test("fails when the chart.js peer is not marked optional", () => {
  const r = run(fixture({ peerDependencies: { "chart.js": "^4.5" } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /optional/);
});

test("fails when the chart.js range differs from the approved range", () => {
  const r = run(fixture({ ...chartPeer, peerDependencies: { "chart.js": "^4" } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\^4\.5/);
});

test("fails when the policy checks are not recorded", () => {
  const r = run(fixture(chartPeer, NOT_YET));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /not recorded/);
});

test("fails for withdrawn quill peer", () => {
  const r = run(
    fixture({
      peerDependencies: { react: "^19", quill: "^2.0.3" },
      peerDependenciesMeta: { quill: { optional: true } },
    })
  );
  assert.equal(r.status, 1);
  assert.match(r.stderr, /quill.*not approved/i);
});

for (const name of TIPTAP_PKGS) {
  test(`passes for optional ${name} peer at ^3.35.3 once recorded`, () => {
    const r = run(
      fixture({
        peerDependencies: { react: "^19", [name]: "^3.35.3" },
        peerDependenciesMeta: { [name]: { optional: true } },
      })
    );
    assert.equal(r.status, 0, r.stderr);
  });
}

test("fails when a tiptap peer is not marked optional", () => {
  const r = run(fixture({ peerDependencies: { react: "^19", "@tiptap/core": "^3.35.3" } }));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /optional/);
});

test("fails when a tiptap peer range differs from ^3.35.3", () => {
  const r = run(
    fixture({
      peerDependencies: { react: "^19", "@tiptap/core": "^3.0.0" },
      peerDependenciesMeta: { "@tiptap/core": { optional: true } },
    })
  );
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\^3\.35\.3/);
});
