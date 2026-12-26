import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import type { SelectionMode } from "@ultimate/uix-data";
import { organizationChartStyleModule } from "./organization-chart-style";

const MAX_CHILDREN_PER_ROW = 10;

export interface OrganizationChartNodeData {
  key?: string | number;
  label?: string;
  type?: string;
  data?: unknown;
  className?: string;
  style?: React.CSSProperties;
  expanded?: boolean;
  selectable?: boolean;
  leaf?: boolean;
  children?: OrganizationChartNodeData[];
}

export interface UOrganizationChartNodeEvent {
  originalEvent: React.SyntheticEvent;
  node: OrganizationChartNodeData;
}

export interface UOrganizationChartTogglerIconOptions {
  expanded: boolean;
  node: OrganizationChartNodeData;
}

export interface UOrganizationChartRef {
  /** The root element. */
  getElement: () => HTMLDivElement | null;
  /** The props the component was rendered with. */
  props: UOrganizationChartProps;
}

export interface UOrganizationChartProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> {
  value: OrganizationChartNodeData[];
  selectionMode?: SelectionMode;
  selection?: OrganizationChartNodeData | OrganizationChartNodeData[] | null;
  onSelectionChange?: (
    selection: OrganizationChartNodeData | OrganizationChartNodeData[] | null
  ) => void;
  onNodeSelect?: (event: UOrganizationChartNodeEvent) => void;
  onNodeUnselect?: (event: UOrganizationChartNodeEvent) => void;
  /** Renders custom content for each node. Falls back to `node.label`. */
  nodeTemplate?: (node: OrganizationChartNodeData) => React.ReactNode;
  /** Custom icon for the expand/collapse toggle button. Defaults to chevron-down/up. */
  togglerIcon?:
    React.ReactNode | ((options: UOrganizationChartTogglerIconOptions) => React.ReactNode);
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the elements by section: root, node, nodeContent, nodeToggler, nodeTogglerIcon, nodes, children. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

function ChevronIcon({
  expanded,
  ...rest
}: { expanded: boolean } & React.SVGProps<SVGSVGElement>): React.ReactElement {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...rest}
    >
      <path
        d={
          expanded
            ? "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z"
            : "M12.2097 10.4113C12.1057 10.4118 12.0027 10.3915 11.9067 10.3516C11.8107 10.3118 11.7237 10.2532 11.6506 10.1792L6.93602 5.46461L2.22139 10.1476C2.07272 10.244 1.89599 10.2877 1.71953 10.2717C1.54307 10.2556 1.3771 10.1808 1.24822 10.0593C1.11933 9.93766 1.035 9.77633 1.00874 9.6011C0.982477 9.42587 1.0158 9.2469 1.10338 9.09287L6.37701 3.81923C6.52533 3.6711 6.72639 3.58789 6.93602 3.58789C7.14565 3.58789 7.3467 3.6711 7.49502 3.81923L12.7687 9.09287C12.9168 9.24119 13 9.44225 13 9.65187C13 9.8615 12.9168 10.0626 12.7687 10.2109C12.616 10.3487 12.4151 10.4207 12.2097 10.4113Z"
        }
        fill="currentColor"
      />
    </svg>
  );
}

function chunkChildren(children: OrganizationChartNodeData[]): OrganizationChartNodeData[][] {
  const chunks: OrganizationChartNodeData[][] = [];
  for (let i = 0; i < children.length; i += MAX_CHILDREN_PER_ROW) {
    chunks.push(children.slice(i, i + MAX_CHILDREN_PER_ROW));
  }
  return chunks;
}

/** What every node receives unchanged from the root. */
interface OrganizationChartShared extends Pick<
  UOrganizationChartProps,
  | "selectionMode"
  | "selection"
  | "onSelectionChange"
  | "onNodeSelect"
  | "onNodeUnselect"
  | "nodeTemplate"
  | "togglerIcon"
> {
  cx: (key: string) => string | undefined;
  ptm: (key: string, params?: Record<string, unknown>) => Record<string, unknown>;
  mergeProps: (...props: (Record<string, unknown> | undefined)[]) => Record<string, unknown>;
  /** Toggled nodes by path. Held by the root so a node keeps its state when it changes row. */
  toggled: Record<string, boolean>;
  toggle: (path: string, expanded: boolean) => void;
}

interface OrganizationChartNodeProps {
  node: OrganizationChartNodeData;
  /** Keys (or positions) from the root to this node. */
  path: (string | number)[];
  shared: OrganizationChartShared;
}

