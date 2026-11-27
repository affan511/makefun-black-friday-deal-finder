// DealSieve's views: the list and the deal page, rendered as HTML strings.
// Nothing here fetches anything: every deal, price and link comes from data.js.

import { deals, CHECKED_LABEL } from "./data.js";
import { discountPct, savedAmount, money } from "./filters.js";

export const SIGNAL_LABEL = {
  record: "RECORD LOW",
  great: "GREAT DEAL",
  good: "GOOD DEAL",
  rare: "RARE CUT",
  modest: "MODEST",
};

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function signalBadge(deal) {
  return `<span class="badge badge-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const compare = deal.compare
    ? `<p class="compare">Also ${money(deal.compare.price)} at ${esc(deal.compare.store)} — <a href="${esc(deal.compare.url)}" target="_blank" rel="noopener">check it</a>. ${esc(deal.compare.note)}</p>`
    : "";
  const note = deal.note ? `<p class="note">${esc(deal.note)}</p>` : "";
  return `<article class="card">
    <div class="card-top">${signalBadge(deal)}<span class="pct">−${pct}%</span></div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <p class="meta">${esc(deal.store)} · ${esc(deal.category)}</p>
    <p class="prices"><span class="now">${money(deal.price)}</span> <s>${money(deal.was)}</s> <span class="save">save ${money(savedAmount(deal))}</span></p>
    <p class="why">${esc(deal.why)}</p>
    ${note}${compare}
    <p class="checked">Checked ${CHECKED_LABEL} · ${esc(deal.source)}</p>
    <p class="actions"><a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a> <a class="details-link" href="#/deal/${deal.id}">Why this verdict</a></p>
  </article>`;
}

export function renderList(list, total) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount — all ${total} deals are still on the board.</p>`;
  }
  return `<p class="count">Showing ${list.length} of ${total} deals · sorted best first</p>
  <div class="grid">${list.map(dealCard).join("")}</div>`;
}

export function renderDetail(deal) {
  const pct = discountPct(deal);
  const others = deals
    .filter((d) => d.id !== deal.id && d.category === deal.category)
    .slice(0, 3);
  const compare = deal.compare
    ? `<section class="compare-box"><h2>Same product, another store</h2>
       <p>${esc(deal.title)} is also ${money(deal.compare.price)} at ${esc(deal.compare.store)}.
       <a href="${esc(deal.compare.url)}" target="_blank" rel="noopener">Check ${esc(deal.compare.store)}</a>.
       ${esc(deal.compare.note)}</p></section>`
    : "";
  const note = deal.note ? `<p class="note">${esc(deal.note)}</p>` : "";
  return `<p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <div class="card-top">${signalBadge(deal)}<span class="pct">−${pct}%</span></div>
    <h2>${esc(deal.title)}</h2>
    <p class="meta">${esc(deal.store)} · ${esc(deal.category)}</p>
    <p class="prices big"><span class="now">${money(deal.price)}</span> <s>${money(deal.was)}</s> <span class="save">you save ${money(savedAmount(deal))} (${pct}% off)</span></p>
    <section><h2>Why this verdict</h2><p>${esc(deal.why)}</p>${note}</section>
    ${compare}
    <section><h2>How it was checked</h2>
    <p>Price read from ${esc(deal.source)} on ${CHECKED_LABEL}. The discount is computed from the two prices shown — never typed in. Prices move fast in a sale: confirm the price at the store before you buy.</p></section>
    <p class="actions"><a class="store-link" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a></p>
  </article>
  ${others.length ? `<section class="more"><h2>More in ${esc(deal.category)}</h2><div class="grid">${others.map(dealCard).join("")}</div></section>` : ""}`;
}

export function renderNotFound(id) {
  return `<p class="empty">No deal called “${esc(id)}” is on this board. <a href="#/">Back to all deals</a>.</p>`;
}
