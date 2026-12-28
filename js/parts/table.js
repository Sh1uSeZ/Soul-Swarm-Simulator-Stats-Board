// The table with every number, and its search box
import { LABELS, PERIODS } from "../config.js";
import { full, safe } from "../format.js";

function label(stats, stat) {
  if (LABELS[stat]) return LABELS[stat];
  const family = stat.match(/^[A-Za-z]+_/)?.[0];
  return family ? `${LABELS[family] ?? family}: ${stats.name(family, stat.slice(family.length))}` : stat;
}

export function draw(stats) {
  const search = document.getElementById("table-search"), periods = Object.keys(PERIODS);
  search.oninput = () => draw(stats);
  const wanted = search.value.trim().toLowerCase();
  const all = [...new Set(periods.flatMap((period) => Object.keys(stats.of(period))))].map((stat) => [label(stats, stat), stat]);
  const lines = all.filter(([text]) => text.toLowerCase().includes(wanted)).sort((a, b) => a[0].localeCompare(b[0]));
  document.getElementById("table").innerHTML = lines.map(([text, stat]) =>
    `<tr><td>${safe(text)}</td>${periods.map((period) => `<td>${full(stats.of(period)[stat])}</td>`).join("")}</tr>`).join("") || '<tr><td colspan="5">Nothing found</td></tr>';
}
