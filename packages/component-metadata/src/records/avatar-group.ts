import { SCHEMA_VERSION } from "@ultimate/component-schema";
import type { ComponentMetadata } from "@ultimate/component-schema";

/**
 * Ground truth for every field below (ticket #289):
 * - Angular: packages/ng/src/avatar-group/avatar-group.ts (UAvatarGroup class)
 * - React: packages/react/src/avatar-group/avatar-group.tsx (UAvatarGroupProps interface)
 * - Vue: packages/vue/src/avatar-group/BaseAvatarGroup.ts and
 *   packages/vue/src/avatar-group/AvatarGroup.vue
 *
 * Verified per framework: the component is a layout wrapper with a default
 * content slot. Angular declares no input or output, Vue declares no props and
 * no `emits`, and React declares `children`, `unstyled`, `pt` and `ptOptions`
 * over the native span attributes. No framework declares an event.
 *
 * Accessibility: React and Vue render `role="group"`; the Angular source sets
 * no role. Because the fact is not common to all three frameworks, no
 * accessibility facts are recorded.
 */
export const AVATAR_GROUP_METADATA: ComponentMetadata = {
  name: "AvatarGroup",
  category: "Misc",
  description: "A layout wrapper that groups avatars with an overlapping arrangement.",
  schemaVersion: SCHEMA_VERSION,
  metadataVersion: 1,
  packages: {
    ng: {
      packageName: "@ultimate/ng",
      sourcePath: "packages/ng/src/avatar-group/avatar-group.ts",
    },
    react: {
      packageName: "@ultimate/react",
      sourcePath: "packages/react/src/avatar-group/avatar-group.tsx",
    },
    vue: {
      packageName: "@ultimate/vue",
      sourcePath: "packages/vue/src/avatar-group/BaseAvatarGroup.ts",
    },
  },
  api: {
    ng: { props: [], events: [] },
    react: {
      props: [
        { name: "children", type: "React.ReactNode", required: false },
        { name: "unstyled", type: "boolean | undefined", required: false },
        { name: "pt", type: "PassThrough | undefined", required: false },
        { name: "ptOptions", type: "PassThroughOptions | undefined", required: false },
      ],
      events: [],
    },
    vue: { props: [], events: [] },
  },
  style: {
    componentName: "avatar-group",
  },
  provenanceRef: {
    package: "ng",
    ultimateDestinations: [
      "packages/ng/src/avatar-group/avatar-group.ts",
      "packages/ng/src/avatar-group/avatar-group-style.ts",
    ],
  },
};
