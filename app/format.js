// Small formatting helpers, one job each: money, discount math, verdict labels, dates.

export function usd(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return d.was - d.price;
}

export function priceLabel(d) {
  return usd(d.price) + (d.per ?? "");
}

export function wasLabel(d) {
  return usd(d.was) + (d.per ?? "");
}

export const VERDICTS = {
  "new-low": { label: "NEW LOW", hint: "Lowest price ever tracked" },
  strong: { label: "STRONG DEAL", hint: "A deep cut worth acting on" },
  fair: { label: "FAIR DEAL", hint: "A real discount, nothing special" },
  routine: { label: "ROUTINE SALE", hint: "A small cut dressed up as a sale" },
};

export function verdictLabel(v) {
  return VERDICTS[v]?.label ?? "DEAL";
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }) + " UTC";
}

export function escape(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
