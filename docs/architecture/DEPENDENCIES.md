# Dependency Inventory

Classification model and direct-dependency facts established in Phase 0. Full transitive closure is deferred to CI/implementation as lockfiles are installed per package.

## Runtime — retained, legitimate framework ecosystem (never vendor)

| Package                                                                 | Version range                       | Framework line                                                                                       |
| ----------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `@angular/core`, `common`, `forms`, `cdk`, `router`, `platform-browser` | `^21.x`                             | Angular (per PrimeNG 21.1.9 peer range)                                                              |
| `rxjs`                                                                  | per Angular 21 peer range           | Angular                                                                                              |
| `tslib`                                                                 | per Angular 21 peer range           | Angular                                                                                              |
| Vue 3.x                                                                 | `^3.5.2`                            | Vue (Ultimate's supported floor, ADR-050; PrimeVue 4.5.5 declares `^3.5.0` through `@primevue/core`) |
| `react`, `react-dom`                                                    | `^17.0.0 \|\| ^18.0.0 \|\| ^19.0.0` | React                                                                                                |
| `react-transition-group`                                                | per PrimeReact 10.9.9               | React (PrimeReact's only non-framework runtime dep)                                                  |

## UIX — candidates for Ultimate-owned adaptation (seed for `UltimateUIX`, not permanent external deps)

| Package            | Pinned version | Ceiling (never exceed without license review) |
| ------------------ | -------------- | --------------------------------------------- |
| `@primeuix/utils`  | `0.7.2`        | `0.7.2`                                       |
| `@primeuix/styled` | `0.7.4`        | `0.7.4`                                       |
| `@primeuix/styles` | `2.0.3`        | `2.0.3`                                       |
| `@primeuix/motion` | `0.0.10`       | `0.0.10`                                      |

## Build-time only — not shipped

- `ng-packagr`, `@angular/cli` (Angular line)
- PrimeVue's pnpm-based build chain
- PrimeReact's `rollup` + `gulp` build

## Must remain external — never vendor

`@angular/*`, `react`, `vue`, `rxjs`, `tslib` — the no-Prime-runtime-dependency rule targets Prime/PrimeUIX packages specifically, not the underlying frameworks.

## Approved optional runtime dependencies (ADR-055)

Non-framework runtime dependencies approved under the ADR-055 policy (DECISION-B). Each is an **optional peer dependency** (`peerDependencies` with `peerDependenciesMeta.optional`), loaded lazily by its consuming component only; consumers who do not use that component install nothing. Approval requires: a license on the CI license allowlist, a clean `pnpm audit --prod` for the package and its closure, a review of install scripts, a recorded bundle cost and an approved version range.

| Package                        | Approved range | Consuming component  | License (npm metadata, 2026-10-11) | Policy checks recorded                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------ | -------------- | -------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `chart.js`                     | `^4.5`         | Chart                | MIT                                | **Recorded 2026-12-16** (chart.js 4.6.3, closure `@kurkle/color` 0.6.6, both MIT): `pnpm audit --prod` found no known vulnerabilities; neither package declares an install, preinstall or postinstall script, so no `onlyBuiltDependencies` entry is needed; `chart.js/auto` bundled with esbuild 0.24 (minified, ESM) is 219,419 B raw, 75,129 B gzip, 64,993 B brotli, loaded lazily and paid by the consumer, not by the package. The peer is declared as an optional `^4.5` peer in `@ultimate/ng`, `@ultimate/react` and `@ultimate/vue`; `runtime-dependency-approval:validate` checks it against this table in CI. |
| `quill`                        | `^2.0.3`       | Editor _(withdrawn)_ | BSD-3-Clause                       | **Withdrawn 2026-12-26 (ADR-110):** superseded by Tiptap 3 because `quill@2.0.3` fails ADR-055's clean-audit condition (`GHSA-v3m3-f69x-jf25` / `CVE-2025-15056`, patched version `null`); no package may declare `quill`.                                                                                                                                                                                                                                                                                                                                                                                                |
| `@tiptap/core`                 | `^3.35.3`      | Editor               | MIT                                | **Recorded 2026-12-26 (ADR-110)** (shared 45-package closure for the six Tiptap 3.35.3 peers, all MIT): `pnpm audit --prod` found 0 vulnerabilities; no package declares `preinstall`, `install`, or `postinstall` scripts; combined bundle (`StarterKit + TextStyleKit + TextAlign + Image`, esbuild 0.28.2, minified ESM) is 413,030 B raw, 130,031 B gzip, 111,389 B brotli, loaded lazily and paid by the consumer.                                                                                                                                                                                                   |
| `@tiptap/pm`                   | `^3.35.3`      | Editor               | MIT                                | **Recorded 2026-12-26 (ADR-110)** — part of the verified Tiptap 3.35.3 closure recorded on `@tiptap/core`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@tiptap/starter-kit`          | `^3.35.3`      | Editor               | MIT                                | **Recorded 2026-12-26 (ADR-110)** — part of the verified Tiptap 3.35.3 closure recorded on `@tiptap/core`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@tiptap/extension-text-style` | `^3.35.3`      | Editor               | MIT                                | **Recorded 2026-12-26 (ADR-110)** — part of the verified Tiptap 3.35.3 closure recorded on `@tiptap/core`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@tiptap/extension-text-align` | `^3.35.3`      | Editor               | MIT                                | **Recorded 2026-12-26 (ADR-110)** — part of the verified Tiptap 3.35.3 closure recorded on `@tiptap/core`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@tiptap/extension-image`      | `^3.35.3`      | Editor               | MIT                                | **Recorded 2026-12-26 (ADR-110)** — part of the verified Tiptap 3.35.3 closure recorded on `@tiptap/core`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

No legal review is recorded for any of these packages; whether company policy requires one (Blueprint §8) is not established.

## Excluded — out of scope for Phase 0 core

`@primeuix/forms` (not a runtime dep of PrimeNG 21.1.9 or PrimeVue 4.5.5), `@primeuix/themes` (theme layer is a separate Phase 5 concern), `@primeuix/mcp` (standalone MCP server tool — depends on `zod` and `@modelcontextprotocol/sdk`, unrelated to UI component runtime).

## Flagged exclusion — copy-paste risk

PrimeReact's repository root is its Next.js showcase app. Its dependencies (`next`, `chart.js`, `docsearch`, `xlsx`, `primeflex`, `quill`, `jspdf`, etc.) belong to the demo site, not the library, and must never be pulled into Ultimate's dependency tree during Phase 3 migration. Migrate only the library source directory (`components/lib`), never the showcase app's `package.json`.

This exclusion still applies to copying the showcase's dependencies. Since 2026-10-11, `chart.js` (and, since ADR-110, the Tiptap packages in place of `quill`) may enter Ultimate's dependency tree **only** as approved optional peer dependencies under ADR-055 (see "Approved optional runtime dependencies" above), never as a copy of the showcase's `package.json` entries.
