# GAP-094 remaining production provenance backfill plan (#349)

**Status:** Approved by the owner on 2027-01-02, following independent plan review and correction of its findings. The recommended ADR-073 topology and execution of pilot batch B01 are approved. Subsequent batches and remote actions retain their applicable approval gates; no manifest changes or new source classifications precede the evidence review.

**Scope:** [#349](https://github.com/majedsiefalnasr/ultimate-packages/issues/349), parent [#167](https://github.com/majedsiefalnasr/ultimate-packages/issues/167). Manifest data, known-missing ratchet, and evidence records only. No product code, existing manifest entries, notices, schema, classifier, validator, CI configuration, or unrelated gap changes.

## Authority and baseline

- [ADR-062, ADR-064, ADR-065 and ADR-072](../DECISIONS.md), [PROVENANCE.md](../PROVENANCE.md), and Blueprint source-boundary governance.
- Approved GAP-094 spec (revision 3, §3.4 and Amendment A1): `git show 94807833:docs/superpowers/specs/2026-10-15-gap-094-production-provenance-scope-design.md`. The retired documents are historical evidence, not a replacement for current ADRs.
- Prior batch process: `git show 12049bd0:docs/superpowers/plans/2026-10-16-gap-094-backfill-batch-3.md` and its evidence record `docs/architecture/research/2026-10-16-gap-094-backfill-batch-3-evidence.md` at that commit. ADR-064's later theme-screening clarification and ADR-072 govern the resumed batches.
- Baseline on `docs/349-provenance-backfill` at `6ca372ed643069697f31d669e9944757ff965c4c`, incorporating `origin/develop` at `4476ca8eee362052ff716ccb0412866a8efdeb8d`: `pnpm run provenance:validate -- --base-ref origin/develop --known-missing docs/architecture/provenance/known-missing.json` passed, with 405 remaining and zero new missing paths. Production/excluded counts are ng 289/198, react 288/193, vue 406/205; other watched packages have no missing entries.

## Batch partition

The exact input set is the union of all paths in `docs/architecture/provenance/known-missing.json` at the baseline commit. Each row selects paths whose fourth slash-separated segment (`packages/<framework>/src/<directory>/...`) equals one of the listed directory names. This defines exact membership without duplicating the 405 paths. The table is a partition, not an assertion that all files can be classified or cleared. Counts are candidate files, not manifest rows; one file may need several sources.

| Batch     | Source directories                                              |     ng |   react |     vue |   Total |
| --------- | --------------------------------------------------------------- | -----: | ------: | ------: | ------: |
| B01       | badge, card, image, inline-message                              |      3 |       5 |      11 |      19 |
| B02       | meter-group, overlay-badge, progress-bar, skeleton, toast       |      6 |       5 |       8 |      19 |
| B03       | accordion, accordion-content, accordion-header, accordion-panel |      2 |       3 |      12 |      17 |
| B04       | fieldset, panel, inplace, deferred-content                      |      6 |       9 |      10 |      25 |
| B05       | button-group, input-chips, input-number                         |      3 |       9 |      12 |      24 |
| B06       | input-otp, key-filter, password                                 |      7 |       7 |       9 |      23 |
| B07       | select-button, toggle-button                                    |      6 |       6 |       8 |      20 |
| B08       | autocomplete, cascade-select                                    |      6 |       6 |       9 |      21 |
| B09       | date-picker, listbox                                            |      6 |       6 |       8 |      20 |
| B10       | multi-select, select                                            |      6 |       6 |       8 |      20 |
| B11       | breadcrumb, dock, steps                                         |      6 |       9 |       9 |      24 |
| B12       | tabs                                                            |      6 |       5 |       7 |      18 |
| B13       | context-menu, mega-menu                                         |      3 |       8 |       4 |      15 |
| B14       | menubar, panel-menu                                             |      4 |       8 |       6 |      18 |
| B15       | tiered-menu, split-button, speed-dial                           |      3 |      10 |       6 |      19 |
| B16       | block-ui, confirm-dialog, confirm-popup                         |      4 |       9 |       7 |      20 |
| B17       | drawer, dynamic-dialog, popover                                 |      6 |       6 |      10 |      22 |
| B18       | carousel, data-scroller, file-upload                            |      5 |       9 |       7 |      21 |
| B19       | galleria, terminal                                              |      4 |       6 |       8 |      18 |
| B20       | animate-on-scroll, scroll-panel, scroll-top, style-class        |      7 |       6 |       9 |      22 |
| **Total** | **57 source directories**                                       | **99** | **138** | **168** | **405** |

The order starts with smaller display/feedback groups, then proceeds through disclosure, inputs, navigation, overlays, media, and utility components. Each batch is independently reviewable (15–25 candidate files, except where the actual live set has shrunk). No file is assigned to two batches. At the start of each batch, re-run the ratchet and reconcile its live missing paths against the baseline partition. Record paths already cleared by other authorized work, with commit evidence, rather than duplicating entries. Unexpected additions, renames, scope changes, or missing paths not explained by valid intervening work require reconciliation before proceeding; update the plan and obtain review where scope changes.

## Execution and review gates

### Gate 0 — Plan review and approval

Review the complete partition against the baseline JSON and the historical spec/amendments. The owner approves the plan and branch topology before manifest implementation. Recommended topology under ADR-073: the existing #349 branch is the ticket integration branch from develop; each approved batch is a dedicated child sub-ticket branch/worktree with a PR targeting #349; the final #349 PR targets develop only after all batches merge. No deeper nesting. If the owner selects a different topology, record the explicit ruling before starting. Each batch follows the procedure below; a change of scope, source boundary, or unresolved evidence requires a separate recorded decision. The plan does not grant authority to create remote tickets, push, open PRs, merge, or change GitHub issues outside existing authorization.

### Gate 1 — Batch scope and evidence, before editing manifests

1. Establish the clean ticket branch, parent/base and current ratchet. Preserve the exact missing and production/excluded sets as baseline evidence. Review the batch's exact live path list and obtain batch authorization under the preserved GAP-094 review gates.
2. Run `pnpm run vendor:fetch` and verify each pinned archive against `docs/architecture/checksums.json`. Use the pinned versions and admissible paths in `PROVENANCE.md`; do not substitute a current release or rely on memory. Extract in isolated directories or inspect archive members directly. A missing archive or checksum mismatch blocks the affected classification.
3. For every candidate path, record its adding commit and all later lineage-changing commits (`git log --follow`, `git show`), the actual governing specification/plan rows (including retired historical files retrieved from their original commits), and current source content. A later rewrite may change lineage; the original adding commit alone is insufficient. If an approved historical record cannot be established, record the gap and hold that path.
4. Compare the full current file side by side with the checksum-verified upstream counterpart(s), searching cross-framework and shared style/utility sources where relevant. Record each compared archive, version and exact member path; for ORIGINAL record searches by name and same-named directory/file across every pinned archive, any Ultimate-only source, and the lack of a counterpart. Do not infer classification from filename, component type, or an adjacent manifest entry.
5. Record concrete retained expression or the interface-only overlap per source, not just a similarity score. Apply ADR-064 and A1:
   - COPY: retained wording, statements, declarations, selectors or structure. Genuine uncertainty about retained expression resolves to COPY with the uncertainty recorded. Use `unmodified` for identical content, `import-path-adapted` for content identical except for import specifiers rewritten to `@ultimate/*`, or `adapted` for any other COPY, describing the actual changes.
   - REFERENCE: named, compared upstream source with only public/interface facts or equivalent behavior in common. Use `reimplemented-with-reference`.
   - ORIGINAL: no counterpart in any pinned archive. Use `authored`, `originalPath: "n/a"`; name any Ultimate-only source files in the description.
   - Barrels: retained re-export structure is COPY; export names alone are REFERENCE; no counterpart is ORIGINAL.
   - For every destination, not just barrels, cite each contributing upstream source in a separate manifest entry and record all compared sources in the evidence.
6. Screen React styles and any retained expression with possible outside-boundary origin against pinned theme CSS and other inadmissible paths as relevant. ADR-064 clarification: generic or shared palette values alone do not hold a file; hold a distinctive isolated theme-only value absent from admissible sources or a distinctive combination of at least three retained theme-only declarations on corresponding selectors that co-occur only in one theme family, absent from admissible sources. Record the comparisons, selectors, values, matching themes, and reasons for negative as well as positive screening. Do not attribute new theme sources under the existing ADR-065 two-file exception.
7. Hold any path for which lineage/comparison cannot be established or a source-boundary deviation needs a ruling. Record evidence, reason, decision needed and remaining debt; no entry and no ratchet removal until resolved. Genuine COPY ambiguity within admissible sources is not itself a hold. Surface classification-changing reference conflicts to the owner rather than resolving them silently.
8. Produce a per-batch evidence record in `docs/architecture/research/`, including a table with destination, adding/later lineage commits, governing record and row, upstream archive/member(s) or searched paths, concrete comparison, source class, status, theme screen (where applicable), proposed manifest description, and hold/decision status. Independently review this evidence against the actual sources, not against the proposed classification alone. Resolve review findings before editing the manifests.

### Gate 2 — Manifest-only implementation

- Append only independently reviewed, supported entries to `docs/architecture/provenance/{ng,react,vue}.json` using the existing four-field format and established upstream path convention. Cite the batch evidence record in each `modificationDescription`. Preserve all existing entries exactly; no reclassification of GAP-132 or unrelated records.
- Remove exactly the newly covered destination paths from `known-missing.json`. Keep every held path listed. Record the batch's starting, newly covered, held and remaining counts and reasons, and the actual after-state. Changes to the ratchet are part of the same batch as the corresponding manifest additions.
- Do not change source, tests, CI or classifier/validator to make missing paths disappear. Do not count a path as resolved merely because the ratchet accepts it.

### Gate 3 — Verify and independently review each batch

- Run strict `pnpm run provenance:validate` before and after. Until the last debt is cleared, strict validation is expected to fail only for exactly the remaining missing paths. Compare full path sets: `after = before - newly covered`; check no classifier errors, no newly missing files, and unchanged production/excluded sets (derive exact sets with the existing production classifier, not counts alone). Check after-list membership equals strict missing membership.
- Run `pnpm run provenance:validate -- --base-ref "origin/$BASE" --known-missing docs/architecture/provenance/known-missing.json`, with `BASE` set to the actual PR parent branch, and confirm zero new/stale known-missing entries. Run the same command again after the committed batch to exercise ADR-061's committed diff check. For the final aggregate PR, `BASE=develop`. If the base changes, reconcile against the actual parent and review affected evidence again.
- Compare manifest JSON to pre-batch content: existing entries unchanged; every added row has a reviewed destination and valid class/status/path; new distinct destinations equal exactly the removed list paths. Check formatting with the repository's Prettier, `git diff --check`, and the complete `pnpm run test:scripts` after a build (including pack/install, known-missing, manifest and diff tests). No production behavior changes are expected. Record the commands, exits and counts.
- Independent review checks source evidence, classifications and exact diff against this plan and applicable ADRs; fix findings and re-run checks. Commit each accepted batch separately on its dedicated child branch under the approved topology. Before committing, install under the repository-required Node 24.15.0 with `pnpm install`; verify hooks exist and stage only the batch files.
- Preserve separate batch reviews and dedicated batch PR gates under the approved topology. Do not collapse independent batch review into a final bulk review or merge unfinished work into develop. Compare each batch's CI with its parent baseline using step results, per-package summaries, exact failure messages and full local validator outputs on both trees. Require a green provenance step, no new failures (including advisory steps), green required checks and owner merge authorization.

### Gate 4 — Held paths and final closeout

- At each batch review, report any held paths and obtain a separate owner decision where required. Do not invent attribution, expand ADR-065, or rewrite product code under this plan. If a separate source remediation is needed, track it separately and resume only after authorized evidence is available. Continue independent approved batches where safe; never claim complete while a hold remains.
- Once every path is accounted for and every approved entry is reviewed, require an empty known-missing list (existing schema), the strict validator exiting 0 without flags, and the unchanged advisory ratchet passing. Confirm no existing manifest entries changed and no excluded paths became production due to this work. Run typecheck, the repository full test suite and provenance script suite (build first where pack/install tests need artifacts), plus repository lint and formatting checks at final verification. Verify the committed aggregate diff against `origin/develop`. Document any failure or skipped check; do not declare it passed. The final implementation review covers all ticket commits as well as per-batch review findings.
- Record the final counts and verification in the provenance evidence records. Local strict success does not prove CI success; GAP-094 closes only after the required review/merge and CI evidence exist. Keep #349 open until its checklist is met. No CI exception, validator weakening, or unrelated issue resolution.
