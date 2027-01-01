import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/card/card.ts (UCard class, `input()` signal API)
 * - React: packages/react/src/card/card.tsx (UCardProps interface)
 * - Vue: packages/vue/src/card/BaseCard.ts and packages/vue/src/card/Card.vue
 *
 * Verified per framework:
 * - Angular declares two string inputs, `header` and `subheader`; the header and
 *   footer are also projected templates, which the schema does not model.
 * - React declares `header`, `title`, `subTitle` and `footer` as nodes, plus
 *   `children`, `className`, `unstyled`, `pt` and `ptOptions`.
 * - Vue declares no props and no `emits`: every section is a named slot.
 * - No framework declares an event.
 *
 * Deliberately not recorded: the slots and projected templates, and the
 * base-component inputs `pt`, `ptOptions`, `unstyled` and `dt` that Angular and
 * Vue inherit. No accessibility facts are recorded: none of the three sources
 * sets a role or an aria attribute.
 */
export const CARD_METADATA: ComponentMetadata = {
  name: "Card",
  category: "Container",
  description:
    "A content container with optional header, title, subtitle, content and footer sections.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: { packageName: "@ultimate/ng", sourcePath: "packages/ng/src/card/card.ts" },
    react: { packageName: "@ultimate/react", sourcePath: "packages/react/src/card/card.tsx" },
    vue: { packageName: "@ultimate/vue", sourcePath: "packages/vue/src/card/BaseCard.ts" },
  },
  api: {
    ng: {
      props: [
        { name: "header", type: "string | undefined", required: false },
        { name: "subheader", type: "string | undefined", required: false },
      ],
      events: [],
    },
    react: {
      props: [
        {
          name: "header",
          type: "React.ReactNode | ((props: UCardProps) => React.ReactNode)",
          required: false,
        },
        {
          name: "title",
          type: "React.ReactNode | ((props: UCardProps) => React.ReactNode)",
          required: false,
        },
        {
          name: "subTitle",
          type: "React.ReactNode | ((props: UCardProps) => React.ReactNode)",
          required: false,
        },
        {
          name: "footer",
          type: "React.ReactNode | ((props: UCardProps) => React.ReactNode)",
          required: false,
        },
        { name: "children", type: "React.ReactNode", required: false },
        { name: "className", type: "string | undefined", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: {
      props: [],
      events: [],
    },
  },
  style: {
    componentName: "card",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: ["packages/ng/src/card/card.ts", "packages/ng/src/card/card-style.ts"],
  },
};
