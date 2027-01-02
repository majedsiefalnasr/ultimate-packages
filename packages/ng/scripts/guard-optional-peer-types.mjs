// ng-packagr hoists every type import into one bundled declaration file and drops
// their comments, so the `@ts-ignore` guards for the optional Tiptap peers are
// added here, after packaging. Without them a consumer that has no Tiptap and
// sets `skipLibCheck: false` gets TS2307.
import { readFileSync, writeFileSync } from "node:fs";
import { URL } from "node:url";

const file = new URL("../dist/types/ultimate-ng-editor.d.ts", import.meta.url);
const source = readFileSync(file, "utf8");
const guarded = source.replace(
  /^import .* from ['"]@tiptap\/.*$/gm,
  "// @ts-ignore optional peer\n$&"
);
if (guarded === source)
  throw new Error("[guard-optional-peer-types] no @tiptap import found in the Editor declarations");
writeFileSync(file, guarded);