function OrganizationChartNode({
  node,
  path,
  shared,
}: OrganizationChartNodeProps): React.ReactElement {
  const {
    selectionMode,
    selection,
    onSelectionChange,
    onNodeSelect,
    onNodeUnselect,
    nodeTemplate,
    togglerIcon,
    cx,
    ptm,
    mergeProps,
    toggled,
    toggle,
  } = shared;
  const id = JSON.stringify(path);
  const expanded = toggled[id] ?? node.expanded ?? false;
  const children = node.children ?? [];
  const isLeaf = node.leaf === false ? false : children.length === 0;
  const selectable = node.selectable !== false;
  const isSelected =
    selectionMode === "single"
      ? selection === node
      : Array.isArray(selection) && selection.includes(node);

  const context = { expanded, selected: isSelected, selectable, toggleable: !isLeaf };

  const handleSelect = (event: React.SyntheticEvent): void => {
    if (!selectionMode || !selectable) return;
    (isSelected ? onNodeUnselect : onNodeSelect)?.({ originalEvent: event, node });
    if (selectionMode === "single") {
      onSelectionChange?.(isSelected ? null : node);
      return;
    }
    const current = Array.isArray(selection) ? selection : [];
    onSelectionChange?.(isSelected ? current.filter((n) => n !== node) : [...current, node]);
  };

  const renderTogglerIcon = (): React.ReactNode => {
    const iconProps = ptm("nodeTogglerIcon", { context });
    const custom =
      typeof togglerIcon === "function" ? togglerIcon({ expanded, node }) : togglerIcon;
    if (custom !== undefined && custom !== null) {
      return (
        <span aria-hidden="true" {...iconProps}>
          {custom}
        </span>
      );
    }
    return <ChevronIcon expanded={expanded} {...iconProps} />;
  };

  const nodeProps = mergeProps(
    {
      className: cx("node"),
      role: "treeitem",
      "aria-expanded": !isLeaf ? expanded : undefined,
      "aria-selected": selectionMode ? isSelected : undefined,
    },
    ptm("node", { context })
  );

  const contentProps = mergeProps(
    {
      className: [cx("nodeContent"), node.className].filter(Boolean).join(" ") || undefined,
      style: node.style,
      "data-selected": isSelected || undefined,
      tabIndex: selectionMode ? 0 : undefined,
      onClick: (event: React.MouseEvent) => handleSelect(event),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleSelect(event);
        }
      },
    },
    ptm("nodeContent", { context })
  );

  const togglerProps = mergeProps(
    {
      type: "button",
      "aria-label": "Toggle " + (node.label ?? "node"),
      "aria-expanded": expanded,
      onKeyDown: (event: React.KeyboardEvent) => event.stopPropagation(),
      onClick: (event: React.MouseEvent) => {
        event.stopPropagation();
        toggle(id, !expanded);
      },
    },
    ptm("nodeToggler", { context })
  );

  const childRows = !isLeaf && children.length > 0 ? chunkChildren(children) : [];

  return (
    <div {...nodeProps}>
      <div {...contentProps}>
        {nodeTemplate?.(node) || node.label}
        {!isLeaf && <button {...togglerProps}>{renderTogglerIcon()}</button>}
      </div>
      {childRows.length > 0 && (
        <div
          {...mergeProps(
            {
              className: cx("childrenRows"),
              style: { visibility: expanded ? "inherit" : "hidden" },
            },
            ptm("nodes", { context })
          )}
        >
          {childRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              {...mergeProps(
                {
                  className: cx("children"),
                  role: "group",
                },
                ptm("children", { context })
              )}
            >
              {row.map((child, index) => {
                const childKey = child.key ?? rowIndex * MAX_CHILDREN_PER_ROW + index;
                return (
                  <OrganizationChartNode
                    key={childKey}
                    node={child}
                    path={[...path, childKey]}
                    shared={shared}
                  />
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Ultimate-owned adaptation of PrimeReact's `OrganizationChart` component.
 * Renders a hierarchical tree with semantic `tree`/`treeitem`/`group` roles,
 * token-driven connectors, chunked child rows (max 10 per row), per-node
 * expansion state, selection events, custom templates/icons, `unstyled`, and
 * `pt`/`ptOptions` pass-through.
 */
export const UOrganizationChart = React.forwardRef<UOrganizationChartRef, UOrganizationChartProps>(
  function UOrganizationChart(props, ref) {
    const {
      value,
      selectionMode,
      selection,
      onSelectionChange,
      onNodeSelect,
      onNodeUnselect,
      nodeTemplate,
      togglerIcon,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;

    const { cx } = useComponentBase({
      componentName: "organization-chart",
      styleModule: organizationChartStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("organization-chart", {
      props: { ...props, pt, ptOptions },
    });
    const mergeProps = useMergeProps();
    const rootRef = React.useRef<HTMLDivElement>(null);
    const [toggled, setToggled] = React.useState<Record<string, boolean>>({});
    const shared: OrganizationChartShared = {
      selectionMode,
      selection,
      onSelectionChange,
      onNodeSelect,
      onNodeUnselect,
      nodeTemplate,
      togglerIcon,
      cx,
      ptm,
      mergeProps,
      toggled,
      toggle: (id, expanded) => setToggled((current) => ({ ...current, [id]: expanded })),
    };

    React.useImperativeHandle(ref, () => ({
      props,
      getElement: () => rootRef.current,
    }));

    const rootProps = mergeProps(
      {
        ref: rootRef,
        className: [cx("root"), className].filter(Boolean).join(" ") || undefined,
        role: "tree",
        "aria-label": "Organization chart",
        "aria-multiselectable": selectionMode === "multiple",
      },
      rest,
      ptm("root")
    );

    return (
      <div {...rootProps}>
        {value.map((node, index) => {
          const key = node.key ?? index;
          return <OrganizationChartNode key={key} node={node} path={[key]} shared={shared} />;
        })}
      </div>
    );
  }
);
