// Small helpers of Soulipedia: links, pictures, prices, chances. Everything that is text goes through safe().
import { full, safe } from "../format.js";
import { drop, gear, icon, monster } from "../icons.js";

export { full, safe };
export let book; // data/soulipedia.json
export const setBook = (data) => { book = data; };

export const COLORS = { Green: "#3fae66", Blue: "#4f8ff0", White: "#efeaf8" }, COLOR_OF = { Nature: "Green", Death: "Blue", Holy: "White" };
export const pathTag = (path) => (path ? `<span class="path">${drop(COLORS[COLOR_OF[path]])}${path}</span>` : "");
export const photo = (file, name) => `<img src="img/wiki/${encodeURIComponent(file)}" alt="${safe(name)}" loading="lazy">`;

// the picture of a thing: pic("souls", "Zombie")
export function pic(kind, id) {
  if (kind === "souls") return icon(`Soul_${id}`);
  if (kind === "skills") return icon(`Skill_${id}`);
  if (kind === "items") return icon(`Item_${id}`);
  if (kind === "gear") return gear(id);
  if (kind === "monoliths") return icon(`Monolith_${id}`);
  if (kind === "monsters") return monster(id);
  return photo(book[kind][id].Picture, "");
}
export const nameOf = (kind, id) => book[kind][id]?.Name ?? id;
export const href = (kind, id) => `#soulipedia/${kind}${id ? `/${encodeURIComponent(id)}` : ""}`;

// a link with a small picture: link("items", "Bone", "30 ")
export function link(kind, id, before = "", after = "") {
  if (!book[kind]?.[id]) return `${before}${safe(id)}${after}`;
  return `<a class="thing" href="${href(kind, id)}">${pic(kind, id)}<span>${before}${safe(nameOf(kind, id))}${after}</span></a>`;
}
export const souls = (amount) => `<span class="thing">${icon("ui_Fragment")}<span>${full(amount)} souls</span></span>`;
export const wishes = (amount) => `<span class="thing">${icon("ui_RefinedWish")}<span>${amount} Refined Wish${amount === 1 ? "" : "es"}</span></span>`;
export const join = (parts) => `<div class="things">${parts.join("")}</div>`;

// anything that can be a reward or a drop
export function prize(id, amount) {
  const times = amount > 1 ? `${full(amount)} ` : "";
  if (id === "Souls") return souls(amount);
  if (id === "RW") return wishes(amount ?? 1);
  if (id === "Ectoplasm") return `<span class="thing">${icon("ui_Ecto")}<span>${full(amount)} ectoplasm</span></span>`;
  if (id === "Stack") return "";
  if (id === "Bag") return `<span class="thing">${icon("ui_Backpack")}<span>${chance(amount)} of your bag full of ectoplasm</span></span>`;
  if (id === "Lantern") return `<span class="thing">${icon("ui_Lantern")}<span>Mystery Lantern (${chance(amount)})</span></span>`;
  const soul = id.match(/^(?:Lantern|Soul)_(.+)$/)?.[1];
  return soul ? link("souls", soul, times, " Lantern") : link("items", id, times);
}

export function chance(p) { // 0.075 = 7.5%
  const percent = p * 100;
  const text = percent >= 10 ? percent.toFixed(1) : percent >= 0.1 ? percent.toFixed(2) : percent.toFixed(3);
  return `${Number(text)}%`;
}
export const oneIn = (p) => (p < 0.2 ? `about 1 in ${full(1 / p)}` : "");
export function time(seconds) {
  if (seconds < 60) return `${seconds} seconds`;
  if (seconds < 5400) return `${Math.round(seconds / 60)} minute${seconds < 90 ? "" : "s"}`;
  return `${Number((seconds / 3600).toFixed(1))} hours`;
}
export function long(minutes) { // 90 = 1.5 hours
  const [amount, word] = minutes < 60 ? [minutes, "minute"] : minutes < 1440 ? [minutes / 60, "hour"] : [minutes / 1440, "day"];
  return `${Number(amount.toFixed(1))} ${word}${amount === 1 ? "" : "s"}`;
}
// "12 badges, 6 of them Silver or better": badges the player needs, by rank
export const badgeNeed = (needs) => `${needs[0]} badges${needs.slice(1).map((amount, index) => `, ${amount} ${book.BadgeTiers[index + 1]} or better`).join("")}`;
export const need = (amount) => (amount ? `${amount} souls` : "Nothing, it is open");

// rows of a table: table(["Item", "Chance"], [[a, b], ...])
export const table = (heads, rows) => `<div class="scroll"><table class="facts"><thead><tr>${heads.map((head) => `<th>${head}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell ?? ""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
export const part = (title, body, note = "") => (body ? `<section class="wiki-part"><h3>${title}</h3>${note ? `<p>${note}</p>` : ""}${body}</section>` : "");
export const box = (picture, facts, look = "") => `<aside class="box ${look}">${picture}<dl>${facts.filter(([, value]) => value !== undefined && value !== "").map(([what, value]) => `<div><dt>${what}</dt><dd>${value}</dd></div>`).join("")}</dl></aside>`;
