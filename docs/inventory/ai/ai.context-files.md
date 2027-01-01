# LLM context files

ID: ai.context-files

Framework: shared; availability: public

## Authored interpretation

Renders the five LLM-context text files from the metadata registry.

## Framework surface

See [authored signatures and interpretation](README.md). `renderLlmsTxt()`, `renderLlmsFullTxt()`, `renderFrameworkContext(framework)` and `generateContextFiles(outputDir): {written: string[]}`, which creates the directory and writes `llms.txt`, `llms-full.txt`, `llms-ng.txt`, `llms-react.txt` and `llms-vue.txt` deterministically from `ALL_COMPONENTS` (107 components at this revision; `renderFrameworkContext` emits a component heading for every record and omits the framework API subsection when a component has no API entry for that framework).

## Public exports

@ultimate/ai#renderLlmsTxt
@ultimate/ai#renderLlmsFullTxt
@ultimate/ai#renderFrameworkContext
@ultimate/ai#generateContextFiles

## Owned source and evidence

packages/ai/src/context-files.ts
packages/ai/context/llms.txt
packages/ai/context/llms-full.txt
packages/ai/context/llms-ng.txt
packages/ai/context/llms-react.txt
packages/ai/context/llms-vue.txt

```text
packages/ai/src/context-files.ts: export function generateContextFiles(outputDir: string): { written: string[] } {
packages/ai/src/context-files.ts: export function renderLlmsTxt(): string {
packages/ai/context/llms.txt: Button (Primitive):
```

## Relationships

ai.render-section
package.ultimate.component-metadata.root (pending cross-batch)
package.ultimate.component-schema.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for LLM context files is present; this record describes the current source without asserting framework parity."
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
