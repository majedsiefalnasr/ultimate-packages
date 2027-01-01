# Validate binary

ID: ai.bin-validate

Framework: shared; availability: internal

## Authored interpretation

The `ultimate-ai-validate` executable that validates every Skill file and the five context files.

## Framework surface

See [authored signatures and interpretation](README.md). Arguments `skillsDir` and `contextDir` default to `cwd/skills` and `cwd/dist/context`. Skips `AGENT_CONVENTIONS.md` and `README.md`, validates each other Markdown file in `skillsDir` and checks the five context files in `contextDir` for existence and reproducibility, logging to stderr and exiting 1 on any failure. The package `validate` script invokes it against `../../skills` and `context`. Not a root export.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/ai/src/bin-validate.ts

```text
packages/ai/src/bin-validate.ts: function validateContextFiles(contextDir: string): number {
packages/ai/src/bin-validate.ts: process.exit(1);
packages/ai/package.json: "ultimate-ai-validate": "./dist/bin-validate.mjs"
```

## Relationships

ai.validate
ai.context-files

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Validate binary is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "pnpm --filter @ultimate/ai build (which compiles dist and executes bin-generate against ../../skills and context) was not run because it rewrites committed skill and context files. Package typecheck, unit/packaging tests (8 files, 278 tests), AI boundary validation, and pnpm --filter @ultimate/ai validate (against the pre-existing worktree dist/bin-validate.mjs) passed; see quality-run.json for command outcomes and limits."
  },
  {
    "state": "ci-enforced",
    "behavior": "The AI package boundary validation step (pnpm run boundary:validate:ai) in the workflow runs regardless of docs-only classification; it checks package boundaries and is not a product behavior check. Lint, format check, and inventory tests also run on the docs-only path; build, typecheck, generated artifact validation (pnpm run validate), and product tests are skipped on docs-only changes and run on non-docs changes. No remote CI run result is claimed for this inventory.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "command": "node scripts/inventory/pilot.mjs --root . --input scripts/inventory/ai.json --out docs/inventory/ai (run twice; authored README SHA-256 checked before and after)",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Scoped reconciliation completed with no problems: 123 scoped files accounted for (119 owned across 7 records plus 4 explicit dispositions), 15 root export identities attributed to public records, cross-scope references recorded as pending.",
    "limitations": "Scoped source, export, ownership, evidence and in-scope reference reconciliation only; cross-scope relationships remain pending, and global completeness, fresh dist rebuild, and live bin-generate execution are not asserted by pilot.mjs.",
    "run": "docs/inventory/ai/pilot-run.json",
    "behavior": "The scoped inventory reconciles owned source files, named exports, source evidence, ownership, aliases and in-scope references; repeated generation is stable and preserves the authored README hash."
  }
]
```
