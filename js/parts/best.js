// The best players: a circle picture and the display name. These lists always count everything since the start
import { BEST_LISTS } from "../config.js";
import { face } from "../face.js";
import { full, safe } from "../format.js";
import { icon } from "../icons.js";

let shown = Object.keys(BEST_LISTS)[0];

// play time reads better in hours
const value = (amount, unit) => (unit === "hours" ? (amount < 60 ? `${full(amount)} min` : `${full(amount / 60)} h`) : full(amount));

export function draw(stats) {
  const tabs = document.getElementById("best-tabs"), place = document.getElementById("best");
  tabs.innerHTML = Object.entries(BEST_LISTS).map(([list, { button }]) => `<button type="button" data-list="${list}" aria-pressed="${list === shown}">${button}</button>`).join("");
  tabs.onclick = (event) => {
    if (!event.target.dataset.list) return;
    shown = event.target.dataset.list;
    draw(stats);
    tabs.querySelector(`[data-list="${shown}"]`).focus();
  };

  const { text, unit, color } = BEST_LISTS[shown], { People, Lists } = stats.players;
  const lines = (Lists[shown] ?? []).filter(([who]) => People[who]);
  if (!lines.length) { place.innerHTML = '<p class="none">Nobody is on this list yet. A player joins it after leaving the game once.</p>'; return; }
  const line = ([who, amount], index) => `<li data-tip="${safe(People[who].Name)}: ${full(amount)} ${unit === "hours" ? "minutes" : unit}">
    ${index < 3 ? icon(`ui_Medal${3 - index}`) : `<span class="place">${index + 1}</span>`}${face(People[who])}
    <span class="who"><b>${safe(People[who].Name)}</b><small>${value(amount, unit)}${unit === "hours" ? "" : ` ${unit}`}</small></span></li>`;
  place.innerHTML = `<div class="podium" style="--color:${color}"><ol class="first" aria-label="${text}, places 1 to 3">${lines.slice(0, 3).map(line).join("")}</ol>
    ${lines.length > 3 ? `<ol class="others" start="4" aria-label="Places 4 to ${lines.length}">${lines.slice(3).map((one, index) => line(one, index + 3)).join("")}</ol>` : ""}</div>`;
}
