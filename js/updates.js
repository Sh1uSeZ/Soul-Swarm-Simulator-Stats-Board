// The change log. What it says is in data/updates.json, the newest day first. How to add one: README.md
import { safe } from "./format.js";

const KINDS = { New: "new", Better: "better", Balance: "balance", Fixed: "fixed", Removed: "removed" }; // the word and its colour in css/updates.css
const at = (id) => document.getElementById(id), SEEN = "updates-seen";
let days, picked = "All";

async function load() {
  const answer = await fetch("data/updates.json", { cache: "no-cache" });
  if (!answer.ok) throw new Error(`data/updates.json: ${answer.status}`);
  return answer.json();
}
const get = () => (days ??= load().catch((problem) => { days = undefined; throw problem; }));
const mark = (list) => `${list[0].Date} ${list[0].Changes.length}`;
const seen = { get: () => { try { return localStorage.getItem(SEEN); } catch { return null; } }, set: (text) => { try { localStorage.setItem(SEEN, text); } catch { /* private window */ } } };

// a gold dot on the button when there is something you have not read
export async function startDot() { at("news-dot").hidden = seen.get() === mark(await get()); }

const change = ({ Kind, Text, Link }) => `<li><b class="kind ${KINDS[Kind]}">${safe(Kind)}</b><span>${safe(Text)}${Link ? ` <a href="#${safe(Link)}">Read more</a>` : ""}</span></li>`;
function draw(list) {
  const words = ["All", "Website", ...Object.keys(KINDS)], fits = (item) => picked === "All" || item.Kind === picked || (picked === "Website" && item.Website);
  at("updates-tabs").innerHTML = words.map((word) => `<button type="button" aria-pressed="${word === picked}">${word}</button>`).join("");
  at("updates-page").innerHTML = list.map((day) => ({ ...day, Changes: day.Changes.filter(fits) })).filter((day) => day.Changes.length).map((day) => `<section class="news-day">
    <div><time datetime="${safe(day.Date)}">${new Date(`${day.Date}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time><h2>${safe(day.Title)}</h2></div>
    <ul>${day.Changes.map(change).join("")}</ul></section>`).join("");
}

export async function show() {
  const list = await get();
  draw(list);
  at("updates-tabs").onclick = (event) => {
    if (event.target.tagName !== "BUTTON") return;
    picked = event.target.textContent;
    draw(list);
    [...at("updates-tabs").children].find((button) => button.textContent === picked).focus();
  };
  seen.set(mark(list));
  at("news-dot").hidden = true;
}
