// Loads the numbers and gives every part easy ways to ask for them.
import { setIcons } from "./icons.js";

async function json(file) {
  const answer = await fetch(file, { cache: "no-cache" }); // always the newest numbers
  if (!answer.ok) throw new Error(`${file}: ${answer.status}`);
  return answer.json();
}

export async function load() {
  const best = json("players/players.json").catch(() => null); // not there yet: the page works without it
  const [latest, history, names, icons] = await Promise.all(["data/latest.json", "data/history.json", "data/names.json", "img/icons.json"].map(json));
  setIcons(icons);
  const players = await best;
  return {
    period: "Ever",
    isLive: latest.Source === "Live",
    madeAt: new Date(latest.MadeAt * 1000),
    days: history.Source === latest.Source ? history.Days : {},
    names,
    players: players?.Source === latest.Source ? players : { People: [], Lists: {} },
    monsters: Object.keys(icons.monsters),

    // all numbers of a time: stats.of("Year").Mob_Skeleton
    of(period = this.period) { return latest.Periods[period] ?? {}; },
    // one number of the time that is picked: stats.get("Ecto_All")
    get(stat) { return this.of()[stat] ?? 0; },
    // the biggest first: stats.family("Mob_") = [["Skeleton", 12], ["Zombie", 5]]
    family(start) {
      return Object.entries(this.of()).filter(([stat, amount]) => stat.startsWith(start) && amount > 0)
        .map(([stat, amount]) => [stat.slice(start.length), amount]).sort((a, b) => b[1] - a[1]);
    },
    // the name players see: stats.name("Mob_", "Skeleton") = "Rattle Bones"
    name(start, id) { return names[start]?.[id] ?? id.replaceAll("_", " "); },
  };
}
