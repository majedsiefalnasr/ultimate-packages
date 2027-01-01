# init command

ID: cli.init

Framework: shared; availability: internal

## Authored interpretation

Detects the framework, checks compatibility, installs the resolved Ultimate framework package and writes ultimate.config.json.

## Framework surface

See [authored signatures and interpretation](README.md). `runInit(projectDir: string): Promise<InitResult>` with `InitResult { exitCode: number; message: string }`. Order: detect, read the project's framework version, read the manifest and CLI version, match, install, write ultimate.config.json as {framework, ultimatePackage, themePreset: null}; an existing config file is overwritten, which resets a previously applied themePreset. Failure messages are returned, not printed. The no-framework message tells users to use `ultimate create`, which is not implemented. The refusal message names angular.json, but detection reads only package.json. The helpers findUp, toPlainVersion, readCliVersion and readManifest are duplicated privately in init.ts, add.ts, theme.ts and doctor.ts.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/cli/src/commands/init.ts

```text
packages/cli/src/commands/init.ts: export async function runInit(projectDir: string): Promise<InitResult> {
packages/cli/src/commands/init.ts: use `ultimate create` instead
```

## Relationships

cli.detection
cli.compatibility
cli.install
cli.dispatch

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for init command is present; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "Product behavior and type tests were not run for this documentation-only inventory; no product source was changed. Test files under packages/cli/test exist but their presence is not a passing result."
  },
  {
    "state": "ci-enforced",
    "behavior": "The documentation-only CI path runs lint and format checks; build, typecheck, product tests and the installed-package smoke step are skipped for docs-only changes. The CLI boundary validation step has no docs-only condition in the workflow, but it was not executed for this inventory, so no result is claimed.",
    "workflow": ".github/workflows/ci.yml"
  },
  {
    "state": "verified",
    "command": "node scripts/inventory/pilot.mjs --root . --input scripts/inventory/cli.json --out docs/inventory/cli (run twice; authored README SHA-256 checked before and after)",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Scoped reconciliation completed with no problems: 16 source files accounted for, 0 root export identities (the root barrel is empty), cross-scope references recorded as pending.",
    "limitations": "Scoped source, export, ownership, evidence and in-scope reference reconciliation only; cross-scope relationships remain pending, and global completeness, installed package resolution, binary execution and product behavior are not asserted.",
    "run": "docs/inventory/cli/pilot-run.json",
    "behavior": "The scoped inventory reconciles owned source files, named exports, source evidence, ownership, aliases and in-scope references; repeated generation is stable and preserves the authored README hash."
  }
]
```
