// The page of one single thing: one soul, one monster ... One function for each kind.
import { badgeNeed, book, box, chance, full, join, link, long, need, oneIn, part, pathTag, photo, pic, prize, safe, souls, table, time, wishes, COLORS } from "./words.js";
import { drop } from "../icons.js";

const lead = (text) => (text ? `<p class="lead">${safe(text)}</p>` : "");
const recipe = (from, note = "") => from && part("Recipe", join([...from.Items.map(([id, amount]) => link("items", id, `${amount} `)), ...(from.Souls ?? []).map((id) => link("souls", id)), from.Price ? souls(from.Price) : ""]), note);
const byBella = (made, title, note) => made && part(title, join([...made.Items.map(([id, amount]) => link("items", id, `${amount} `)), souls(made.Price)]), note);
const questLine = ([who, name]) => [link("npcs", who), safe(name)];

export const ENTRIES = {
  souls(soul, id) {
    const isLost = id === "Normal", ways = [];
    for (const [monster, odds] of soul.Drops ?? []) ways.push([link("monsters", monster), chance(odds), oneIn(odds)]);
    return box(pic("souls", id), [["Rarity", soul.Rarity], ["Path", pathTag(soul.Path)], ["Moves", soul.Flies ? "Flies" : "Walks"], ["Digs", `every ${soul.Dig} s`], ["Ectoplasm", `${soul.Collect} per dig`], ["Energy", soul.Energy], ["Nap", `${soul.Nap} s`], ["Carries home", soul.Convert], ["Attack", soul.Attack], ["Likes", safe(soul.Likes)]])
      + lead(soul.Text) + "<p>The numbers are for level 1.</p>"
      + part(soul.Skills.length > 1 ? "Skills" : "Skill", soul.Skills.map((skill) => `<div class="skill">${link("skills", skill)}<p>${safe(book.skills[skill]?.Text ?? "")}</p></div>`).join(""))
      + (isLost ? part("How to get it", `<p>Make it in your cauldron. The first costs ${full(book.LostSoul.Prices[0])} souls, the next ones more. <a href="#soulipedia/crafting">All prices</a></p>`) : recipe(soul.Recipe, "Make the lantern in your cauldron, then use it on any tomb with a soul. The tomb keeps its level."))
      + part("Monsters that drop its lantern", ways.length ? table(["Monster", "Chance", ""], ways) : "")
      + part("Quests that give its lantern", soul.Quests ? table(["From", "Quest"], soul.Quests.map(questLine)) : "")
      + part("Other ways", [soul.Repeat && `<p>Every 5th repeat quest of these people can give it:</p>${join(soul.Repeat.map((who) => link("npcs", who)))}`, soul.Wishes && `<p>It can be inside the ${safe(soul.Wishes[0][0])} in the <a href="#soulipedia/wishes">Wish Shop</a> for ${soul.Wishes[0][1]} Refined Wishes.</p>`].filter(Boolean).join(""))
      + part("Needed for", soul.Into ? join(soul.Into.map((other) => link("souls", other))) : "")
      + part("Can be split into", soul.Breaks ? join(soul.Breaks.map((other) => link("souls", other))) : "");
  },

  skills: (skill, id) => box(pic("skills", id), [["Kind", skill.Passive ? "Works by itself" : "Token"], ["Wait", skill.Wait && !skill.Passive ? `${skill.Wait} s` : undefined]]) + lead(skill.Text) + part("Souls with this skill", join(skill.Souls.map((soul) => link("souls", soul)))),

  monsters(monster, id) {
    const sure = monster.Sure, find = monster.Artifact;
    const fieldItems = [...new Set(monster.Homes.flatMap(([field]) => book.fields[field].Items))];
    return box(pic("monsters", id), [["Path", pathTag(monster.Path)], ["Health", full(monster.Health)], ["Damage", monster.Damage], ["Comes back after", time(monster.Back)], ["XP for your souls", full(monster.XP)]], "big")
      + (monster.Boss ? part("Where", `<p>${safe(monster.Hint)}</p>`) : part("Where", join(monster.Homes.map(([field, amount]) => link("fields", field, `${amount} in `)))))
      + part("You always get", `${join(["Souls", "Ectoplasm", "RW"].filter((what) => sure[what]).map((what) => prize(what, sure[what])))}${monster.Coins ? `<p>And ${monster.Coins} loot coins. Each one is an item of its field or ${full(sure.FieldOrSouls / monster.Coins)} souls, half and half.</p>` : ""}`)
      + (monster.Coins ? part("Items from the loot coins", join(fieldItems.map((item) => link("items", item)))) : "")
      + part("It can also drop", table(["Drop", "Chance", ""], monster.Chance.map(([what, odds]) => [prize(what, 1), chance(odds), oneIn(odds)])), "Each one has its own chance, so you can get more than one.")
      + (find ? part(`Artifact: ${safe(find.Name)}`, table(["Bonus", "From", "To"], find.Rolls.map(([what, from, to]) => [safe(what), `+${chance(from)}`, `+${chance(to)}`])), `${safe(find.Text)} The chance is ${chance(find.Chance)}, and you surely have it after ${find.Pity} wins. The bonus is different every time.`) : "");
  },

  fields(field, id) {
    return box(photo(field.Picture, field.Name), [["Path", pathTag(field.Path)], ["Souls you need", need(field.Need)], ...Object.entries(field.Colors).map(([color, share]) => [`${drop(COLORS[color])} ${color}`, chance(share)])], "wide")
      + part("Hidden in the ground", join(field.Items.map((item) => link("items", item))), `Up to ${book.MaxItems} blocks have an item on top. Dig one ${book.ItemAfter} times to get 1 to 3 of it. Your souls help.`)
      + part("Monsters", field.Monsters.length ? join(field.Monsters.map(([monster, amount]) => link("monsters", monster, `${amount} `))) : "<p>None. It is quiet here.</p>")
      + part("Small finds", table(["Item", `Every ${book.RollEvery} digs`, ""], field.Finds.map(([item, odds]) => [link("items", item), chance(odds), oneIn(odds)])), "Any other block can hold one of these.")
      + part("Ways to get here", ways(id));
  },

  items(item, id) {
    const { Hidden, Finds, Monsters, Recipe, Bella, Wishes, Quests, Repeat, Secret } = item.From, uses = item.Used;
    return box(pic("items", id), [["Kind", { Material: "For crafting", Memory: "Memory", Use: "You can use it" }[item.Kind]], ["XP for a soul", item.XP && full(item.XP)], ["Works for", item.Seconds && time(item.Seconds)]])
      + lead(item.Text)
      + part("Hidden in these fields", Hidden ? join(Hidden.map((field) => link("fields", field))) : "")
      + (Recipe ? recipe(Recipe, `This makes ${Recipe.Amount}.`) : "")
      + (Bella ? byBella(Bella, "Bella makes it", `${link("npcs", "Bella")} needs ${long(Bella.Minutes)} for ${Bella.Amount > 1 ? Bella.Amount : "one"}. She can do it as ${safe(Bella.Stage)}.`) : "")
      + part("Dropped by monsters", Monsters ? table(["Monster", "Chance", ""], Monsters.map(([monster, odds, coins, sure]) => [link("monsters", monster), sure ? "Always" : odds ? chance(odds) : "", coins ? `${odds ? "and " : ""}in loot coins at ${coins.map(safe).join(", ")}` : odds ? oneIn(odds) : ""])) : "")
      + part("Found while digging", Finds ? table(["Field", `Every ${book.RollEvery} digs`, ""], Finds.map(([field, odds]) => [link("fields", field), chance(odds), oneIn(odds)])) : "")
      + part("Quests that give it", Quests ? table(["From", "Quest", "Amount"], Quests.map((quest) => [...questLine(quest), full(quest[2])])) : "")
      + part("Repeat quests that can give it", Repeat ? join(Repeat.map((who) => link("npcs", who))) : "")
      + part("In the Wish Shop", Wishes ? table(["Offer", "Amount", "Price"], Wishes.map(([name, price, amount]) => [safe(name), amount, wishes(price)])) : "")
      + (Secret ? part("Where", '<p>In a <a href="#soulipedia/secrets">secret place</a>.</p>') : "")
      + part("Lanterns made with it", uses.Souls ? join(uses.Souls.map((soul) => link("souls", soul))) : "")
      + part("Items made with it", uses.Items ? join(uses.Items.map((other) => link("items", other))) : "")
      + part("Monoliths made with it", uses.Monoliths ? join(uses.Monoliths.map((other) => link("monoliths", other))) : "")
      + part("Clothes that need it", uses.Gear ? join(uses.Gear.map((gear) => link("gear", gear))) : "");
  },

  monoliths(stone, id) {
    return box(pic("monoliths", id), [["Price", souls(stone.Price)], ["Circle", `${stone.Radius * 2} studs wide`], ["Blocks grow", `1 dig every ${stone.Every} s`], ["Better block", chance(stone.Luck)], ["You can place", stone.Most]], "big")
      + lead(stone.Text)
      + part("Its power", `<p>${safe(stone.Says)}.</p>`)
      + part("What you need", `<p>${badgeNeed(stone.Badges)}. <a href="#soulipedia/badges">All badges</a></p>`)
      + part("In the shop", join([souls(stone.Price)]), "The Monolith shop is in the Storm Temple.")
      + byBella(stone.Made, "Bella makes it too", `For half the souls, but she needs materials and ${long(stone.Made.Minutes)}. You still need the badges. She can do it as ${safe(book.npcs.Bella.Crafts.Stages[stone.Made.Stage - 1].Name)}.`);
  },

  npcs(person) {
    const again = person.Repeat, gates = [...new Set(person.Quests.map((quest) => quest.Need).filter(Boolean))];
    return box(photo(person.Picture, person.Name), [["Quests", person.Quests.length || undefined], ["Repeat quests", again ? "Yes" : undefined], ["Souls you need", gates.length > 0 && person.Quests[0].Need ? gates[0] : undefined]], "big")
      + `<p class="lead">${safe(person.Title)}</p>`
      + (person.OpensWith ? `<p>Talks to you after you finish "${safe(person.OpensWith[1])}" for ${link("npcs", person.OpensWith[0])}</p>` : "")
      + (person.Quests.length || again ? "" : "<p>No quests yet.</p>")
      + part("Quests", person.Quests.length ? `<ol class="quests">${person.Quests.map((quest) => `<li><h4>${safe(quest.Name)}${quest.Need ? `<small>needs ${quest.Need} souls</small>` : ""}</h4><ul>${quest.Tasks.map((task) => `<li>${safe(task.Text)}${task.Goal > 1 ? `: <b>${full(task.Goal)}</b>` : ""}</li>`).join("")}</ul>${join(quest.Reward.map(([what, amount]) => prize(what, amount)))}${quest.Opens ? `<p>Then ${link("npcs", quest.Opens)} talks to you.</p>` : ""}</li>`).join("")}</ol>` : "")
      + (person.Crafts ? crafts(person.Crafts) : "")
      + (again ? part("Repeat quests", `<p>${again.Kill ? "Beat monsters" : "Gather ectoplasm or beat monsters"}. The jobs get bigger with every quest you finish${again.PerDay ? `, up to ${again.PerDay} in one day` : ""}. You always get souls.</p>${again.Stack ? `<p><b>${safe(again.Stack.Name)}</b>: every quest gives your souls ${chance(again.Stack.Each)} more energy, up to ${chance(again.Stack.Each * again.Stack.Most)}.</p>` : ""}${again.Gift.length ? `<p>And one of these:</p>${join(again.Gift.map((item) => link("items", item)))}` : ""}${again.Lanterns.length ? `<p>Every 5th quest also gives one of these lanterns:</p>${join(again.Lanterns.map((soul) => link("souls", soul)))}` : ""}`) : "");
  },

  gear(gear, id) {
    return box(pic("gear", id), [["Kind", gear.Slot ? `Clothes (${gear.Slot})` : gear.Kind], ["Path", pathTag(gear.Path)], ["Blocks in one swing", gear.Blocks], ["Ectoplasm", gear.Ecto && `x${gear.Ecto} per block`], ["One swing takes", gear.Swing && `${gear.Swing} s`], ["Hits monsters for", gear.Hits], ["Space", gear.Space && full(gear.Space)], ["Souls when you convert", gear.Convert && `+${chance(gear.Convert)}`], ["Sold at", gear.Shop]], "big")
      + lead(gear.Text)
      + (gear.Says ? part("What it does", `<ul class="does">${gear.Says.split(/, (?=[+\dA-Z]|collects)/).map((line) => `<li>${safe(line[0].toUpperCase() + line.slice(1))}</li>`).join("")}${gear.Bonus ? `<li>+${chance(gear.Bonus[0])} ${gear.Bonus[1].toLowerCase()} ectoplasm</li>` : ""}</ul>`) : "")
      + part("Price", gear.Price ? join([souls(gear.Price), ...gear.Items.map(([item, amount]) => link("items", item, `${amount} `))]) : "<p>Every player starts with it.</p>");
  },
};

