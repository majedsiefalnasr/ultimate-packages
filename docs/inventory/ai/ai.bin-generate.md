# Generate binary

ID: ai.bin-generate

Framework: shared; availability: internal

## Authored interpretation

The `ultimate-ai-generate` executable that rewrites Skill files and LLM-context files.

## Framework surface

See [authored signatures and interpretation](README.md). Arguments `skillsDir` and `contextDir` default to `cwd/skills` and `cwd/dist/context`. It regenerates existing Skill files in place or creates missing ones for every `ALL_COMPONENTS` record (107 component Skill files under `skills/` at this revision; all 107 currently contain generated headings and marker blocks with no hand-authored prose), writes the five context files, logs to stderr and exits 1 on Skill regeneration errors. `generateAllSkillFiles(skillsDir)` is exported from the module but not the root. The package `build` script runs it against `../../skills` and `context`, so a build rewrites repository files.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/ai/src/bin-generate.ts
skills/accordion.md
skills/accordioncontent.md
skills/accordionheader.md
skills/accordionpanel.md
skills/animateonscroll.md
skills/autocomplete.md
skills/autofocus.md
skills/avatar.md
skills/avatargroup.md
skills/badge.md
skills/blockui.md
skills/breadcrumb.md
skills/button.md
skills/buttongroup.md
skills/card.md
skills/carousel.md
skills/cascadeselect.md
skills/chart.md
skills/checkbox.md
skills/checkboxgroup.md
skills/chip.md
skills/colorpicker.md
skills/confirmdialog.md
skills/confirmpopup.md
skills/contextmenu.md
skills/datascroller.md
skills/dataview.md
skills/datepicker.md
skills/deferredcontent.md
skills/dialog.md
skills/divider.md
skills/dock.md
skills/drawer.md
skills/dynamicdialog.md
skills/editor.md
skills/fieldset.md
skills/fileupload.md
skills/floatlabel.md
skills/fluid.md
skills/focustrap.md
skills/galleria.md
skills/iconfield.md
skills/iftalabel.md
skills/image.md
skills/imagecompare.md
skills/inlinemessage.md
skills/inplace.md
skills/inputchips.md
skills/inputgroup.md
skills/inputmask.md
skills/inputnumber.md
skills/inputotp.md
skills/inputswitch.md
skills/inputtext.md
skills/inputtextarea.md
skills/keyfilter.md
skills/knob.md
skills/listbox.md
skills/megamenu.md
skills/mention.md
skills/menu.md
skills/menubar.md
skills/message.md
skills/messages.md
skills/metergroup.md
skills/multiselect.md
skills/multistatecheckbox.md
skills/orderlist.md
skills/organizationchart.md
skills/overlaybadge.md
skills/paginator.md
skills/panel.md
skills/panelmenu.md
skills/password.md
skills/picklist.md
skills/popover.md
skills/progressbar.md
skills/progressspinner.md
skills/radiobutton.md
skills/rating.md
skills/ripple.md
skills/scroller.md
skills/scrollpanel.md
skills/scrolltop.md
skills/select.md
skills/selectbutton.md
skills/skeleton.md
skills/slider.md
skills/speeddial.md
skills/splitbutton.md
skills/splitter.md
skills/stepper.md
skills/steps.md
skills/styleclass.md
skills/table.md
skills/tabs.md
skills/tag.md
skills/terminal.md
skills/textarea.md
skills/tieredmenu.md
skills/timeline.md
skills/toast.md
skills/togglebutton.md
skills/toggleswitch.md
skills/toolbar.md
skills/tooltip.md
skills/tristatecheckbox.md

```text
packages/ai/src/bin-generate.ts: export function generateAllSkillFiles(skillsDir: string): {
packages/ai/src/bin-generate.ts: process.exit(1);
packages/ai/package.json: "ultimate-ai-generate": "./dist/bin-generate.mjs"
skills/button.md: component: Button
skills/accordion.md: component: Accordion
```

## Relationships

ai.skill-file
ai.context-files
package.ultimate.component-metadata.root (pending cross-batch)
package.ultimate.component-schema.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Generate binary is present; this record describes the current source without asserting framework parity."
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
