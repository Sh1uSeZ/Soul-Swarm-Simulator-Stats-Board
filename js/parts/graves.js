// The graveyard: the most used souls
import { full, safe, short } from "../format.js";
import { icon } from "../icons.js";

const EXAMPLES = ["Zombie", "Skeleton", "Slime", "Goblin", "Pixie", "Wisp", "Puppy", "Ghost"]; // when nothing is counted yet

export function draw(stats) {
  const count = matchMedia("(max-width: 600px)").matches ? 5 : 8;
  const used = stats.family("Used_").filter(([id]) => id !== "Normal").slice(0, count);
  const souls = used.length ? used : EXAMPLES.slice(0, count).map((id) => [id, 0]);
  const most = souls[0][1] || 1;
  document.getElementById("graves").innerHTML = `<div class="yard" style="--count:${souls.length}">${souls.map(([id, minutes]) => `
    <div class="grave" data-tip="${safe(stats.name("Used_", id))}: ${full(minutes)} minutes">${icon(`Soul_${id}`)}
      <div class="stone" style="height:${(minutes / most) * 74}%"><b>${short(minutes)}</b><span>min</span></div></div>`).join("")}</div>
    <div class="grave-names" style="--count:${souls.length}">${souls.map(([id]) => `<span>${safe(stats.name("Used_", id).replace(/ Soul$/, ""))}</span>`).join("")}</div>`;
}
