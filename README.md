# 🏮 Lantern GP — Ember Coast Kart Cup

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/harryypotterzz/makefun-best-kart-racer-game-20261222/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/harryypotterzz/makefun-best-kart-racer-game-20261222/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

<sub>Entered on [make.fun](https://make.fun/?ref=beckham2904&utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>

Eight karts. Three laps round a lantern-lit island. One very smug winner.

**Lantern GP** is a top-down coastal kart racer that runs entirely in one
static HTML file — no build step, no assets, no network. You start 5th on
the grid against seven named rivals (MIRA, KOBO, SABLE, JUNO, PIKE, RUE and
OTTO), each with their own colours, pace and racing line, and fight through
the pack over 3 laps of the Ember Coast circuit: a harbour straight, a
lighthouse hairpin, the market esses and a long beach sweeper past the
grandstand.

## How to play

Open `game/index.html` in any desktop browser. That's it.

| Input | Action |
|---|---|
| `W A S D` / arrow keys | Drive and steer |
| `SHIFT` (hold, then release) | Drift — charge sparks, release for a mini-turbo |
| `SPACE` or click the item slot | Use your item |
| `P` / `ESC` | Pause |
| `R` | Restart the race |
| `M` | Mute |
| Mouse | Start / pause / restart / mute buttons |

## What's in the race

- **A real circuit** — a closed Catmull-Rom spline with red-and-white kerbs,
  a checkered start/finish line under a gantry banner, a crowd-filled
  grandstand, paper lanterns lining the road, village houses, blossom trees
  and the sea all around. Sand and grass off the asphalt slow you down.
- **Item boxes** — four rows of spinning `?` cubes per lap. Leaders draw
  defence (Bubble Shield, Oil Slick), tail-enders draw fireworks (Lantern
  Star invincibility, Ember Boost). AI racers use their items too — watch
  for slicks on the racing line.
- **Drifting with a payoff** — hold SHIFT through a corner: blue sparks
  charge to orange, and releasing fires a mini-turbo. Skid marks stay on
  the road.
- **Full race HUD** — position, lap counter, race clock, live standings with
  gaps, a minimap with every kart, item slot, speedometer and drift meter.
- **Race flow** — menu with the roster, start lights and countdown, lap
  banners ("FINAL LAP!"), confetti at the flag, and a podium results screen
  with your time and best lap.
- **Sound** — WebAudio bleeps for countdown, pickups, boosts, spins and the
  finish fanfare. Mutable with `M`.
- **Deterministic AI** — seeded RNG, curvature-aware braking, lane changes
  and gentle rubber-banding keep the pack close but beatable. Cross the
  line first and the cup is yours.

## Screenshots

Staged deterministically with `game/index.html?shot=1` … `?shot=4`:
starting grid under the lights, the lap-2 pack at the item boxes, a
final-lap drift/boost close-up, and crossing the line first to the podium.

## Building the entry

```sh
node main.ts            # copies game/ + screenshots/ to $MAKEFUN_OUTPUT_DIR (or /output)
                        # and writes dossier.json via vendor/makefun-game.ts
```

Node 22, standard library only.

## License

MIT — see [LICENSE](LICENSE).
