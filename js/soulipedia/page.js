// Soulipedia: everything about the game in one place. The facts are in data/soulipedia.json (made from the game's own numbers).
// A NEW CATEGORY: add it to CATEGORIES in lists.js. If its things have their own page, add a function to ENTRIES in entries.js.
import { setIcons } from "../icons.js";
import { CATEGORIES, start } from "./lists.js";
import { ENTRIES } from "./entries.js";
import { book, href, nameOf, pic, safe, setBook } from "./words.js";

const at = (id) => document.getElementById(id), MOST = 8;
let loading, words = [];

async function load() {
  const [facts, icons] = await Promise.all(["data/soulipedia.json", "img/icons.json"].map(async (file) => {
    const answer = await fetch(file, { cache: "no-cache" });
    if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
    return answer.json();
  }));
  setIcons(icons);
  setBook(facts);
  words = Object.keys(ENTRIES).flatMap((kind) => Object.keys(book[kind]).map((id) => ({ kind, id, text: nameOf(kind, id).toLowerCase() })));
  for (const [id, person] of Object.entries(book.npcs)) for (const quest of person.Quests) words.push({ kind: "npcs", id, text: quest.Name.toLowerCase(), quest: quest.Name });
  at("wiki-search").addEventListener("input", look);
  at("wiki-form").addEventListener("submit", (event) => { event.preventDefault(); at("wiki-found").querySelector("a")?.click(); });
  at("wiki-found").addEventListener("click", (event) => { if (event.target.closest("a")) { at("wiki-search").value = ""; look(); } });
}

function look() {
  const text = at("wiki-search").value.trim().toLowerCase();
  const found = text ? words.filter((word) => word.text.includes(text)).sort((a, b) => b.text.startsWith(text) - a.text.startsWith(text) || a.text.length - b.text.length).slice(0, MOST) : [];
  at("wiki-found").innerHTML = found.map(({ kind, id, quest }) => `<a href="${href(kind, id)}">${pic(kind, id)}<span><b>${safe(quest ?? nameOf(kind, id))}</b><small>${quest ? `Quest of ${safe(nameOf(kind, id))}` : CATEGORIES[kind].name}</small></span></a>`).join("") || (text ? "<p>Nothing with this name</p>" : "");
}

export async function show(kind, id) {
  loading ??= load().catch((problem) => { loading = undefined; throw problem; });
  await loading;
  const category = Object.hasOwn(CATEGORIES, kind ?? "") ? CATEGORIES[kind] : undefined;
  const thing = category && id && Object.hasOwn(ENTRIES, kind) && Object.hasOwn(book[kind], id) ? book[kind][id] : undefined;
  at("wiki-menu").innerHTML = [["", "Start"], ...Object.entries(CATEGORIES).map(([key, { name }]) => [key, name])]
    .map(([key, name]) => `<a href="#soulipedia${key ? `/${key}` : ""}"${(category ? kind : "") === key ? ' aria-current="page"' : ""}>${name}</a>`).join("");
  at("wiki-page").innerHTML = thing
    ? `<p class="back"><a href="${href(kind)}">${category.name}</a></p><h2>${safe(thing.Name)}</h2><div class="entry">${ENTRIES[kind](thing, id)}</div>`
    : category ? `<h2>${category.name}</h2><p class="lead">${category.text}</p>${category.draw()}`
      : `<h2>Welcome to Soulipedia</h2><p class="lead">Pick something on the list, or search for a name.</p>${start()}<p class="made">From the game on ${new Date(`${book.Made}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. Numbers can change with updates.</p>`;
  document.title = `${thing?.Name ?? category?.name ?? "Soulipedia"}${category ? " | Soulipedia" : ""}`;
  at("wiki-menu").querySelector("[aria-current]")?.scrollIntoView({ block: "nearest", inline: "center" });
  if (category) scrollTo({ top: Math.min(scrollY, at("wiki").offsetTop) });
}
