// What one visit and one minute look like on average
import { AVERAGES } from "../config.js";
import { full } from "../format.js";

const few = (amount) => (amount < 10 ? amount.toLocaleString("en-US", { maximumFractionDigits: 1 }) : full(amount));

export function draw(stats) {
  document.getElementById("averages").innerHTML = `<dl class="averages">${AVERAGES.map(([text, top, bottom, unit]) => {
    const share = stats.get(bottom) ? few(stats.get(top) / stats.get(bottom)) : "-";
    return `<div><dt>${text}</dt><dd>${share}${share === "-" ? "" : ` <small>${unit}</small>`}</dd></div>`;
  }).join("")}</dl>`;
}
