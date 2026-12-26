/** Lazy loader for the optional `chart.js` peer; isolated so tests can control timing and failure. */
export function loadChart(): Promise<{ default?: unknown }> {
  // The chained `.catch()` lets an application without the optional peer still bundle.
  return import("chart.js/auto").catch((error: unknown) => {
    throw error;
  });
}
