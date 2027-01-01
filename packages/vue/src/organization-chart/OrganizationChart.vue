<script>
import { h, mergeProps } from "vue";
import { createBaseOrganizationChart } from "./BaseOrganizationChart";

const CHEVRON_DOWN_PATH =
  "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z";
const CHEVRON_UP_PATH =
  "M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z";

export default {
  name: "UOrganizationChart",
  extends: createBaseOrganizationChart(),
  inheritAttrs: false,
  data() {
    return { localCollapsedKeys: { ...(this.collapsedKeys ?? {}) } };
  },
  watch: {
    collapsedKeys(value) {
      this.localCollapsedKeys = { ...(value ?? {}) };
    },
  },
  methods: {
    isLeafNode(node) {
      const children = node.children ?? [];
      return node.leaf === false ? false : children.length === 0;
    },
    toggleCollapse(node) {
      if (!this.collapsible || node.collapsible === false || node.key == null) return;
      const keys = { ...this.localCollapsedKeys };
      if (keys[node.key] !== undefined) {
        delete keys[node.key];
        this.localCollapsedKeys = keys;
        this.$emit("node-expand", node);
      } else {
        keys[node.key] = true;
        this.localCollapsedKeys = keys;
        this.$emit("node-collapse", node);
      }
      this.$emit("update:collapsedKeys", keys);
    },
    toggleSelect(node) {
      if (!this.selectionMode || node.selectable === false || node.key == null) return;
      let keys = { ...(this.selectionKeys ?? {}) };
      if (node.key in keys && keys[node.key]) {
        delete keys[node.key];
        this.$emit("node-unselect", node);
      } else {
        if (this.selectionMode === "single") keys = {};
        keys[node.key] = true;
        this.$emit("node-select", node);
      }
      this.$emit("update:selectionKeys", keys);
    },
    renderNodeContent(node) {
      const typedSlot = node.type ? this.$slots[node.type] : undefined;
      if (typedSlot) return typedSlot({ node });
      if (this.$slots.default) return this.$slots.default({ node });
      return node.label;
    },
    renderToggleIcon(node, expanded, context) {
      const iconAttrs = this.ptm("nodeToggleButtonIcon", { context });
      const iconSlot = this.$slots.toggleicon ?? this.$slots.togglericon;
      if (iconSlot) {
        return h("span", mergeProps({ "aria-hidden": "true" }, iconAttrs), [
          iconSlot({ expanded, node }),
        ]);
      }
      return h(
        "svg",
        mergeProps(
          {
            width: "14",
            height: "14",
            viewBox: "0 0 14 14",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            "aria-hidden": "true",
          },
          iconAttrs
        ),
        [
          h("path", {
            d: expanded ? CHEVRON_DOWN_PATH : CHEVRON_UP_PATH,
            fill: "currentColor",
          }),
        ]
      );
    },
    renderNode(node) {
      if (!node) return null;
      const children = node.children ?? [];
      const isLeaf = this.isLeafNode(node);
      const toggleable = this.collapsible && node.collapsible !== false && !isLeaf;
      const expanded = node.key == null || this.localCollapsedKeys[node.key] === undefined;
      const selectable = node.selectable !== false;
      const selected = Boolean(node.key != null && this.selectionKeys?.[node.key]);
      const context = { expanded, selected, selectable, toggleable };

      return h(
        "div",
        mergeProps(
          {
            class: this.cx("node"),
            role: "treeitem",
            "aria-expanded": !isLeaf ? expanded : undefined,
            "aria-selected": this.selectionMode ? selected : undefined,
            "data-selected": selected ? "true" : undefined,
          },
          this.ptm("node", { context })
        ),
        [
          h(
            "div",
            mergeProps(
              {
                class: [this.cx("nodeContent"), node.styleClass, node.className],
                style: node.style,
                tabindex: this.selectionMode ? 0 : undefined,
                onClick: () => this.toggleSelect(node),
                onKeydown: (event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    this.toggleSelect(node);
                  }
                },
              },
              this.ptm("nodeContent", { context })
            ),
            [
              this.renderNodeContent(node),
              toggleable
                ? h(
                    "button",
                    mergeProps(
                      {
                        type: "button",
                        "aria-label": "Toggle " + (node.label ?? "node"),
                        "aria-expanded": expanded,
                        onKeydown: (event) => event.stopPropagation(),
                        onClick: (event) => {
                          event.stopPropagation();
                          this.toggleCollapse(node);
                        },
                      },
                      this.ptm("nodeToggleButton", { context })
                    ),
                    [this.renderToggleIcon(node, expanded, context)]
                  )
                : null,
            ]
          ),
          !isLeaf && children.length
            ? h(
                "div",
                mergeProps(
                  {
                    class: this.cx("children"),
                    role: "group",
                    style: { visibility: expanded ? "inherit" : "hidden" },
                  },
                  this.ptm("nodeChildren", { context })
                ),
                children.map((child) => this.renderNode(child))
              )
            : null,
        ]
      );
    },
  },
  render() {
    return h(
      "div",
      mergeProps(
        {
          class: this.cx("root"),
          role: "tree",
          "aria-label": "Organization chart",
          "aria-multiselectable": this.selectionMode === "multiple",
        },
        this.ptmi("root")
      ),
      [this.renderNode(this.value)]
    );
  },
};
</script>
