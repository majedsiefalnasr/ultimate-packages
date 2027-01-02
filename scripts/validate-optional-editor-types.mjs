// Type-checks a package's built declarations with `skipLibCheck: false`, twice:
// with the optional Tiptap peers unresolvable (a consumer without them must not
// get errors) and resolvable (a consumer with them must keep the real types).
// Run from a package directory after `build`.
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative, resolve } from "node:path";

const pkgDir = realpathSync(process.cwd());
const ts = createRequire(join(pkgDir, "package.json"))("typescript");
const manifest = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8"));

/** Public event type whose `Editor` member must stay precise, per package. */
const PROBES = {
  "@ultimate/ng": 'import("@ultimate/ng/editor").UEditorInitEvent["editor"]',
  "@ultimate/react": 'import("@ultimate/react/editor").UEditorTextChangeEvent["instance"]',
};
const probe = PROBES[manifest.name];
if (!probe) throw new Error(`[validate-optional-editor-types] no probe for ${manifest.name}`);

const entries = [".", "./editor"].map((key) => {
  const types = resolve(pkgDir, manifest.exports[key].types);
  if (!existsSync(types))
    throw new Error(`[validate-optional-editor-types] ${types} is missing; run build first`);
  return types;
});

const fixture = join(pkgDir, "optional-editor-types.fixture.ts");

function check(withTiptap) {
  const label = withTiptap ? "with Tiptap" : "without Tiptap";
  const source = [
    "type IsAny<T> = 0 extends 1 & T ? true : false;",
    `export const precise: IsAny<${probe}> = ${withTiptap ? "false" : "true"};`,
  ].join("\n");
  const options = {
    strict: true,
    noEmit: true,
    skipLibCheck: false,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ["lib.es2022.d.ts", "lib.dom.d.ts", "lib.dom.iterable.d.ts"],
    types: [],
  };
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (file) => file === fixture || fileExists(file);
  host.readFile = (file) => (file === fixture ? source : readFile(file));
  host.getSourceFile = (file, version, ...rest) =>
    file === fixture
      ? ts.createSourceFile(file, source, version, true)
      : getSourceFile(file, version, ...rest);
  host.resolveModuleNameLiterals = (literals, containingFile, redirected, compilerOptions) =>
    literals.map(({ text }) =>
      !withTiptap && text.startsWith("@tiptap/")
        ? { resolvedModule: undefined }
        : ts.resolveModuleName(text, containingFile, compilerOptions, host, undefined, redirected)
    );

  const program = ts.createProgram([fixture, ...entries], options, host);
  // Only this repository's declarations: third-party libraries are not ours to fix.
  const ours = program
    .getSourceFiles()
    .filter(({ fileName }) => fileName === fixture || /\/packages\/[^/]+\/dist\//.test(fileName));
  const diagnostics = ours.flatMap((file) => program.getSemanticDiagnostics(file));

  for (const { file, start, code, messageText } of diagnostics) {
    const { line } = file.getLineAndCharacterOfPosition(start);
    console.error(
      `[validate-optional-editor-types] ${relative(pkgDir, file.fileName)}:${line + 1} ` +
        `TS${code} ${ts.flattenDiagnosticMessageText(messageText, "\n")}`
    );
  }
  console.log(
    `[validate-optional-editor-types] ${diagnostics.length ? "FAIL" : "OK"} (${manifest.name}, ${label})`
  );
  return diagnostics.length === 0;
}

const passed = [check(false), check(true)];
if (passed.includes(false)) process.exit(1);
