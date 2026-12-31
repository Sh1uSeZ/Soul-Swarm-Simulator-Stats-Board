// Starts the page: loads the numbers and lets every part draw itself.
// A NEW PART: make a file in js/parts with "export function draw(stats)", add it to PARTS and give it a place in index.html.
import { load } from "./data.js";
import { PERIODS } from "./config.js";
import { startTips } from "./tips.js";
import { startPages } from "./pages.js";
import { startDot } from "./updates.js";
import * as title from "./parts/title.js";
import * as graves from "./parts/graves.js";
import * as numbers from "./parts/numbers.js";
import * as best from "./parts/best.js";
import * as search from "./parts/search.js";
import * as averages from "./parts/averages.js";
import * as hours from "./parts/hours.js";
import * as fields from "./parts/fields.js";
import * as days from "./parts/days.js";
import * as colors from "./parts/colors.js";
import * as monsters from "./parts/monsters.js";
import * as lists from "./parts/lists.js";
import * as table from "./parts/table.js";

const PARTS = { title, graves, numbers, averages, best, search, days, hours, colors, fields, monsters, lists, table };

const tabs = document.getElementById("tabs");
let stats;

function draw() {
  tabs.innerHTML = Object.entries(PERIODS)
    .map(([id, period]) => `<button type="button" data-period="${id}" aria-pressed="${id === stats.period}">${period.button}</button>`)
    .join("");
  for (const [name, part] of Object.entries(PARTS)) {
    try { part.draw(stats); } catch (problem) { console.error(`The part "${name}" could not draw:`, problem); } // the others still work
  }
}

tabs.addEventListener("click", (event) => {
  const period = event.target.dataset.period;
  if (!period) return;
  stats.period = period;
  draw();
  tabs.querySelector(`[data-period="${period}"]`).focus();
});

startPages(); // World stats, Soulipedia or Updates
startDot().catch(console.error);

try {
  stats = await load();
  startTips();
  draw();
  matchMedia("(max-width: 600px)").addEventListener("change", draw);
} catch (problem) {
  console.error(problem);
  document.getElementById("title").textContent = "The numbers could not be loaded";
  document.getElementById("subtitle").textContent = location.protocol === "file:"
    ? "Start the preview first: write npm run preview in the VS Code terminal, then open http://localhost:4173"
    : "Please try again in a minute.";
}
