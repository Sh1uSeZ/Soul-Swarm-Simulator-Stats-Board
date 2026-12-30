// Ectoplasm by field: all of it, or one colour
import { FIELD_TABS } from "../config.js";
import { full, safe } from "../format.js";

let shown = Object.keys(FIELD_TABS)[0];

export function draw(stats) {
  const tabs = document.getElementById("fields-tabs"), place = document.getElementById("fields");
  tabs.innerHTML = Object.entries(FIELD_TABS).map(([start, [text]]) => `<button type="button" data-start="${start}" aria-pressed="${start === shown}">${text}</button>`).join("");
  tabs.onclick = (event) => {
    if (!event.target.dataset.start) return;
    shown = event.target.dataset.start;
    draw(stats);
    tabs.querySelector(`[data-start="${shown}"]`).focus();
  };
  const list = stats.family(shown), blocks = Object.fromEntries(stats.family("Dug_")), color = FIELD_TABS[shown][1];
  place.innerHTML = list.length ? `<ul class="rows plain" style="--color:${color}">${list.map(([id, amount]) => {
    const name = safe(stats.name("Field_", id));
    return `<li data-tip="${name}: ${full(amount)} ectoplasm${blocks[id] ? `, ${full(blocks[id])} blocks dug` : ""}"><span class="name">${name}</span><span class="track"><i style="width:${(amount / list[0][1]) * 100}%"></i></span><b>${full(amount)}</b></li>`;
  }).join("")}</ul>` : '<p class="none">Nothing counted yet. This fills up as people play.</p>';
}
