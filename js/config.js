// The words on the page. Easy to change.
export const PERIODS = {
  Ever: { button: "Ever", text: "so far", yet: "yet" },
  Year: { button: "Year", text: "this year", yet: "this year yet" },
  Month: { button: "Month", text: "this month", yet: "this month yet" },
  Today: { button: "Today", text: "today", yet: "today yet" },
};

// The big numbers: [number in the data, text, picture]
export const BIG_NUMBERS = [
  ["FragmentsEarned", "souls earned", "ui_Fragment"],
  ["SoulsSpent", "souls spent", "ui_WishShop"],
  ["BlocksDug", "blocks dug", "ui_Bone"],
  ["MobsBeaten", "monsters beaten", "ui_Skull"],
  ["QuestsDone", "quests finished", "ui_Tick"],
  ["LevelUps", "soul level ups", "ui_LevelUp"],
  ["MinutesPlayed", "minutes played", "ui_Haste"],
  ["Visits", "visits", "ui_OldPhoto"],
];

// Under the big numbers: [text, number, divided by, unit]
export const AVERAGES = [
  ["One visit lasts", "MinutesPlayed", "Visits", "minutes"],
  ["In one minute a player gathers", "Ecto_All", "MinutesPlayed", "ectoplasm"],
  ["In one visit a player earns", "FragmentsEarned", "Visits", "souls"],
  ["In one visit a player beats", "MobsBeaten", "Visits", "monsters"],
];

// The best players. The names are the lists in GlobalStats in the game (TOPS)
export const BEST_LISTS = {
  Ectoplasm: { button: "Ectoplasm", text: "Most ectoplasm", unit: "ectoplasm", color: "var(--gold)" },
  Souls: { button: "Souls", text: "Most souls earned", unit: "souls", color: "var(--soul)" },
  Green: { button: "Green", text: "Most green ectoplasm", unit: "ectoplasm", color: "var(--green)" },
  White: { button: "White", text: "Most white ectoplasm", unit: "ectoplasm", color: "var(--white)" },
  Blue: { button: "Blue", text: "Most blue ectoplasm", unit: "ectoplasm", color: "var(--blue)" },
  Playtime: { button: "Play time", text: "Most play time", unit: "hours", color: "var(--gold)" },
  Monsters: { button: "Monsters", text: "Most monsters beaten", unit: "monsters", color: "var(--soul)" },
  Quests: { button: "Quests", text: "Most quests finished", unit: "quests", color: "var(--gold)" },
};

// The player search. The tombs stand like in the game: every line is one row of tomb numbers, the back row first. 0 = the crypt
export const TOMB_ROWS = [[null, 3, 1, 0, 2, 4, null], [11, 9, 7, 5, 6, 8, 10, 12], [19, 17, 15, 13, 14, 16, 18, 20], [27, 25, 23, 21, 22, 24, 26, 28], [null, null, null, 29, 30, null, null, null]];
export const SLOTS = [["Tool", "Tool"], ["Bag", "Bag"], ["Head", "Head"], ["Feet", "Feet"], ["Waist", "Waist"], ["LeftWaist", "Left waist"], ["RightWaist", "Right waist"]];
export const CARD_NUMBERS = [
  ["Ecto_All", "Ectoplasm"], ["FragmentsEarned", "Souls earned"], ["Ecto_Green", "Green"], ["Ecto_White", "White"], ["Ecto_Blue", "Blue"], ["MinutesPlayed", "Play time"],
  ["MobsBeaten", "Monsters beaten"], ["QuestsDone", "Quests"], ["BlocksDug", "Blocks dug"], ["LevelUps", "Soul level ups"], ["Found", "Kinds of souls found"], ["Badges", "Badges"],
];

// Ectoplasm by field: start of the name in the data, the button and the colour of the bars
export const FIELD_TABS = { Field_: ["All", "var(--soul)"], Green_: ["Green", "var(--green)"], White_: ["White", "var(--white)"], Blue_: ["Blue", "var(--blue)"] };

// What the day by day chart can show. The robot saves these (KEEP_PER_DAY in scripts/settings.mjs)
export const DAY_CHARTS = { Ecto_All: "Ectoplasm", FragmentsEarned: "Souls", MobsBeaten: "Monsters", MinutesPlayed: "Minutes", Visits: "Visits", NewPlayers: "New players" };

export const COLORS = [
  ["Ecto_Green", "Green, Nature", "var(--green)"],
  ["Ecto_White", "White, Holy", "var(--white)"],
  ["Ecto_Blue", "Blue, Death", "var(--blue)"],
];

// Lists: [place in index.html, start of the name in the data, start of the picture (empty = none), word after the number]
export const LISTS = [
  ["souls-used", "Used_", "Soul_", "minutes"],
  ["souls-called", "Called_", "Soul_", "times"],
  ["skills", "Skill_", "Skill_", "times"],
  ["items", "Item_", "Item_", "found"],
  ["items-used", "ItemUsed_", "Item_", "used"],
  ["tools", "Tool_", "", "minutes"],
  ["bought", "Bought_", "", "bought"],
  ["quests", "QuestFor_", "", "quests"],
];

// Names in the table. A name that ends in _ is a whole family: Mob_Skeleton, Mob_Zombie ...
export const LABELS = {
  Ecto_All: "Ectoplasm collected", Ecto_Green: "Green ectoplasm", Ecto_White: "White ectoplasm", Ecto_Blue: "Blue ectoplasm", EctoLost: "Ectoplasm lost by resetting",
  FragmentsEarned: "Souls earned", SoulsSpent: "Souls spent", WishesSpent: "Refined Wishes spent", SoulsCrafted: "Lost Souls made", LevelUps: "Soul level ups",
  BlocksDug: "Blocks dug", MobsBeaten: "Monsters beaten", QuestsDone: "Quests finished", MinutesPlayed: "Minutes played", LanternsUsed: "Lanterns used",
  GearBought: "Gear bought", ItemsUsed: "Items used", TokensUsed: "Skill tokens picked up", Visits: "Visits", NewPlayers: "New players",
  Mob_: "Beaten", Used_: "Minutes used", Called_: "Called", Field_: "Field", Skill_: "Skill", Item_: "Item",
  ItemUsed_: "Item used", Tool_: "Minutes with tool", Bought_: "Bought", QuestFor_: "Quests for", Dug_: "Blocks dug in", Hour_: "Minutes at hour (UTC)",
  Green_: "Green from", White_: "White from", Blue_: "Blue from", Deaths: "Players knocked out",
};
