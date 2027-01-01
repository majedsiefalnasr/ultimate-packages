# Angular actions and identity — issue #107

This bounded inventory implements live #107 under #98 at source revision
`f3918c3b79710309009e0d41bd13a1939765031d`. It is not platform closeout or a
product parity judgment. Start at [the generated index](index.md).

## Authorship and regeneration

Authored input: `scripts/inventory/angular-actions.json`. The existing pilot
pipeline discovers scoped files and named barrel exports; authored records
explain meaning, ownership and relationships. The pilot `angular.button` identity
and contract are reused, not renamed or duplicated as another component.

Regenerate from the repository root:

```sh
node scripts/inventory/pilot.mjs --root . --input scripts/inventory/angular-actions.json --out docs/inventory/angular-actions
node --test scripts/inventory/*.test.mjs
```

The ten runtime records own their barrels, implementations, local style modules,
source-only style factories/parameter interfaces and protected helpers. Toolbar
composition members belong to its record. Test/story/document files have explicit
supporting dispositions in the input. Directory boundaries delimit discovery,
not the count of public APIs. Root and secondary aliases belong to one identity.
Cross-batch package IDs reconcile against `package-coverage.json`; pending detail
is explicit and does not assert complete foundation coverage.

## Executed product check

Runtime: Node `v24.15.0`. At the source revision above, executed:

```sh
pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false
```

**Passed, exit 0:** 107 test files, 1670 tests (the whole Angular package, which
includes the specs of the ten records here). It ran against already-built
workspace `packages/*/dist`. Only the spec assertions are verified; no browser,
visual or remote CI run. The run is recorded in [product-run.json](product-run.json).

CI's conditional root `pnpm run test` step and its `node --test
scripts/inventory/*.test.mjs` step are configuration evidence, not an observed
remote result. No merge-protection claim.

## Review

Standards and Spec review were performed locally without spawning, as required.
Standards: reuse the existing public inventory seam; no new dependency, product
change, API migration or unrelated files. Fixed generated whitespace so Prettier
and byte-exact generation agree. Spec: every scoped source has one ownership or
reasoned disposition; source-only declarations and toolbar composition are
interpreted; public aliases, local/shared styling, actual theme keys and the metadata associations are distinguished. No parity/gap classifications.
Owner review remains separate from this implementation review.
