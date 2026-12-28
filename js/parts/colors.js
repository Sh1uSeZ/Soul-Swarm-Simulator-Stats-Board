// Ectoplasm by colour
import { COLORS } from "../config.js";
import { full } from "../format.js";
import { drop } from "../icons.js";

export function draw(stats) {
  const total = stats.get("Ecto_All");
  const rows = COLORS.map(([stat, text, color]) => [text, stats.get(stat), color]);
  rows.push(["No colour", Math.max(0, total - rows.reduce((sum, row) => sum + row[1], 0)), "var(--none)"]);
  const most = Math.max(1, ...rows.map((row) => row[1]));
  document.getElementById("colors").innerHTML = `<ul class="rows">${rows.map(([text, amount, color]) =>
    `<li style="--color:${color}" data-tip="${text}: ${full(amount)}">${drop(color)}<span class="name">${text}</span><span class="track"><i style="width:${(amount / most) * 100}%"></i></span><b>${full(amount)} <small>${total ? Math.round((amount / total) * 100) : 0}%</small></b></li>`).join("")}</ul>`;
}
