// The views: the board (list of deal cards) and one deal's page. HTML strings only;
// main.js wires the controls and the router. Every card shows the same facts a shopper
// needs to act: product, store, sale price, usual price, discount, verdict with its
// evidence, when the price was checked and where it was read, and the store link.

import { checkedLabel, escape, percentOff, priceLabel, saved, usd, verdictLabel, wasLabel } from "./format.js";

function verdictPill(d) {
  return `<span class="verdict ${d.verdict}">${verdictLabel(d.verdict)}</span>`;
}

function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span><span class="off">${percentOff(d)}% off</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="price">${priceLabel(d)} <s>${wasLabel(d)}</s> <span class="save">save ${usd(saved(d))}</span></p>
  <p class="verdict-line">${verdictPill(d)} <span class="note">${escape(d.verdictNote)}</span></p>
  <p class="meta">Checked ${checkedLabel(d.checked)} &middot; Read in ${escape(d.source)}</p>
  <p class="cta"><a class="btn" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
</article>`;
}

export function board(deals, state, total) {
  const stats = `<p class="count">${deals.length} of ${total} deals shown</p>`;
  if (deals.length === 0) {
    return `<h1>Black Friday deals</h1>${stats}<p class="empty">No deal matches these filters. Clear the search or lower the discount bar.</p>`;
  }
  return `<h1>Black Friday deals</h1>${stats}<div class="grid">${deals.map(card).join("")}</div>`;
}

function compareRows(d) {
  if (!d.compare || d.compare.length === 0) return "";
  const rows = d.compare
    .map(
      (c) =>
        `<tr><td>${escape(c.store)}</td><td>${usd(c.price)}</td><td><a href="${escape(c.url)}" target="_blank" rel="noopener">Check ${escape(c.store)} &rarr;</a></td></tr>`,
    )
    .join("");
  return `<h2>Same product, other stores</h2>
<table class="compare"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead>
<tbody><tr class="best"><td>${escape(d.store)} (this deal)</td><td>${priceLabel(d)}</td><td><a href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></td></tr>${rows}</tbody></table>`;
}

export function dealPage(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top"><span class="store">${escape(d.store)}</span><span class="cat">${escape(d.category)}</span><span class="off">${percentOff(d)}% off</span></div>
  <h1>${escape(d.title)}</h1>
  <p class="price big">${priceLabel(d)} <s>${wasLabel(d)}</s> <span class="save">you save ${usd(saved(d))}</span></p>
  <p class="verdict-line">${verdictPill(d)} <span class="note">${escape(d.verdictNote)}</span></p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${priceLabel(d)}</dd>
    <dt>Usual price</dt><dd>${wasLabel(d)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off, save ${usd(saved(d))}</dd>
    <dt>Checked</dt><dd>${checkedLabel(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="cta"><a class="btn big" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} &rarr;</a></p>
  ${compareRows(d)}
</article>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
