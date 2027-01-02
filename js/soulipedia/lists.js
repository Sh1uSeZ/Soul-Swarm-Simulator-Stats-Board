// The page of every category: all souls, all monsters ... One function for each.
import { badgeNeed, book, chance, full, href, join, link, long, part, pathTag, photo, pic, prize, safe, souls, table, wishes } from "./words.js";
import { icon } from "../icons.js";

const RARITIES = ["Common", "Uncommon", "Rare", "Epic", "Legendary"], PATHS = ["Nature", "Death", "Holy"];
const all = (kind, fits = () => true) => Object.entries(book[kind]).filter(([, thing]) => fits(thing));
const tile = (kind, [id, thing], small = "") => `<a class="tile" href="${href(kind, id)}"${thing.Path ? ` data-of="${thing.Path}"` : ""}>${pic(kind, id)}<b>${safe(thing.Name.replace(/(?<!^Lost) Soul$/, ""))}</b>${small ? `<small>${small}</small>` : ""}</a>`;
const tiles = (kind, list, small = () => "") => (list.length ? `<div class="tiles ${kind}">${list.map((entry) => tile(kind, entry, small(entry[1], entry[0]))).join("")}</div>` : "");

// buttons that show only one path
const pathButtons = () => `<div class="chips" role="group" aria-label="Path"><button type="button" data-path="" aria-pressed="true">All paths</button>${PATHS.map((path) => `<button type="button" data-path="${path}" aria-pressed="false">${path}</button>`).join("")}</div>`;

export const CATEGORIES = {
  souls: { name: "Souls", text: "Your helpers. Each one lives in a tomb, digs for you and has its own skill.", draw: () => pathButtons() + RARITIES.map((rarity) => part(rarity, tiles("souls", all("souls", (soul) => soul.Rarity === rarity), (soul) => pathTag(soul.Path)))).join("") },
  skills: { name: "Skills", text: "Souls drop skill tokens while they dig. Pick one up to use the skill. Skills get 5% stronger with every level of the soul.", draw: () => table(["Skill", "What it does", "Souls with it"], all("skills").sort((a, b) => a[1].Name.localeCompare(b[1].Name)).map(([id, skill]) => [link("skills", id), safe(skill.Text), join(skill.Souls.map((soul) => link("souls", soul)))])) },
  monsters: { name: "Monsters", text: "They guard the fields behind the gates. Every one drops souls, items and sometimes a soul lantern.", draw: () => PATHS.map((path) => part(`${path} path`, tiles("monsters", all("monsters", (monster) => monster.Path === path).sort((a, b) => a[1].Tier - b[1].Tier), (monster) => `${full(monster.Health)} health<br>${safe(monster.Homes[0][0])}`))).join("") + part("Bosses", tiles("monsters", all("monsters", (monster) => monster.Boss), (monster) => `${full(monster.Health)} health`)) },
  fields: { name: "Fields", text: "Where you dig for ectoplasm. A field behind a gate opens when enough souls live in your tombs.", draw: () => PATHS.map((path) => part(`${path} path`, `<div class="photos">${all("fields", (field) => field.Path === path).sort((a, b) => a[1].Tier - b[1].Tier).map(([id, field]) => `<a href="${href("fields", id)}">${photo(field.Picture, "")}<b>${safe(field.Name)}</b><small>${field.Need ? `Opens with ${field.Need} souls` : "Open from the start"}</small></a>`).join("")}</div>`)).join("") },
  events: { name: "World events", text: "Something big happens every 30 minutes, at the same moment on every server.", draw: worldEvents },
  monoliths: { name: "Monoliths", text: "Big stones for your fields. Blocks in the circle of a Monolith grow back faster, and every kind has its own power.", draw: monoliths },
  items: { name: "Items", text: "What you find, and what it is good for.", draw: () => [["Material", "For crafting"], ["Memory", "Memories"], ["Use", "Things you can use"]].map(([kind, title]) => part(title, tiles("items", all("items", (item) => item.Kind === kind)), kind === "Memory" ? "Give them to a soul. It gets XP and goes up in level." : "")).join("") },
  npcs: { name: "People and quests", text: "Everybody who has a job for you.", draw: () => `<div class="photos people">${all("npcs").map(([id, person]) => `<a href="${href("npcs", id)}">${photo(person.Picture, "")}<b>${safe(person.Name)}</b><small>${safe(person.Title)}</small><small>${[person.Quests.length && `${person.Quests.length} quests`, person.Repeat && "quests that repeat"].filter(Boolean).join(" and ") || "No quests yet"}</small></a>`).join("")}</div>` },
  gear: { name: "Tools, bags and clothes", text: "What the shops sell. Better gear digs more, carries more or helps your souls.", draw: () => [["Tool", "Tools"], ["Bag", "Bags"], ["Wear", "Clothes"]].map(([kind, title]) => part(title, tiles("gear", all("gear", (gear) => gear.Kind === kind).sort((a, b) => a[1].Price - b[1].Price), (gear) => (gear.Price ? `${full(gear.Price)} souls` : "You start with it")))).join("") },
  crafting: { name: "Crafting", text: "The cauldron is at your home. Use a soul lantern on any tomb with a soul in it. The new soul moves in, and the tomb keeps its level.", draw: crafting },
  wishes: { name: "Wish Shop", text: "It takes only Refined Wishes. Monsters drop them, badges give them, and secret places hide some.", draw: wishShop },
  shop: { name: "Gem Shop", text: "It takes Robux. You don't need anything from here to finish the game.", draw: gemShop },
  badges: { name: "Badges", text: "They count by themselves. Every new step gives Refined Wishes and a bonus that stays. The bonus under a step is what you have in all.", draw: badges },
  travel: { name: "Getting around", text: "Slingshots, cannons, jump boards and teleporters. A golden one is open for you, a white one tells you how many souls it needs.", draw: () => table(["What", "Brings you to", "Souls you need"], book.travel.map((way) => [way.Kind, book.fields[way.To] ? link("fields", way.To) : safe(way.To), way.Need || "None"])) },
  secrets: { name: "Secret places", text: `There are 10 secret places. Nobody here will tell you where they are, but here are some hints.`, draw: () => `<ol class="hints">${book.hints.map((hint) => `<li>${safe(hint)}</li>`).join("")}</ol>${part("The big prize", `<p>${safe(book.SecretPrize)}</p>`)}` },
};

