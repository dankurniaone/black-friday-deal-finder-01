// DealHound's front end: hash routes plus the board's controls. The list reads its
// starting filters from the hash query (so a filtered view is a link you can share),
// and every control re-renders the board through the same filter function.
//
//   #/                                  the board
//   #/?cat=Audio&min=50&sort=discount   the board, pre-filtered
//   #/deal/<id>                         one deal
//
// window.__shotReady is false while a page renders and true once it is on screen, so
// a screenshot script knows when to capture.

import { deals, CATEGORIES, STORES } from "./data.js";
import { applyFilters, boardStats, defaultState, SORTS } from "./filters.js";
import { board, dealPage, missing } from "./views.js";
import { usd } from "./format.js";

const app = document.getElementById("app");
const state = defaultState();
let firstRender = true;

function readHashQuery() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query ?? "");
  if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) state.category = params.get("cat");
  if (params.get("store") && STORES.includes(params.get("store"))) state.store = params.get("store");
  const min = Number(params.get("min"));
  if (Number.isFinite(min) && min >= 0 && min <= 90) state.minOff = min;
  if (params.get("sort") && SORTS[params.get("sort")]) state.sort = params.get("sort");
  if (params.get("q")) state.q = params.get("q");
  if (params.get("newlows") === "1") state.newLowsOnly = true;
  return path;
}

function renderStats() {
  const s = boardStats(deals);
  document.getElementById("stat-deals").textContent = String(s.count);
  document.getElementById("stat-lows").textContent = String(s.newLows);
  document.getElementById("stat-avg").textContent = `${s.avgOff}%`;
  document.getElementById("stat-saved").textContent = usd(s.totalSaved);
}

function syncControls() {
  document.querySelectorAll("#cat-chips button").forEach((b) => {
    b.classList.toggle("on", b.dataset.cat === state.category);
  });
  document.getElementById("store-sel").value = state.store;
  document.getElementById("min-sel").value = String(state.minOff);
  document.getElementById("sort-sel").value = state.sort;
  document.getElementById("lows-only").checked = state.newLowsOnly;
}

function renderControls() {
  const chips = document.getElementById("cat-chips");
  chips.innerHTML = CATEGORIES.map((c) => `<button type="button" data-cat="${c}">${c}</button>`).join("");
  chips.querySelectorAll("button").forEach((b) => {
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      render();
    });
  });
  const storeSel = document.getElementById("store-sel");
  storeSel.innerHTML = STORES.map((s) => `<option>${s}</option>`).join("");
  storeSel.addEventListener("change", () => {
    state.store = storeSel.value;
    render();
  });
  const minSel = document.getElementById("min-sel");
  minSel.addEventListener("change", () => {
    state.minOff = Number(minSel.value);
    render();
  });
  const sortSel = document.getElementById("sort-sel");
  sortSel.innerHTML = Object.entries(SORTS)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`)
    .join("");
  sortSel.addEventListener("change", () => {
    state.sort = sortSel.value;
    render();
  });
  const lows = document.getElementById("lows-only");
  lows.addEventListener("change", () => {
    state.newLowsOnly = lows.checked;
    render();
  });
  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    state.q = search.value;
    render();
  });
}

function render() {
  window.__shotReady = false;
  // The hash query sets the starting filters exactly once, on first load; after
  // that the controls own the state, so a click is never undone by the hash.
  const path = firstRender ? readHashQuery() : location.hash.replace(/^#\/?/, "").split("?")[0];
  firstRender = false;
  const match = path.match(/^deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else {
    document.title = "DealHound — Black Friday 2026";
    const shown = applyFilters(deals, state);
    app.innerHTML = board(shown, state, deals.length);
  }
  syncControls();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

renderStats();
renderControls();
window.addEventListener("hashchange", render);
render();
