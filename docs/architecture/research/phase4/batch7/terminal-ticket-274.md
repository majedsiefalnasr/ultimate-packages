# Terminal: ticket #274 reclassification

Spec #167, stage L0b. The frozen report `terminal.md` is unchanged. Rows were re-read against current source.

| Framework | Row                       | Report | Now | Evidence                                                                                                                                                                  |
| --------- | ------------------------- | :----: | :-: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Angular   | 6 Focus input on mount    |   P    |  C  | `autofocus` input sets the input attribute and focuses it after view init. `packages/ng/src/terminal/terminal.ts`; on and off tests in `terminal.spec.ts`.                |
| Angular   | 9 `pt`                    |   M    |  C  | Every template section maps `ptm`; the host maps `host` and `root` with `ptms`.                                                                                           |
| Angular   | 10 `ptOptions`            |   M    |  P  | Inherited from `UBaseComponent` (ADR-077); partial per ADR-080 until a global `pt` source exists.                                                                         |
| Angular   | 11 Unstyled mode          |   M    |  C  | `UBaseComponent` consumes `unstyled` (ADR-085). DOM test checks that component classes are absent.                                                                        |
| Angular   | 12 Per-instance `dt`      |   P    |  C  | `UBaseComponent` applies `dt` (ADR-085) and the Terminal styles already read `terminal.*` tokens.                                                                         |
| React     | 8 Root attributes         |   P    |  C  | HTML attributes and `ref` reach the root. The input accessible name stays N (ruling of 2026-11-21).                                                                       |
| React     | 9 `pt`                    |   M    |  C  | `createPassThrough` maps every rendered section. `packages/react/src/terminal/terminal.tsx`.                                                                              |
| React     | 10 `ptOptions`            |   M    |  P  | Passed to `createPassThrough`; partial per ADR-080.                                                                                                                       |
| React     | 11 Unstyled mode          |   M    |  C  | `useComponentBase({ unstyled })` (ADR-085). DOM test checks that component classes are absent.                                                                            |
| React     | 13 Aura tokens and styles |   P    |  C  | The style module reads `terminal.*` tokens. In Chromium the Storybook default resolves the token height, padding, colors, border and radius, and the input has no border. |
| Vue       | 8 Root attributes         |   M    |  C  | The root uses `ptmi('root')`, which also carries consumer attributes.                                                                                                     |
| Vue       | 9 `pt`                    |   M    |  C  | Every template section maps `ptm` or `ptmi`.                                                                                                                              |
| Vue       | 10 `ptOptions`            |   M    |  P  | Inherited from `createBaseComponent`; partial per ADR-080.                                                                                                                |
| Vue       | 11 Unstyled mode          |   M    |  C  | `createBaseComponent` consumes `unstyled` (ADR-085). DOM test checks that component classes are absent.                                                                   |
| Vue       | 12 Per-instance `dt`      |   M    |  C  | `createBaseComponent` applies `dt` (ADR-085). DOM test checks the scoping attribute.                                                                                      |
