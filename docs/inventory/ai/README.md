# AI tooling — ticket #156

This source-backed inventory covers the public `@ultimate/ai` entry, rendering and validation functions, generation and validation binaries, and their supporting outputs at source revision `f3918c3b79710309009e0d41bd13a1939765031d`. The [index](index.md), [structured input](../../../scripts/inventory/ai.json), and [scoped validation](validation.md) cover 123 scoped files: seven source modules, 112 generated supporting outputs (five context files and 107 component skills), and four explicit dispositions. The package root exposes 15 named identities; the binaries and module-only helpers are identified in their owning records. Runtime dependency `js-yaml` is declared as `^4.3.3`.

## Generated supporting outputs

The `ai.context-files` owner records five checked-in context files: [llms.txt](../../../packages/ai/context/llms.txt), [llms-full.txt](../../../packages/ai/context/llms-full.txt), [llms-ng.txt](../../../packages/ai/context/llms-ng.txt), [llms-react.txt](../../../packages/ai/context/llms-react.txt), and [llms-vue.txt](../../../packages/ai/context/llms-vue.txt). Each covers the 107 components in `ALL_COMPONENTS`.

The `ai.bin-generate` owner records 107 generated component Skill files under `skills/` (enumerated in [structured input](../../../scripts/inventory/ai.json) and [ai.bin-generate.md](ai.bin-generate.md)), matching the 107 components in `llms.txt` one-to-one. Framework coverage across those files is: 81 with `[ng, react, vue]`, 7 with `[ng, vue]`, 7 with `[react]`, 5 with `[vue]`, 4 with `[ng]`, and 3 with `[react, vue]`. All 107 files currently contain generated frontmatter, section headings, and marker-delimited blocks with no hand-authored prose outside the markers. [Skills README](../../../skills/README.md) and [agent conventions](../../../skills/AGENT_CONVENTIONS.md) are supporting documentation excluded from component skills validation by the validation binary.

The package build script runs `tsup && node scripts/rename-dts.mjs && node dist/bin-generate.mjs ../../skills context`, rewriting outputs in place. Tests, `tsup.config.ts`, `vitest.config.ts`, the package README, and `dist` are outside the inventoried source roots and serve as supporting context, not independent inventory items.

## Interfaces and relationships

`renderSection` renders five section types from component metadata, returning an empty string when the backing field is absent or empty. `generateSkillFile` produces a file and `regenerateSkillFile` updates marker-delimited sections and an existing frontmatter block, rejecting malformed marker structures. `parseFrontmatter` parses YAML frontmatter via `js-yaml` `load` without catching YAML syntax exceptions. The root also exports marker helpers, context renderers, and validation functions. `renderMarkerBlockInterior` and `generateAllSkillFiles` are exported by source modules but not the package root. See the individual records for signatures and source anchors. The generators and validators consume `ALL_COMPONENTS` from the metadata registry (#153) and `ComponentMetadata` from the component schema (#152); those relationships are recorded as pending cross-scope references.

## Verification limits

Regenerate this inventory with `node scripts/inventory/pilot.mjs --root . --input scripts/inventory/ai.json --out docs/inventory/ai`. The scoped validator accounts for the declared source roots and supporting output files, mapped root exports, evidence anchors and references; it does not verify a fresh `dist` rebuild or live `bin-generate` execution. Inventory and package check outcomes are documented in [quality evidence](quality-run.json) and [pilot evidence](pilot-run.json):

- `pnpm --filter @ultimate/ai typecheck`: passed.
- `pnpm --filter @ultimate/ai test`: passed (8 test files, 278 tests, 0 type errors, including `committed-artifacts.test.ts` validating all 107 committed `skills/*.md` files and `packaging.test.ts` verifying `npm pack` and scratch install of `node_modules/@ultimate/ai/context/`).
- `pnpm run boundary:validate:ai`: passed (6 framework packages and `packages/ai`, zero violations).
- `pnpm --filter @ultimate/ai validate`: passed (107 of 107 Skill files; 5 of 5 LLM-context files reproducible) against the pre-existing worktree `packages/ai/dist/bin-validate.mjs`.
- `pnpm --filter @ultimate/ai build`: not run because it executes `dist/bin-generate.mjs ../../skills context` and rewrites committed skill and context files.

CI configuration and an actual CI run are distinct; no remote result is claimed.
