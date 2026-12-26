/** Resolve the boundary to focus when a focus trap sentinel receives focus. */
export default function getFocusTrapBoundary(
  container: Element,
  relatedTarget: Node | null,
  oppositeSentinel: Node | null | undefined,
  boundary: "first" | "last"
): "first" | "last" {
  if (relatedTarget === oppositeSentinel || !container.contains(relatedTarget)) {
    return boundary;
  }
  return boundary === "first" ? "last" : "first";
}
