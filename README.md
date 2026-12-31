# Soul Swarm world stats

A website that shows what all players did together in Soul Swarm Simulator. It reads the newest numbers from Roblox every hour, by itself.

**Website:** https://sh1usez.github.io/Soul-Swarm-Simulator-Stats-Board/

## See it on your own computer

You need [Node.js](https://nodejs.org). In the VS Code terminal:

```
npm run preview
```

Then open http://localhost:4173. Stop it with Ctrl+C.

## Put it online (only once)

1. **Push** the files to GitHub.
2. **Turn the website on:** on GitHub open Settings > Pages. Under "Build and deployment", set Source to **GitHub Actions**.
3. **Make a Roblox key** at https://create.roblox.com/dashboard/credentials
   - Name: `stats website`
   - Access permissions: the data store API, only for Soul Swarm Simulator
   - Operations: only the ones that **read** entries and versions. Nothing that writes or deletes
   - Leave the IP restriction off, because GitHub's computers change their address
4. **Give the key to GitHub:** Settings > Secrets and variables > Actions > New repository secret. Name `ROBLOX_SSS_API_KEY`, and paste the key as the value.
5. **Start it:** Actions > Update website > Run workflow.

Never put the key in a file or in a message. If somebody saw it, delete it on the Roblox page and make a new one.

## Where is what

| I want to change | Open |
|---|---|
| Colours | `css/base.css`, at the top |
| Words, the big numbers, which lists there are | `js/config.js` |
| One part of the page | its file in `js/parts/` and in `css/` |
| Names of souls, monsters, items | `data/names.json` |
| Pictures | `img/`, and `img/icons.json` says which picture is where |
| The best players lists | `BEST_LISTS` in `js/config.js` |
| Soulipedia: words and layout | `js/soulipedia/` and `css/soulipedia.css` |
| Soulipedia: the facts | `data/soulipedia.json`. It is made from the game's data, so change the game first and then make it new |
| **The change log (Updates)** | `data/updates.json` |
| Soulipedia: photos of fields and people | `img/wiki/` |
| How often it updates | `cron` in `.github/workflows/update.yml` |
| What is read from Roblox | `scripts/settings.mjs` |

**Soulipedia** has its own address for every page, like `#soulipedia/souls/Zombie`, so you can share a link. It never says where the secret places are, only hints.

## Add something to the change log

Open `data/updates.json` and put a new day at the top, after the first `[`:

```
  {
    "Date": "2027-01-05",
    "Title": "A short name for this update",
    "Changes": [
      { "Kind": "New", "Text": "What players will notice." },
      { "Kind": "Fixed", "Text": "What works again.", "Link": "soulipedia/monsters/Skeleton" }
    ]
  },
```

`Kind` is New, Better, Balance, Fixed or Removed. `Link` is the part of an address after the `#`, and you can leave it out. Write `"Website": true` when it is about the website. Don't write codes or secret places here, everybody can read it.

## Players on the page

- **Best players:** the display name and the round Roblox picture of the 10 best players of every list.
- **Find a player:** the username, display name, tombs with soul levels, gear and numbers of everybody who left the game once. Only things from the game.

Everybody on the internet can see this.

- **A player does not want it:** in the game, Settings > "Show me on the stats website". They are gone the next time they leave.

- **Take one player off:** in Studio open `ServerScriptService.GameServer.GlobalStats`, write their UserId into `HIDDEN` and publish the game. They are gone from the website after about two hours.
- **Turn it off for everybody:** `SHOW_BEST = false` in the same script. No new cards are saved then.
- A player who uses `/resetdata` is taken off by itself.
- Names, pictures and cards are in the folder `players/`. It is made new every hour and is never saved on GitHub, so no old names stay behind.

`data/latest.json` and `data/history.json` are written by the robot. Don't edit them.

**A new part of the page:** make a file in `js/parts/` with `export function draw(stats)`, add it to `PARTS` in `js/main.js`, and give it a place in `index.html`. If a part breaks, the others still work.

## Something is wrong

- **A red cross in Actions:** open the run and read the red text. It says what to do.
- **"Test numbers from Studio" at the top:** the robot has not read the real game yet. Do steps 3 to 5.
- **All zeros:** nobody has played a published version with GlobalStats yet.
- **VS Code can't push:** the robot saved new numbers in between. Press Sync Changes, or run `git pull --rebase` and push again.
- **It stopped updating after a long time:** GitHub turns the timer off when nothing happens in a repo for 60 days, and Roblox turns off keys that are not used for 60 days. Turn the timer on again in Actions, or make a new key.
