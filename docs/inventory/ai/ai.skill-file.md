# Skill file generation

ID: ai.skill-file

Framework: shared; availability: public

## Authored interpretation

Generates and regenerates per-component Skill files made of YAML frontmatter, hand-authored areas and five marker-delimited generated sections.

## Framework surface

See [authored signatures and interpretation](README.md). `SECTION_KEYS`, `startMarker(section)`, `endMarker(section)`, `parseFrontmatter(content)`, `generateSkillFile(component, frameworks): string` and `regenerateSkillFile(existing, component, frameworks): {content} | {error}`. Regeneration rewrites only marker interiors and an existing frontmatter block (if present), refusing files with missing, duplicate, unmatched or nested markers. `parseFrontmatter` calls `js-yaml` `load` without catching YAML syntax exceptions. `renderMarkerBlockInterior` is exported from the module (along with re-exported `Framework` and `SectionKey` types) but is not re-exported from the package root.

## Public exports

@ultimate/ai#SECTION_KEYS
@ultimate/ai#startMarker
@ultimate/ai#endMarker
@ultimate/ai#generateSkillFile
@ultimate/ai#regenerateSkillFile
@ultimate/ai#parseFrontmatter

## Owned source and evidence

packages/ai/src/skill-file.ts

```text
packages/ai/src/skill-file.ts: export function regenerateSkillFile(
packages/ai/src/skill-file.ts: export const SECTION_KEYS
```

## Relationships

ai.render-section
package.ultimate.component-schema.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Skill file generation is present; this record describes the current source without asserting framework parity."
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
