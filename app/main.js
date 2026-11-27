// DealSieve's wiring: reads the filters and the page from the hash, renders
// the list or a deal page, and keeps the controls and the hash in step so a
// filtered view is a link you can share or screenshot.

import { deals, STORES, CATEGORIES, CHECKED_LABEL } from "./data.js";
import { filterDeals, sortDeals } from "./filters.js";
import { renderList, renderDetail, renderNotFound } from "./views.js";

const app = document.getElementById("app");
const q = document.getElementById("q");
const cat = document.getElementById("cat");
const store = document.getElementById("store");
const min = document.getElementById("min");
const sort = document.getElementById("sort");

function fillSelect(el, values, label) {
  el.innerHTML = `<option value="">${label}</option>` + values.map((v) => `<option value="${v}">${v}</option>`).join("");
}
fillSelect(cat, CATEGORIES, "All categories");
fillSelect(store, STORES, "All stores");

function readHash() {
  const raw = location.hash.slice(1) || "/";
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  return {
    path,
    state: {
      q: params.get("q") || "",
      category: params.get("cat") || "",
      store: params.get("store") || "",
      min: Number(params.get("min") || 0),
      sort: params.get("sort") || "best",
    },
  };
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category) params.set("cat", state.category);
  if (state.store) params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "best") params.set("sort", state.sort);
  const suffix = params.toString();
  location.hash = "#/" + (suffix ? "?" + suffix : "");
}

function render() {
  const { path, state } = readHash();
  q.value = state.q;
  cat.value = state.category;
  store.value = state.store;
  min.value = String(state.min);
  sort.value = state.sort;
  if (path.startsWith("/deal/")) {
    const deal = deals.find((d) => d.id === path.slice(6));
    app.innerHTML = deal ? renderDetail(deal) : renderNotFound(path.slice(6));
    document.title = deal ? `${deal.title} — DealSieve` : "Deal not found — DealSieve";
    window.scrollTo(0, 0);
    return;
  }
  const shown = sortDeals(filterDeals(deals, state), state.sort);
  app.innerHTML = renderList(shown, deals.length);
  document.title = "DealSieve — real Black Friday deals, checked";
}

function currentState() {
  return {
    q: q.value,
    category: cat.value,
    store: store.value,
    min: Number(min.value),
    sort: sort.value,
  };
}

for (const el of [q, cat, store, min, sort]) {
  el.addEventListener(el === q ? "input" : "change", () => writeHash(currentState()));
}
document.getElementById("clear").addEventListener("click", () => {
  location.hash = "#/";
});

document.getElementById("checked-line").textContent =
  `${deals.length} deals · all prices checked ${CHECKED_LABEL}`;

window.addEventListener("hashchange", render);
render();