// Bella: what she becomes, and everything she makes
function crafts({ Stages, Recipes, Skip }) {
  const less = (times) => (times < 1 ? `${Math.round((1 - times) * 100)}% less` : "");
  return part("How she grows", table(["She is", "After the quest", "Things at once", "Time", "Materials and souls", ""], Stages.map((stage) => [`<b>${safe(stage.Name)}</b>`, safe(stage.After), stage.Slots, less(stage.Time), less(stage.Cost), stage.Anywhere ? "Craft from anywhere" : ""])), "First she is only a cracked heart. Her quests make her whole again.")
    + part("What she makes", table(["You get", "You need", "Souls", "Time", "She is"], Recipes.map((recipe) => [link(recipe.Kind, recipe.Id, recipe.Amount > 1 ? `${recipe.Amount} ` : ""), join(recipe.Items.map(([id, amount]) => link("items", id, `${amount} `))), souls(recipe.Price), `<span class="one-line">${long(recipe.Minutes)}</span>`, safe(Stages[recipe.Stage - 1].Name)])), `The time also runs while you are offline. You can finish right now for Refined Wishes: 1 hour costs ${Math.ceil(Skip.Price * 60 ** Skip.Power)}, 1 day costs ${Math.ceil(Skip.Price * 1440 ** Skip.Power)}.`);
}

function ways(field) {
  const list = book.travel.filter((way) => way.To.includes(field));
  return list.length ? table(["What", "Souls you need"], list.map((way) => [way.Kind, way.Need || "None"])) : "";
}
