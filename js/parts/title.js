// The big sentence at the top, and when the numbers were read
import { PERIODS } from "../config.js";
import { full } from "../format.js";

export function draw(stats) {
  const { text, yet } = PERIODS[stats.period], ecto = stats.get("Ecto_All");
  document.getElementById("title").textContent = ecto ? `Players gathered ${full(ecto)} ectoplasm ${text}` : `No ectoplasm gathered ${yet}`;

  const souls = stats.family("Used_").filter(([id]) => id !== "Normal"); // everybody has the Lost Soul
  const first = souls.filter(([, amount]) => amount === souls[0][1]).map(([id]) => stats.name("Used_", id));
  document.getElementById("subtitle").textContent = souls.length
    ? `${first.length > 1 ? `${first.slice(0, 2).join(" and ")} share first place` : `${first[0]} is the most used soul`}. The taller the grave, the more minutes that soul spent in players' tombs. Everybody starts with the Lost Soul, so it is left out here.`
    : `No soul has a full minute in a tomb ${yet}. The graves grow as people play.`;

  const time = stats.madeAt.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  document.getElementById("source").textContent = `${stats.isLive ? "Updated" : "Test numbers from Studio,"} ${time}`;
}
