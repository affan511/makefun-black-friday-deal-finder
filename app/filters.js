// DealSieve's filters: pure functions over the deal board. Search matches the
// title, store and category; the category, store and minimum-discount filters
// narrow it further; sorting puts the best deals first by default.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return deal.was - deal.price;
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

// The verdict order: a record low outranks a great cut, which outranks a
// good one; a rare cut and a modest cut sit last.
export const SIGNAL_RANK = { record: 0, great: 1, good: 2, rare: 3, modest: 4 };

export function filterDeals(all, { q = "", category = "", store = "", min = 0 }) {
  const needle = q.trim().toLowerCase();
  return all.filter((d) => {
    if (needle && ![d.title, d.store, d.category].join(" ").toLowerCase().includes(needle)) return false;
    if (category && d.category !== category) return false;
    if (store && d.store !== store) return false;
    if (discountPct(d) < min) return false;
    return true;
  });
}

export function sortDeals(list, sort) {
  const out = [...list];
  if (sort === "discount") out.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
  else if (sort === "saved") out.sort((a, b) => savedAmount(b) - savedAmount(a));
  else if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
  else if (sort === "name") out.sort((a, b) => a.title.localeCompare(b.title));
  else out.sort((a, b) => SIGNAL_RANK[a.signal] - SIGNAL_RANK[b.signal] || discountPct(b) - discountPct(a));
  return out;
}
