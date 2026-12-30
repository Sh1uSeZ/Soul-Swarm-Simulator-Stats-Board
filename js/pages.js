// The two pages of the website: "World stats" and "Soulipedia". Which one you see is in the address: #soulipedia/souls/Zombie
const at = (id) => document.getElementById(id);
const START = "soulipedia";
let wiki, wasWiki;

async function show() {
  const [page, ...rest] = decodeURIComponent(location.hash.slice(1)).split("/"), isWiki = page === START;
  for (const id of ["stats-top", "stats", "tabs"]) at(id).hidden = isWiki;
  for (const id of ["wiki-top", "wiki"]) at(id).hidden = !isWiki;
  at("pages").querySelectorAll("a").forEach((link) => link.toggleAttribute("aria-current", (link.hash.slice(1) === START) === isWiki));
  document.title = isWiki ? "Soulipedia" : "Soul Swarm world stats";
  if (isWiki !== wasWiki) scrollTo(0, 0);
  wasWiki = isWiki;
  if (!isWiki) return;
  try {
    wiki ??= await import("./soulipedia/page.js"); // only loaded when somebody wants to read it
    await wiki.show(rest[0], rest[1]);
  } catch (problem) {
    console.error(problem);
    at("wiki-page").textContent = "Soulipedia could not be loaded. Please try again in a minute.";
  }
}

export function startPages() {
  addEventListener("hashchange", show);
  return show();
}
