// The player search: write a username, see the graveyard and the gear of that player
import { CARD_NUMBERS, SLOTS, TOMB_ROWS } from "../config.js";
import { face } from "../face.js";
import { full, safe, short } from "../format.js";
import { gear, icon } from "../icons.js";

const SHORTEST = 2, MOST = 8; // letters before it searches, names in the list
const loaded = {}; // the files that were already read
let stats, found = [], ask = 0;
const at = (id) => document.getElementById(id);

async function cardsFor(user) { // the players are in many small files, by the first two letters of the username
  const file = user.slice(0, SHORTEST);
  if (!stats.players.Files?.includes(file)) return [];
  loaded[file] ??= fetch(`players/cards/${encodeURIComponent(file)}.json`).then((answer) => (answer.ok ? answer.json() : []));
  return loaded[file];
}

function tomb(text, number) {
  if (!text) return `<div class="tomb empty" data-tip="Tomb ${number}: empty"><i></i></div>`;
  const [soul, level, stars] = text.split("."), name = safe(stats.name("Used_", soul));
  return `<div class="tomb" data-tip="Tomb ${number}: ${name}, level ${level}${stars > 1 ? `, ${stars} stars` : ""}"><i>${icon(`Soul_${soul}`)}<b>${level}</b></i>${stars > 1 ? `<em>${"\u2605".repeat(Math.min(stars, 5))}</em>` : ""}<span>${name.replace(/ Soul$/, "")}</span></div>`;
}

function yard(card) { // the tombs stand like in the game: number 1 is in the last row next to the coffin
  return `<div class="plot">${TOMB_ROWS.map((row) => `<div class="tomb-row">${row.map((number) => (number ? tomb(card.Tombs[number - 1] ?? "", number) : number === 0 ? '<span class="crypt" aria-hidden="true"></span>' : "<span></span>")).join("")}</div>`).join("")}</div>`;
}

function show(card) {
  const souls = card.Tombs.filter(Boolean), levels = souls.map((text) => Number(text.split(".")[1]));
  const wearing = { Tool: card.Tool, Bag: card.Bag, ...card.Worn };
  const day = new Date(card.At * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  at("player").innerHTML = `
    <div class="who-top">${face(card)}<div><h3>${safe(card.Name)}</h3><p>@${safe(card.User)}. Last played ${day}</p></div></div>
    <div class="card">
      <div><h4>Graveyard</h4><p>${souls.length} of ${card.Tombs.length} tombs have a soul${souls.length ? `. Highest level ${Math.max(...levels)}, average ${(levels.reduce((sum, level) => sum + level, 0) / levels.length).toFixed(1)}` : ""}</p>${yard(card)}</div>
      <div><h4>Gear</h4><ul class="gear">${SLOTS.map(([slot, text]) => {
        const id = wearing[slot];
        return `<li class="${id ? "" : "empty"}">${id ? gear(id) : '<span class="icon"></span>'}<span><small>${text}</small>${id ? safe(stats.name("Gear_", id)) : "Nothing"}</span></li>`;
      }).join("")}</ul>
      <h4>Numbers</h4><dl class="card-numbers">${CARD_NUMBERS.map(([stat, text]) => {
        const amount = card.Numbers[stat] ?? card[stat] ?? 0;
        return `<div data-tip="${full(amount)}"><dt>${text}</dt><dd>${stat === "MinutesPlayed" && amount >= 60 ? `${full(amount / 60)} h` : stat === "MinutesPlayed" ? `${amount} min` : short(amount)}</dd></div>`;
      }).join("")}</dl></div>
    </div>`;
}

function choose(card) {
  at("search").value = card.User;
  at("search-list").innerHTML = "";
  at("search-text").textContent = "";
  show(card);
}

async function look() {
  const user = at("search").value.trim().replace(/^@/, "").toLowerCase(), mine = ++ask;
  if (user.length < SHORTEST) { at("search-list").innerHTML = ""; at("search-text").textContent = ""; return; }
  let cards = [];
  try { cards = await cardsFor(user); } catch (problem) { console.error(problem); }
  if (mine !== ask) return; // more was typed in the meantime
  found = cards.filter((card) => card.User.toLowerCase().startsWith(user)).sort((a, b) => a.User.length - b.User.length).slice(0, MOST);
  at("search-list").innerHTML = found.map((card, index) => `<button type="button" data-index="${index}">${face(card)}<span class="who"><b>${safe(card.User)}</b><small>${safe(card.Name)}</small></span></button>`).join("");
  at("search-text").textContent = found.length ? "" : "No player with this username here. A player is in the search after leaving the game once.";
}

export function draw(all) {
  if (stats) { stats = all; return; } // it does not depend on the time at the top
  stats = all;
  at("search").addEventListener("input", look);
  at("search-form").addEventListener("submit", async (event) => { event.preventDefault(); await look(); if (found[0]) choose(found[0]); });
  at("search-list").addEventListener("click", (event) => { const button = event.target.closest("[data-index]"); if (button) choose(found[button.dataset.index]); });
}
