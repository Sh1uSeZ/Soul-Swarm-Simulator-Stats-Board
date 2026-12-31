// The pages of the website. Which one you see is in the address: #soulipedia/souls/Zombie or #updates
// A NEW PAGE: a line in PAGES, a link in index.html (id "pages") and its parts in index.html
const PAGES = {
  world: { parts: ["stats-top", "stats"], title: "Soul Swarm world stats" },
  soulipedia: { parts: ["wiki-top", "wiki"], title: "Soulipedia", box: "wiki-page", load: () => import("./soulipedia/page.js") },
  updates: { parts: ["updates-top", "updates-page"], title: "Updates | Soul Swarm Simulator", box: "updates-page", load: () => import("./updates.js") },
};
const SEARCH = { world: "search", soulipedia: "wiki-search" }; // press / to write in it
const at = (id) => document.getElementById(id);
const pageNow = () => { const name = location.hash.slice(1).split("/")[0]; return Object.hasOwn(PAGES, name) ? name : "world"; };
const heights = new Map(); // how far down you were on every page, for the back button
let before, clicked = false;

async function show() {
  const name = pageNow(), page = PAGES[name], hash = location.hash, isNew = name !== before, wasClicked = clicked;
  clicked = false;
  for (const [other, { parts }] of Object.entries(PAGES)) for (const id of parts) at(id).hidden = other !== name;
  for (const link of at("pages").querySelectorAll("a")) link.hash.slice(1) === name ? link.setAttribute("aria-current", "page") : link.removeAttribute("aria-current");
  document.title = page.title;
  before = name;
  if (page.load) try {
    let words = [];
    try { words = decodeURIComponent(hash.slice(1)).split("/").slice(1); } catch { /* a broken link: show the start of the page */ }
    await (await page.load()).show(...words); // only loaded when somebody wants to read it
  } catch (problem) {
    console.error(problem);
    at(page.box).textContent = "This page could not be loaded. Please try again in a minute.";
  }
  if (location.hash !== hash) return; // somebody clicked on already
  const start = isNew || !page.load ? 0 : at(page.parts[1]).offsetTop - document.querySelector(".bar").offsetHeight;
  scrollTo(0, wasClicked ? Math.min(scrollY, start) : heights.get(hash) ?? 0);
}

export function startPages() {
  history.scrollRestoration = "manual";
  addEventListener("hashchange", show);
  document.addEventListener("click", (event) => {
    if (!event.target.closest?.('a[href^="#"]')) return;
    heights.set(location.hash, scrollY);
    clicked = event.target.closest("a").hash !== location.hash; // the same page again: nothing happens
  });
  addEventListener("scroll", () => { at("up").hidden = scrollY < 1200; }, { passive: true });
  addEventListener("scrollend", () => heights.set(location.hash, scrollY));
  at("up").addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  addEventListener("keydown", (event) => {
    const search = at(SEARCH[pageNow()]);
    if (event.key !== "/" || !search || event.ctrlKey || event.metaKey || event.target.matches?.("input, textarea")) return;
    event.preventDefault();
    search.focus();
  });
  jumps();
  return show();
}

// the buttons that jump to a part of the world stats. Every <section> with an <h2> gets one
function jumps() {
  const heads = [...at("stats").querySelectorAll("section")].map((section) => section.querySelector("h2")).filter(Boolean);
  at("jump").innerHTML = heads.map((head, index) => `<button type="button" data-jump="${index}">${head.textContent}</button>`).join("");
  at("jump").addEventListener("click", (event) => {
    const head = heads[event.target.dataset.jump];
    if (!head) return;
    head.tabIndex = -1;
    head.focus({ preventScroll: true });
    head.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}
