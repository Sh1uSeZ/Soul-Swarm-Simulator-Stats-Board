// The round picture of a player, or the first letter of the name when there is none
import { safe } from "./format.js";

export const face = ({ Name, Picture }) => (/^\d+\.png$/.test(Picture ?? "")
  ? `<img class="face" src="players/${Picture}" alt="" loading="lazy" width="150" height="150">`
  : `<span class="face" aria-hidden="true">${safe([...Name][0] ?? "?")}</span>`);