function crafting() {
  const lanterns = RARITIES.map((rarity) => part(`${rarity} lanterns`, recipes(all("souls", (soul) => soul.Rarity === rarity && soul.Recipe && soul.Name !== "Lost Soul").map(([id, soul]) => [link("souls", id), soul.Recipe])))).join("");
  const { Prices, Last } = book.LostSoul;
  return part("Lost Soul", `<details class="prices"><summary>All ${Prices.length} prices</summary>${table(["Lost Soul", "Price"], [...Prices.map((price, index) => [`Number ${index + 1}`, souls(price)]), [`Number ${Prices.length + 1} and later`, souls(Last)]])}</details>`, `The first costs ${full(Prices[0])} souls. Every one you make costs more than the one before, and the price never goes down.`)
    + lanterns
    + part("Things to use", recipes(all("items", (item) => item.From.Recipe).map(([id, item]) => [link("items", id, item.From.Recipe.Amount > 1 ? `${item.From.Recipe.Amount} ` : ""), item.From.Recipe])))
    + part("Bella crafts too", `<p>${link("npcs", "Bella")} makes ${book.npcs.Bella.Crafts.Recipes.length} more things in the Storm Temple, like ${link("items", "StormCandy")} and the <a href="#soulipedia/monoliths">Monoliths</a>. It takes from ${long(Math.min(...book.npcs.Bella.Crafts.Recipes.map((recipe) => recipe.Minutes)))} to ${long(Math.max(...book.npcs.Bella.Crafts.Recipes.map((recipe) => recipe.Minutes)))}. <a href="#soulipedia/npcs/Bella">All her recipes</a></p>`)
    + part("Taking a soul apart", table(["Soul", "You get"], all("souls", (soul) => soul.Breaks).map(([id, soul]) => [link("souls", id), join(soul.Breaks.map((other) => link("souls", other)))])), "Some souls can be split into two others.");
}
const recipes = (list) => (list.length ? table(["You get", "You need", "Price"], list.map(([what, recipe]) => [what, join([...recipe.Items.map(([id, amount]) => link("items", id, `${amount} `)), ...(recipe.Souls ?? []).map((id) => link("souls", id))]), souls(recipe.Price)])) : "");

