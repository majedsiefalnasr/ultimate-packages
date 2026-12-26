import { defineComponent } from "vue";
import { createBaseComponent } from "@ultimate/vue-core";
import { editorStyleModule } from "./editor-style";

/** Base props for Vue `UEditor` (Tiptap 3, ADR-110). */
export function createBaseEditor() {
  return defineComponent({
    extends: createBaseComponent({ componentName: "editor", styleModule: editorStyleModule }),
    props: {
      modelValue: { type: String, default: undefined },
      defaultValue: { type: String, default: undefined },
      name: { type: String, default: undefined },
      placeholder: { type: String, default: undefined },
      readonly: { type: Boolean, default: false },
      invalid: { type: Boolean, default: false },
      extensions: { type: Array, default: undefined },
      editorStyle: { type: [String, Object], default: undefined },
      showHeader: { type: Boolean, default: true },
      toolbarLabel: { type: String, default: "Editor toolbar" },
    },
  });
}
