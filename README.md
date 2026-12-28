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
| How often it updates | `cron` in `.github/workflows/update.yml` |
| What is read from Roblox | `scripts/settings.mjs` |

`data/latest.json` and `data/history.json` are written by the robot. Don't edit them.

**A new part of the page:** make a file in `js/parts/` with `export function draw(stats)`, add it to `PARTS` in `js/main.js`, and give it a place in `index.html`. If a part breaks, the others still work.

## Something is wrong

- **A red cross in Actions:** open the run and read the red text. It says what to do.
- **"Test numbers from Studio" at the top:** the robot has not read the real game yet. Do steps 3 to 5.
- **All zeros:** nobody has played a published version with GlobalStats yet.
- **VS Code can't push:** the robot saved new numbers in between. Press Sync Changes, or run `git pull --rebase` and push again.
- **It stopped updating after a long time:** GitHub turns the timer off when nothing happens in a repo for 60 days, and Roblox turns off keys that are not used for 60 days. Turn the timer on again in Actions, or make a new key.
