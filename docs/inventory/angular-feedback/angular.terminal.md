# Angular UTerminal

ID: angular.terminal

Framework: angular; availability: public

## Authored interpretation

Command-entry display connected to the Angular terminal service.

## Framework surface

UTerminal; Inputs welcomeMessage?:string prompt:string="$" and autofocus=true (booleanAttribute). Enter on nonempty input appends an owned TerminalCommand {text:string;response?:string}, calls UTerminalService.sendCommand and clears the input. The response subscription updates the latest command and ignores responses before a command exists; it unsubscribes on destroy. Host click focuses the input; responses use aria-live=polite. No component outputs; service commandHandler/responseHandler are the communication seam, owned externally by ng-core. Internal command state, input handlers and TerminalCommand are attributed to this record. Standalone OnPush component, selector u-terminal, extends UBaseComponent with inherited dt, unstyled, pt and ptOptions. Owned source-only terminalStyleModule exports css/classes; it is not barrel-exported and takes its css from @ultimate/uix-styles/terminal. componentName "terminal" selects the Aura components key terminal; base initialization registers theme variables and styles. Consumer availability is the root and matching secondary manifest entry. Its style module imports @ultimate/uix-styles/terminal. Metadata: TERMINAL_METADATA. Instance or global unstyled suppresses cx() classes and theme-variable and component CSS registration; dt supplies scoped variables. Provides U_PARENT_INSTANCE and binds host/root, welcomeMessage, commandList, command, promptLabel, commandValue, commandResponse, prompt and promptValue pass-through sections.

## Public exports

@ultimate/ng#UTerminal
@ultimate/ng/terminal#UTerminal

## Owned source and evidence

packages/ng/src/terminal/index.ts
packages/ng/src/terminal/terminal.ts
packages/ng/src/terminal/terminal-style.ts

```text
packages/ng/src/terminal/terminal.ts: export class UTerminal
packages/ng/src/terminal/index.ts: UTerminal
packages/ng/src/index.ts: export * from "@ultimate/ng/terminal";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/terminal/terminal.spec.ts: UTerminal
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./terminal":
packages/ng/src/terminal/terminal-style.ts: export const terminalStyleModule
packages/ng-core/src/basecomponent/base-component.ts: registerThemeVariables(sheet, this.componentName);
packages/themes/src/presets/aura/index.ts: terminal
packages/ng-core/src/terminal-service/terminal-service.ts: export class UTerminalService
```

## Relationships

package.ultimate.ng-core.basecomponent (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.ng-core.terminal-service (pending cross-batch)
package.ultimate.uix-styles.terminal (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.ng-core.bind (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Command-entry display connected to the Angular terminal service. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-feedback/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
