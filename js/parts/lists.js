// All lists with bars: fields, souls, skills, items (which ones: LISTS in config.js)
import { LISTS } from "../config.js";
import { full, safe } from "../format.js";
import { icon } from "../icons.js";

const SHORT = 10; // so many lines before "Show all"
const open = new Set();

function drawList(stats, [id, start, picture, unit]) {
  const place = document.getElementById(id), list = stats.family(start), most = list[0]?.[1];
  if (!list.length) { place.innerHTML = '<p class="none">Nothing counted yet. This fills up as people play.</p>'; return; }
  const lines = open.has(id) ? list : list.slice(0, SHORT);
  place.innerHTML = `<ul class="rows ${picture ? "" : "plain"}">${lines.map(([what, amount]) => {
    const name = safe(stats.name(start, what));
    return `<li data-tip="${name}: ${full(amount)} ${unit}">${picture ? icon(picture + what) : ""}<span class="name">${name}</span><span class="track"><i style="width:${(amount / most) * 100}%"></i></span><b>${full(amount)}</b></li>`;
  }).join("")}</ul>${list.length > SHORT ? `<button class="more" type="button">${open.has(id) ? "Show fewer" : `Show all ${list.length}`}</button>` : ""}`;
  place.querySelector(".more")?.addEventListener("click", () => {
    if (!open.delete(id)) open.add(id);
    drawList(stats, [id, start, picture, unit]);
    place.querySelector(".more").focus();
  });
}

export function draw(stats) { for (const list of LISTS) drawList(stats, list); }
