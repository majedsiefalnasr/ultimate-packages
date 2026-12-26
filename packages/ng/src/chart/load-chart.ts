/** Lazy import seam for the optional `chart.js` peer (default of `U_CHART_LOADER`). */
export function loadChart(): Promise<{ default?: unknown }> {
  // The chained `.catch()` lets an application without the optional peer still bundle.
  return import("chart.js/auto").catch((error: unknown) => {
    throw error;
  });
}