function worldEvents() {
  const { Every, Day, Night, RareOne, List } = book.events;
  return part("The clock", `<ul class="does"><li>At every full hour (:00) it is day, and a day event starts.</li><li>At every half hour (:30) it is night, and a night event starts.</li><li>A day is ${Day} minutes long and a night ${Night} minutes, 3 times in an hour.</li><li>About 1 in ${RareOne} nights with an event has Shooting Stars.</li></ul>`)
    + List.map((event) => part(safe(event.Name), `<div class="event">${event.Picture.includes(".") ? photo(event.Picture, event.Name) : `<div class="night">${icon("Item_Spark")}</div>`}<div><p><b>${event.When}</b>, starts at ${event.At}, ${Number((event.Seconds / 60).toFixed(1))} minutes long${event.Field ? `, in ${link("fields", event.Field)}` : ""}</p><p>${safe(event.Text)}</p>${join(event.Prizes.map(([id, amount]) => prize(id, amount)))}<p class="small">${event.EachStar ? "For every star. " : ""}Everybody who helps gets this. Not finished in time? Then you still get a part of it.</p></div></div>`)).join("");
}

function monoliths() {
  return `<img class="wide-photo" src="img/wiki/storm-temple.webp" alt="The Storm Temple">`
    + tiles("monoliths", all("monoliths"), (stone) => `${full(stone.Price)} souls`)
    + part("How they work", `<ul class="does"><li>The shop is in the Storm Temple, behind the gate for 15 souls at ${link("fields", "Pumpkin Patch")}. It opens with ${book.HallNeed} badges.</li><li>A Monolith is yours forever. Put it on a field with the item "Monolith". It never runs out.</li><li>Everybody on the field gets the faster blocks, not only you.</li><li>Sometimes a block comes back one step better.</li><li>${link("npcs", "Bella")} makes them for half the souls, with materials and time.</li></ul>`)
    + part("All Monoliths", table(["Monolith", "Price", "Badges you need", "Circle", "Blocks grow", "You can place", "Power"], all("monoliths").map(([id, stone]) => [link("monoliths", id), souls(stone.Price), badgeNeed(stone.Badges), `${stone.Radius * 2} studs`, `1 dig every ${stone.Every} s`, stone.Most, safe(stone.Says)])));
}

function wishShop() {
  return part("What it sells", table(["Offer", "Inside", "Price"], book.wishes.map((offer) => [`<b>${safe(offer.Name)}</b>`, offer.Give ? join(offer.Give.map(([id, amount]) => prize(id, amount))) : `One of these lanterns:${join(offer.Souls.map((id) => link("souls", id)))}`, wishes(offer.Price)])))
    + part("Who drops Refined Wishes", table(["Monster", "Always", "Chance for one more"], book.wishFrom.map(([id, more, , sure]) => [link("monsters", id), sure ?? "", more ? chance(more) : ""])))
    + part("From badges", table(["Step", "Refined Wishes"], book.BadgeTiers.map((tier, index) => [tier, book.BadgeWishes[index]])));
}

