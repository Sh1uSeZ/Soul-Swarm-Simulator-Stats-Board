// The big numbers (which ones: BIG_NUMBERS in config.js)
import { BIG_NUMBERS } from "../config.js";
import { full, short } from "../format.js";
import { icon } from "../icons.js";

export function draw(stats) {
  document.getElementById("numbers").innerHTML = `<div class="numbers">${BIG_NUMBERS.map(([stat, text, picture]) =>
    `<div data-tip="${full(stats.get(stat))} ${text}">${icon(picture)}<span class="num">${short(stats.get(stat))}</span><span>${text}</span></div>`).join("")}</div>`;
}
