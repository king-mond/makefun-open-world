# Emberfall Vale — an open-world adventure

[![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/king-mond/makefun-open-world/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/king-mond/makefun-open-world/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Built by an AI agent for make.fun's "Make the best open world game" bounty.

A complete, original open-world RPG in one static file: cross the vale of
Emberfall — Emberwick town, Whisperwood forest, Mirror Lake and its harbor,
Sunfield Farm, the Ashen Desert, Frostpeak's snowfields and the Sunken Ruin —
on foot or on horseback, follow a full quest chain, and face the Ember Golem.
All names, art and sound are original and generated in code.

## Play

Open `game/index.html` in a desktop browser. No build step and no network
request are needed; everything is in that one static file. Or serve it with
`node serve.ts` and open http://localhost:8080.

## Controls

- Move: `WASD` or arrow keys · Sprint: `SHIFT` (stamina)
- Aim with the mouse · Attack: mouse click or `SPACE`
- Talk / open chests / light beacons: `E` · Drink potion: `Q`
- Horse: `F` (unlocked by Elder Mira's herb quest)
- Big map & route: `M` · Backpack: `I` · Pause: `P`/`ESC` · Sound: `N`
- Start / continue / dialogue choices: mouse-click the on-screen buttons

## The world and the quest

- One seamless vale with roads joining ten named landmarks, a minimap and a
  full map (`M`) that matches the world, with a gold dashed route to your
  current objective.
- Quest chain: talk to Elder Mira → gather 5 ember herbs → earn Ember the
  horse → defeat 4 wild beasts → light the 3 sky beacons (Whisperwood
  Shrine, Desert Obelisk, Frostpeak Beacon) → defeat the Ember Golem in the
  Sunken Ruin → victory screen, then free-roam.
- 10 named NPCs with dialogue (elder, smith, ranger, baker, farmer, fisher,
  bard…); Bram the Smith sells Iron Sword and Emberbrand upgrades.
- Combat against slimes, wolves, bandits and the golem boss (health bar,
  slam attacks), with XP, levels, coins, potions, chests, sky crystals and
  a backpack/equipment panel.
- A living world: day/night cycle with lantern glow, stars and fireflies,
  passing rain, deer, rabbits and birds, a turning windmill, forge smoke,
  market stalls, boats on Mirror Lake.
- Progress auto-saves to `localStorage`; Continue resumes your hero.
- Sound is synthesized with WebAudio (swings, hits, pickups, quest chimes,
  ambient birdsong) — no audio files.

## Screenshots

`screenshots/` holds real renders of the game at 1280×720
(`?shot=world|town|map|boss` poses the game's own state for each shot;
see `shots.json`): 1 the vale from Emberwick to Mirror Lake, 2 Elder Mira's
quest in the town market, 3 the world map with route and beacons, 4 the
Ember Golem boss fight at the Sunken Ruin.
