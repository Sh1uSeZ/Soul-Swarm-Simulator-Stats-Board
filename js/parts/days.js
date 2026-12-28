// One bar for each of the last 30 days (UTC). It always shows days, whichever time is picked at the top
import { DAY_CHARTS } from "../config.js";
import { full, short } from "../format.js";

const SHOW = 30, DAY = 86400000;
let shown = Object.keys(DAY_CHARTS)[0];
const nice = (day) => new Date(`${day}T00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export function draw(stats) {
  const tabs = document.getElementById("days-tabs"), place = document.getElementById("days");
  tabs.innerHTML = Object.entries(DAY_CHARTS).map(([stat, text]) => `<button type="button" data-stat="${stat}" aria-pressed="${stat === shown}">${text}</button>`).join("");
  tabs.onclick = (event) => {
    if (!event.target.dataset.stat) return;
    shown = event.target.dataset.stat;
    draw(stats);
    tabs.querySelector(`[data-stat="${shown}"]`).focus();
  };

  const first = Object.keys(stats.days).filter((day) => Object.keys(stats.days[day]).length).sort()[0]; // the first day somebody played
  if (!first) { place.innerHTML = '<p class="none">No day has been counted yet. Every day gets its own bar here.</p>'; return; }
  const today = Date.parse(stats.madeAt.toISOString().slice(0, 10)), start = Math.max(Date.parse(first), today - (SHOW - 1) * DAY), days = [];
  for (let time = start; time <= today; time += DAY) {
    const day = new Date(time).toISOString().slice(0, 10);
    days.push([day, stats.days[day]?.[shown] ?? 0]);
  }
  const most = Math.max(...days.map(([, amount]) => amount)), best = days.findIndex(([, amount]) => amount === most);
  place.innerHTML = `<div class="days">${days.map(([day, amount], index) =>
    `<div class="day ${index === best && most ? "best" : ""}" data-tip="${nice(day)}: ${full(amount)}">${index === best && most ? `<b>${short(amount)}</b>` : ""}<i style="height:${most ? (amount / most) * 85 : 0}%"></i></div>`).join("")}</div>
    <div class="days-foot"><span>${nice(days[0][0])}</span>${days.length > 1 ? `<span>${nice(days.at(-1)[0])}</span>` : ""}</div>`;
}
