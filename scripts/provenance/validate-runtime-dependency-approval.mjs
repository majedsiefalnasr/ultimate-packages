#!/usr/bin/env node
// scripts/provenance/validate-runtime-dependency-approval.mjs
//
// Enforces ADR-055: a non-framework-ecosystem runtime dependency of a framework
// package must be on the approved list, be an optional peer dependency at the
// approved range, and have its policy checks recorded in
// docs/architecture/DEPENDENCIES.md ("Approved optional runtime dependencies").
// Scope: the six framework packages' `dependencies` and `peerDependencies`.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const FRAMEWORK_PACKAGES = ["ng", "ng-core", "react", "react-core", "vue", "vue-core"];

// Framework-ecosystem runtime names that are not subject to ADR-055
// (docs/architecture/DEPENDENCIES.md, "Runtime — retained, legitimate framework ecosystem").
const FRAMEWORK_ECOSYSTEM = [
  /^@angular\//,
  /^@ultimate\//,
  /^react$/,
  /^react-dom$/,
  /^vue$/,
  /^rxjs$/,
  /^tslib$/,
  /^react-transition-group$/,
];

// ADR-055 approved optional peers (amended by ADR-110). Keep in step with DEPENDENCIES.md.
const APPROVED = {
  "chart.js": "^4.5",
  "@tiptap/core": "^3.35.3",
  "@tiptap/pm": "^3.35.3",
  "@tiptap/starter-kit": "^3.35.3",
  "@tiptap/extension-text-style": "^3.35.3",
  "@tiptap/extension-text-align": "^3.35.3",
  "@tiptap/extension-image": "^3.35.3",
};

const errors = [];
const fail = (m) => errors.push(m);

const depsDocPath = join("docs/architecture/DEPENDENCIES.md");
const depsDoc = existsSync(depsDocPath) ? readFileSync(depsDocPath, "utf8") : "";

function checksRecorded(name) {
  const row = depsDoc.split("\n").find((l) => l.startsWith("|") && l.includes(`\`${name}\``));
  return Boolean(row) && !/not yet/i.test(row);
}

for (const dir of FRAMEWORK_PACKAGES) {
  const path = join("packages", dir, "package.json");
  if (!existsSync(path)) continue;
  const pkg = JSON.parse(readFileSync(path, "utf8"));
  const label = pkg.name ?? dir;
  const deps = pkg.dependencies ?? {};
  const peers = pkg.peerDependencies ?? {};
  const optional = pkg.peerDependenciesMeta ?? {};

  for (const [name, range] of [...Object.entries(deps), ...Object.entries(peers)]) {
    if (FRAMEWORK_ECOSYSTEM.some((re) => re.test(name))) continue;
    if (!(name in APPROVED)) {
      fail(`${label}: runtime dependency "${name}" is not approved under ADR-055`);
      continue;
    }
    if (name in deps)
      fail(`${label}: "${name}" must be an optional peer dependency, not a dependency`);
    if (name in peers) {
      if (range !== APPROVED[name])
        fail(
          `${label}: "${name}" range "${range}" differs from the approved range "${APPROVED[name]}"`
        );
      if (optional[name]?.optional !== true)
        fail(`${label}: peer "${name}" must be marked optional in peerDependenciesMeta`);
    }
    if (!checksRecorded(name))
      fail(`${label}: ADR-055 policy checks for "${name}" are not recorded in DEPENDENCIES.md`);
  }
}

if (errors.length) {
  for (const e of errors) console.error(`[runtime-dependency-approval:validate] FAIL: ${e}`);
  process.exit(1);
}
console.log(
  "[runtime-dependency-approval:validate] OK: every framework-package runtime dependency is framework-ecosystem or approved under ADR-055"
);