function gemShop() {
  const thing = ([id, amount]) => (id === "Lantern" ? `<span class="thing">${icon("ui_Lantern")}<span>${amount} Mystery Lantern${amount > 1 ? "s" : ""}</span></span>` : id === "Soul_Normal" ? link("souls", "Normal") : prize(id, amount));
  const offer = (one) => `<div><h4>${safe(one.Name)}<span>${full(one.Robux)} Robux</span></h4><p>${safe(one.Text)}</p>${one.Give ? join(one.Give.map(thing)) : ""}${one.Ends ? `<small>Until ${new Date(`${one.Ends}T12:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</small>` : ""}</div>`;
  const offers = (list) => `<div class="offers">${list.map(offer).join("")}</div>`;
  return part("Passes", offers(book.shop.Passes), "You buy a pass once and keep it forever.") + part("Packs", offers(book.shop.Packs), "A Mystery Lantern is a random soul lantern.");
}

function badges() {
  const row = (badge) => [badge.Field ? link("fields", badge.Name) : `<b>${safe(badge.Name)}</b>`, `${safe(badge.Text)}`, ...badge.Goals.map((goal, index) => `${badge.Minutes ? played(goal) : short(goal)}<small>+${chance(badge.Gives[index])}</small>`), safe(badge.What)];
  const heads = ["Badge", "Counts", ...book.BadgeTiers, "Bonus for"];
  return part("Big badges", table(heads, book.badges.filter((badge) => !badge.Field).map(row))) + part("Field badges", table(heads, book.badges.filter((badge) => badge.Field).map(row)));
}
const played = (minutes) => (minutes < 60 ? `${minutes} min` : minutes < 1440 ? `${minutes / 60} hours` : `${minutes / 1440} day${minutes === 1440 ? "" : "s"}`);
function short(amount) {
  for (const [size, letter] of [[1e15, "Qa"], [1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]]) if (amount >= size) return `${Number((amount / size).toFixed(1))}${letter}`;
  return full(amount);
}

export function start() {
  const steps = ["Swing your tool in a field. You collect <b>ectoplasm</b>, and sometimes an item.", "Go home and turn your ectoplasm into <b>souls</b>. That is the money.", "Make a <b>Lost Soul</b> in your cauldron and put it into a tomb. It digs for you.", "Use a <b>soul lantern</b> on a tomb. A new soul with its own skill moves in, and the level of the tomb stays.", "More souls in your tombs open more <b>gates</b>, with better fields and stronger monsters."];
  const gates = [...new Set(Object.values(book.fields).map((field) => field.Need))].sort((a, b) => a - b);
  const doors = { souls: pic("souls", "Zombie"), skills: icon("Skill_Howl"), monsters: pic("monsters", "Skeleton"), fields: photo("rose-tombs.webp", ""), events: icon("ui_Clock"), monoliths: pic("monoliths", "MossyMonolith"), items: icon("Item_Feather"), npcs: photo("npc_granny.webp", ""), gear: pic("gear", "KingsShovel"), crafting: icon("ui_Lantern"), wishes: icon("ui_RefinedWish"), shop: icon("Item_SoulBottle"), badges: icon("ui_Medal1"), travel: icon("ui_Haste"), secrets: icon("Item_LullabyBell") };
  return `<div class="tiles doors">${Object.entries(CATEGORIES).map(([id, { name }]) => `<a class="tile" href="${href(id)}">${doors[id] ?? ""}<b>${name}</b></a>`).join("")}</div>
    ${part("How the game works", `<ol class="steps">${steps.map((step) => `<li>${step}</li>`).join("")}</ol>`)}
    ${part("What opens when", table(["Souls in your tombs", "Fields"], gates.map((souls) => [souls || "From the start", join(Object.entries(book.fields).filter(([, field]) => field.Need === souls).map(([id]) => link("fields", id)))])))}
    ${part("Levels of your souls", `<p>A soul goes up to level ${book.MaxLevel}. Every level gives it ${chance(book.PerLevel.Carry)} more to carry home, ${chance(book.PerLevel.Collect)} more ectoplasm, ${chance(book.PerLevel.Energy)} more energy and ${chance(book.PerLevel.Attack)} more attack.</p>`)}`;
}
