// Reads one saved value out of the game's DataStore (Roblox Open Cloud)
import { DATA_STORE, UNIVERSE_ID } from "./settings.mjs";

const API = process.env.ROBLOX_API ?? "https://apis.roblox.com"; // another address is only for tests
const KEY = process.env.ROBLOX_API_KEY;
const TRIES = 5;
const wait = (seconds) => new Promise((done) => setTimeout(done, seconds * 1000));

const HELP = {
  400: "Roblox does not understand the request. Is UNIVERSE_ID in scripts/settings.mjs right?",
  401: "The Roblox key is wrong, expired or turned off. Make a new one and put it in the GitHub secret ROBLOX_SSS_API_KEY.",
  403: "The Roblox key may not read this game. Give it the data store permission to read entries, for this experience, and leave the IP restriction off.",
};

// the saved value, or null when nothing was ever saved under this name
export async function readEntry(name) {
  const url = `${API}/cloud/v2/universes/${UNIVERSE_ID}/data-stores/${encodeURIComponent(DATA_STORE)}/entries/${encodeURIComponent(name)}`;
  for (let attempt = 1; ; attempt++) {
    let status, reason;
    try {
      const answer = await fetch(url, { headers: { "x-api-key": KEY }, signal: AbortSignal.timeout(20000) });
      if (answer.ok) return (await answer.json()).value ?? null;
      status = answer.status;
      reason = (await answer.text()).slice(0, 200);
    } catch (problem) { reason = problem.message; } // no internet, too slow
    if (status === 404) return null;
    const mayWork = status === undefined || status === 429 || status >= 500; // busy: try again
    if (!mayWork || attempt === TRIES) throw new Error(`${HELP[status] ?? "Roblox did not answer."} (${status ?? "no answer"}: ${reason})`);
    await wait(2 ** attempt);
  }
}
