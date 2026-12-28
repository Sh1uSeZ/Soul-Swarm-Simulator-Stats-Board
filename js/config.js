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

// What the day by day chart can show. The robot saves these (KEEP_PER_DAY in scripts/settings.mjs)
export const DAY_CHARTS = { Ecto_All: "Ectoplasm", FragmentsEarned: "Souls", MobsBeaten: "Monsters", Visits: "Visits" };

export const COLORS = [
  ["Ecto_Green", "Green, Nature", "var(--green)"],
  ["Ecto_White", "White, Holy", "var(--white)"],
  ["Ecto_Blue", "Blue, Death", "var(--blue)"],
];

// Lists: [place in index.html, start of the name in the data, start of the picture (empty = none), word after the number]
export const LISTS = [
  ["fields", "Field_", "", "ectoplasm"],
  ["souls-used", "Used_", "Soul_", "minutes"],
  ["souls-called", "Called_", "Soul_", "times"],
  ["skills", "Skill_", "Skill_", "times"],
  ["items", "Item_", "Item_", "found"],
];

// Names in the table. A name that ends in _ is a whole family: Mob_Skeleton, Mob_Zombie ...
export const LABELS = {
  Ecto_All: "Ectoplasm collected", Ecto_Green: "Green ectoplasm", Ecto_White: "White ectoplasm", Ecto_Blue: "Blue ectoplasm", EctoLost: "Ectoplasm lost by resetting",
  FragmentsEarned: "Souls earned", SoulsSpent: "Souls spent", WishesSpent: "Refined Wishes spent", SoulsCrafted: "Lost Souls made", LevelUps: "Soul level ups",
  BlocksDug: "Blocks dug", MobsBeaten: "Monsters beaten", QuestsDone: "Quests finished", MinutesPlayed: "Minutes played", LanternsUsed: "Lanterns used",
  GearBought: "Gear bought", ItemsUsed: "Items used", TokensUsed: "Skill tokens picked up", Visits: "Visits", NewPlayers: "New players",
  Mob_: "Beaten", Used_: "Minutes used", Called_: "Called", Field_: "Field", Skill_: "Skill", Item_: "Item",
};
