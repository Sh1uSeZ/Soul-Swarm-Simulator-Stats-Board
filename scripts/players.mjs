// The best players and the player search: names, pictures and what they have in the game. Saved in players/, which is made new every hour and is NOT saved on GitHub,
// so a player who is taken off (see README.md) is really gone. No user ids are saved anywhere.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { readEntry } from "./roblox.mjs";
import { SOURCE } from "./settings.mjs";

const FOLDER = new URL("../players/", import.meta.url);
const THUMBNAILS = process.env.ROBLOX_THUMBNAILS ?? "https://thumbnails.roblox.com"; // another address is only for tests
const MOST_BYTES = 300000;
const CARD_KEYS = 20; // the same number as CARD_KEYS in GlobalStats
const MOST_PICTURES = 300; // the players who played last get a picture, everybody else the first letter of the name

async function pictureLinks(ids) { // { "123": "https://tr.rbxcdn.com/..." }
  const links = {};
  for (let first = 0; first < ids.length; first += 100) {
    const answer = await fetch(`${THUMBNAILS}/v1/users/avatar-headshot?userIds=${ids.slice(first, first + 100).join(",")}&size=150x150&format=Png&isCircular=true`, { signal: AbortSignal.timeout(20000) });
    if (!answer.ok) throw new Error(`Roblox has no pictures (${answer.status})`);
    for (const { targetId, state, imageUrl } of (await answer.json()).data) if (state === "Completed") links[targetId] = imageUrl;
  }
  return links;
}

async function picture(link) { // only real PNG pictures from Roblox
  if (!link || (!process.env.ROBLOX_THUMBNAILS && !/^https:\/\/[a-z0-9-]+\.rbxcdn\.com\//.test(link))) return null;
  try {
    const answer = await fetch(link, { signal: AbortSignal.timeout(20000) });
    const bytes = Buffer.from(await answer.arrayBuffer());
    return answer.ok && bytes.length < MOST_BYTES && bytes.subarray(1, 4).toString() === "PNG" ? bytes : null;
  } catch { return null; } // the page shows the first letter of the name instead
}

const text = (value, most) => (typeof value === "string" ? value.slice(0, most) : "");
const amount = (value) => (Number.isFinite(value) ? Math.round(value) : 0);
const words = (list, change) => Object.fromEntries(Object.entries(list ?? {}).filter(([key]) => /^\w{1,30}$/.test(key)).map(([key, value]) => [key, change(value)]));

// The same check as in js/parts/search.js: in which file a username is
const fileOf = (user) => user.toLowerCase().slice(0, 2);

function cardOf(raw) { // only what the page shows, and only in the shape it expects
  if (!raw || !/^\w{3,20}$/.test(raw.User)) return null;
  return {
    User: raw.User, Name: text(raw.Name, 40) || raw.User, Picture: null, At: amount(raw.At),
    Tombs: text(raw.Tombs, 3000).split("|").slice(0, 60).map((tomb) => (/^\w+\.\d+\.\d+$/.test(tomb) ? tomb : "")),
    Tool: text(raw.Tool, 30), Bag: text(raw.Bag, 30), Worn: words(raw.Worn, (id) => text(id, 30)),
    Numbers: words(raw.Numbers, amount), Found: amount(raw.Found), Badges: amount(raw.Badges),
  };
}

export async function savePlayers() {
  const best = await readEntry("best"); // GlobalStats in the game writes it every 30 minutes
  const keys = await Promise.all(Array.from({ length: CARD_KEYS }, (_, index) => readEntry(`cards_${index + 1}`)));
  await rm(FOLDER, { recursive: true, force: true });
  await mkdir(new URL("cards/", FOLDER), { recursive: true });

  const people = new Map(), Lists = {}; // people: user id -> { Name, Picture }. The ids never leave this file
  for (const [list, lines] of Object.entries(best?.Lists ?? {})) {
    Lists[list] = [];
    for (const { UserId, Amount } of Array.isArray(lines) ? lines : []) {
      const name = best.Names?.[UserId];
      if (!Number.isSafeInteger(UserId) || !Number.isFinite(Amount) || typeof name !== "string") continue;
      if (!people.has(UserId)) people.set(UserId, { Name: name.slice(0, 40), Picture: null });
      Lists[list].push([[...people.keys()].indexOf(UserId), Math.round(Amount)]);
    }
  }
  const cards = new Map(keys.flatMap((key) => Object.entries(key ?? {})).map(([id, raw]) => [Number(id), cardOf(raw)]).filter(([id, card]) => Number.isSafeInteger(id) && card)
    .sort((a, b) => b[1].At - a[1].At));

  const ids = [...new Set([...people.keys(), ...[...cards.keys()].slice(0, MOST_PICTURES)])];
  let links = {};
  if (ids.length) try { links = await pictureLinks(ids); } catch (problem) { console.log(`::warning::${problem.message}. The page shows letters instead.`); }
  for (let first = 0; first < ids.length; first += 20) { // 20 at a time
    await Promise.all(ids.slice(first, first + 20).map(async (id, index) => {
      const bytes = await picture(links[id]), file = `${first + index + 1}.png`;
      if (!bytes) return;
      await writeFile(new URL(file, FOLDER), bytes);
      for (const who of [people.get(id), cards.get(id)]) if (who) who.Picture = file;
    }));
  }

  const files = {};
  for (const card of cards.values()) (files[fileOf(card.User)] ??= []).push(card);
  await Promise.all(Object.entries(files).map(([name, list]) => writeFile(new URL(`cards/${name}.json`, FOLDER), JSON.stringify(list) + "\n")));
  await writeFile(new URL("players.json", FOLDER), JSON.stringify({ Source: SOURCE, People: [...people.values()], Lists, Cards: cards.size, Files: Object.keys(files) }) + "\n");
  console.log(`Best players: ${people.size}. Players in the search: ${cards.size}`);
}
