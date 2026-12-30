// Cuts single pictures out of the two big ones in img/. Which picture is where: img/icons.json
let icons = { cols: 1, rows: 1, at: {}, monsters: {} };
export function setIcons(list) { icons = list; }

const cut = (kind, file, index, cols, rows) => {
  const size = "var(--s, 32px)";
  return `<span class="icon ${kind}" aria-hidden="true" style="background-image:url(img/${file});background-size:calc(${size} * ${cols}) calc(${size} * ${rows});background-position:calc(${size} * ${-(index % cols)}) calc(${size} * ${-Math.floor(index / cols)})"></span>`;
};
const EMPTY = '<span class="icon" aria-hidden="true"></span>';

// "Soul_Zombie", "Skill_Chomp", "Item_Bone" or "ui_Skull"
export const icon = (id) => (Object.hasOwn(icons.at, id) ? cut("", "icons.png", icons.at[id], icons.cols, icons.rows) : EMPTY);
export const gear = (id) => (Object.hasOwn(icons.gear ?? {}, id) ? cut("gear-picture", "gear.png", icons.gear[id], 8, icons.gearRows) : EMPTY);
export const monster = (id) => (Object.hasOwn(icons.monsters, id) ? cut("monster", "monsters.png", icons.monsters[id], 6, 3) : EMPTY);
export const drop = (color) => `<svg class="drop" viewBox="0 0 8 10" shape-rendering="crispEdges" aria-hidden="true"><path fill="${color}" d="M3 0h2v2h1v2h1v1h1v3H7v1H6v1H2V9H1V8H0V5h1V4h1V2h1z"/><path fill="#fff" opacity=".6" d="M2 5h1v2H2z"/></svg>`;
