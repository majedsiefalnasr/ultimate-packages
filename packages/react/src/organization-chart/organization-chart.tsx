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
  value?: OrganizationChartNodeData[] | null;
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
            : "M12.2015 10.398C12.0968 10.3985 11.993 10.378 11.8962 10.3379C11.7995 10.2977 11.7117 10.2386 11.6381 10.1641L7.01744 5.52606L2.26584 10.2458C2.11386 10.3562 1.92777 10.4094 1.74039 10.396C1.55301 10.3826 1.37639 10.3034 1.24166 10.1725C1.10693 10.0416 1.02276 9.86734 1.00399 9.68042C0.985221 9.4935 1.03306 9.30596 1.13907 9.15087L6.45405 3.8359C6.60336 3.68678 6.80586 3.60303 7.01701 3.60303C7.22816 3.60303 7.43065 3.68678 7.57997 3.8359L12.8949 9.15087C13.001 9.30596 13.0488 9.4935 13.03 9.68042C13.0112 9.86734 12.9271 10.0416 12.7923 10.1725C12.6349 10.3204 12.4267 10.401 12.2108 10.398H12.2015Z"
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

interface OrganizationChartNodeProps {
  node: OrganizationChartNodeData;
  selectionMode?: SelectionMode;
  selection?: UOrganizationChartProps["selection"];
  onSelectionChange?: UOrganizationChartProps["onSelectionChange"];
  onNodeSelect?: UOrganizationChartProps["onNodeSelect"];
  onNodeUnselect?: UOrganizationChartProps["onNodeUnselect"];
  nodeTemplate?: UOrganizationChartProps["nodeTemplate"];
  togglerIcon?: UOrganizationChartProps["togglerIcon"];
  cx: (key: string) => string | undefined;
  ptm: (key: string, params?: Record<string, unknown>) => Record<string, unknown>;
  mergeProps: (...props: (Record<string, unknown> | undefined)[]) => Record<string, unknown>;
}

function OrganizationChartNode({
  node,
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
}: OrganizationChartNodeProps): React.ReactElement {
  const [expanded, setExpanded] = React.useState(node.expanded ?? false);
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
    if (selectionMode === "single") {
      const selected = selection === node;
      if (selected) {
        onNodeUnselect?.({ originalEvent: event, node });
        onSelectionChange?.(null);
      } else {
        onNodeSelect?.({ originalEvent: event, node });
        onSelectionChange?.(node);
      }
    } else {
      const current = Array.isArray(selection) ? selection : [];
      const selected = current.includes(node);
      if (selected) {
        onNodeUnselect?.({ originalEvent: event, node });
        onSelectionChange?.(current.filter((n) => n !== node));
      } else {
        onNodeSelect?.({ originalEvent: event, node });
        onSelectionChange?.([...current, node]);
      }
    }
  };

  const renderTogglerIcon = (): React.ReactNode => {
    const iconProps = ptm("nodeTogglerIcon", { context });
    if (typeof togglerIcon === "function") {
      return (
        <span aria-hidden="true" {...iconProps}>
          {togglerIcon({ expanded, node })}
        </span>
      );
    }
    if (togglerIcon !== undefined && togglerIcon !== null) {
      return (
        <span aria-hidden="true" {...iconProps}>
          {togglerIcon}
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
        setExpanded((e) => !e);
      },
    },
    ptm("nodeToggler", { context })
  );

  const childRows = !isLeaf && children.length > 0 ? chunkChildren(children) : [];

  return (
    <div {...nodeProps}>
      <div {...contentProps}>
        {nodeTemplate ? nodeTemplate(node) : node.label}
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
              {row.map((child, index) => (
                <OrganizationChartNode
                  key={child.key ?? index}
                  node={child}
                  selectionMode={selectionMode}
                  selection={selection}
                  onSelectionChange={onSelectionChange}
                  onNodeSelect={onNodeSelect}
                  onNodeUnselect={onNodeUnselect}
                  nodeTemplate={nodeTemplate}
                  togglerIcon={togglerIcon}
                  cx={cx}
                  ptm={ptm}
                  mergeProps={mergeProps}
                />
              ))}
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
        {(value ?? []).map((node, index) => (
          <OrganizationChartNode
            key={node.key ?? index}
            node={node}
            selectionMode={selectionMode}
            selection={selection}
            onSelectionChange={onSelectionChange}
            onNodeSelect={onNodeSelect}
            onNodeUnselect={onNodeUnselect}
            nodeTemplate={nodeTemplate}
            togglerIcon={togglerIcon}
            cx={cx}
            ptm={ptm}
            mergeProps={mergeProps}
          />
        ))}
      </div>
    );
  }
);
