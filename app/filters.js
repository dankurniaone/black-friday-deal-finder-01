// Filtering and sorting for the board: pure functions over the deals list, so the
// list view and the counts always agree. One state object in, one ordered list out.

import { percentOff, saved } from "./format.js";

export const SORTS = {
  discount: { label: "Biggest discount", fn: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a) },
  saving: { label: "Biggest saving ($)", fn: (a, b) => saved(b) - saved(a) },
  price: { label: "Lowest price", fn: (a, b) => a.price - b.price },
  newlow: { label: "New lows first", fn: (a, b) => rank(a) - rank(b) || percentOff(b) - percentOff(a) },
  az: { label: "A to Z", fn: (a, b) => a.title.localeCompare(b.title) },
};

const VERDICT_RANK = { "new-low": 0, strong: 1, fair: 2, routine: 3 };

function rank(d) {
  return VERDICT_RANK[d.verdict] ?? 9;
}

export function defaultState() {
  return { q: "", category: "All", store: "All stores", minOff: 0, newLowsOnly: false, sort: "discount" };
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (state.newLowsOnly && d.verdict !== "new-low") return false;
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const sort = SORTS[state.sort] ?? SORTS.discount;
  return [...shown].sort(sort.fn);
}

export function boardStats(deals) {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const totalSaved = deals.reduce((sum, d) => sum + saved(d), 0);
  const avgOff = deals.length ? Math.round(deals.reduce((sum, d) => sum + percentOff(d), 0) / deals.length) : 0;
  return { count: deals.length, newLows, totalSaved, avgOff };
}
