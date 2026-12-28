// How many times each monster was beaten
import { PERIODS } from "../config.js";
import { full, safe, short } from "../format.js";
import { monster } from "../icons.js";

export function draw(stats) {
  const beaten = new Map(stats.monsters.map((id) => [id, 0]));
  for (const [id, amount] of stats.family("Mob_")) beaten.set(id, amount);
  const list = [...beaten].sort((a, b) => b[1] - a[1]);
  const sum = list.reduce((all, [, amount]) => all + amount, 0), older = stats.get("MobsBeaten") - sum;

  document.getElementById("monsters-text").textContent = sum
    ? `${stats.name("Mob_", list[0][0])} ${list[0][1] === list[1]?.[1] ? "shares first place" : "is beaten the most"}${older > 0 ? `. ${full(older)} more were beaten before each kind was counted` : ""}`
    : `Nobody beat a monster ${PERIODS[stats.period].yet}`;
  document.getElementById("monsters").innerHTML = `<div class="monsters">${list.map(([id, amount]) => {
    const name = safe(stats.name("Mob_", id));
    return `<div class="${amount ? "" : "none"}" data-tip="${name}: beaten ${full(amount)} times">${monster(id)}<span class="num">${short(amount)}</span>${name}</div>`;
  }).join("")}</div>`;
}
