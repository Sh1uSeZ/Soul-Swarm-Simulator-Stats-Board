// THE ROBOT: reads the numbers of all players from Roblox and saves them in data/. GitHub starts it every hour (.github/workflows/update.yml).
// If anything goes wrong nothing is saved, so the website keeps the last good numbers.
import { readFile, writeFile } from "node:fs/promises";
import { savePlayers } from "./players.mjs";
import { readEntry } from "./roblox.mjs";
import { DAYS_BACK, KEEP_PER_DAY, PARTS, SOURCE } from "./settings.mjs";

const LATEST = new URL("../data/latest.json", import.meta.url), HISTORY = new URL("../data/history.json", import.meta.url);
const DAY = 86400000;
const dayOf = (time) => new Date(time).toISOString().slice(0, 10); // 2026-12-29 (UTC, like the game)

// the game saves every number in 6 parts: add them up
async function readSum(key) {
  const parts = await Promise.all(Array.from({ length: PARTS }, (_, part) => readEntry(`${key}_${part + 1}`)));
  const sum = {};
  for (const part of parts) {
    for (const [stat, amount] of Object.entries(part ?? {})) if (Number.isFinite(amount)) sum[stat] = (sum[stat] ?? 0) + amount;
  }
  return Object.fromEntries(Object.entries(sum).sort().map(([stat, amount]) => [stat, Math.round(amount)]));
}

const save = (file, data) => writeFile(file, JSON.stringify(data, null, 1) + "\n");

async function update() {
  const now = Date.now(), today = dayOf(now);
  const Periods = {};
  for (const [period, key] of Object.entries({ Ever: "totals", Year: today.slice(0, 4), Month: today.slice(0, 7), Today: today })) Periods[period] = await readSum(key);

  const before = JSON.parse(await readFile(LATEST, "utf8"));
  if (before.Source === SOURCE && before.Periods.Ever.Ecto_All && !Periods.Ever.Ecto_All) throw new Error("Roblox suddenly has no numbers any more. The old ones are kept. Is DATA_STORE in scripts/settings.mjs still the right name?");

  const old = JSON.parse(await readFile(HISTORY, "utf8"));
  const Days = old.Source === SOURCE ? old.Days : {}; // test numbers and real numbers never mix
  for (let back = DAYS_BACK - 1; back >= 0; back--) {
    const day = dayOf(now - back * DAY);
    if (Days[day] && back > 1) continue; // today and yesterday can still change
    const sum = back === 0 ? Periods.Today : await readSum(day);
    Days[day] = Object.fromEntries(KEEP_PER_DAY.filter((stat) => sum[stat]).map((stat) => [stat, sum[stat]]));
  }

  await save(LATEST, { Source: SOURCE, MadeAt: Math.floor(now / 1000), Periods });
  await save(HISTORY, { Source: SOURCE, Days: Object.fromEntries(Object.entries(Days).sort()) });
  const count = Object.keys(Periods.Ever).length;
  console.log(count ? `Saved ${count} numbers. Ectoplasm ever: ${Periods.Ever.Ecto_All ?? 0}` : "The key works, but the real game has no numbers yet. They start when people play the published game.");
}

if (!process.env.ROBLOX_API_KEY) {
  console.log("::warning::There is no Roblox key yet, so the numbers stay as they are. Add the secret ROBLOX_SSS_API_KEY (see README.md).");
} else {
  try { await update(); await savePlayers(); } catch (problem) { console.log(`::error::${problem.message}`); process.exitCode = 1; }
}
