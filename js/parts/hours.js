// At which hour of the day people play, in the visitor's own time
import { full, safe } from "../format.js";

const two = (hour) => String(hour).padStart(2, "0");

export function draw(stats) {
  const place = document.getElementById("hours"), shift = Math.round(-new Date().getTimezoneOffset() / 60), hours = Array(24).fill(0);
  for (const [hour, minutes] of stats.family("Hour_")) hours[(Number(hour) + shift + 48) % 24] += minutes; // the game counts in UTC
  const most = Math.max(...hours);
  const best = hours.indexOf(most);
  document.getElementById("hours-text").textContent = most ? `Most people play from ${two(best)}:00 to ${two((best + 1) % 24)}:00, in your own time` : "In your own time";
  if (!most) { place.innerHTML = '<p class="none">Nothing counted yet. This fills up as people play.</p>'; return; }
  place.innerHTML = `<div class="days hours">${hours.map((minutes, hour) =>
    `<div class="day ${hour === best ? "best" : ""}" data-tip="${safe(`${two(hour)}:00 to ${two((hour + 1) % 24)}:00`)}: ${full(minutes)} minutes"><i style="height:${(minutes / most) * 92}%"></i></div>`).join("")}</div>
    <div class="days-foot"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>`;
}
