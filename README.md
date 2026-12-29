# Frostline Curling

An original, complete top-down curling game in a **single self-contained HTML
file**. It plays offline in a desktop browser from static files — no build
step, no dependencies, no network requests, no external assets. All art is
drawn on canvas and all sound is generated with WebAudio.

You (red stones) play a 4-end match against a CPU opponent (blue stones),
8 stones per team per end.

## Run it

```sh
node main.ts        # Node 22; stages game/index.html into out/ and prints help
```

Then open `out/index.html` (or `game/index.html` directly) in a desktop
browser. Append `?demo=1` to the URL for a preset mid-end demo scene
(both teams in and around the house, a visible brush trail, populated
scoreboard, aim preview showing) — handy for screenshots.

## Controls

| Input | Action |
| --- | --- |
| Mouse move | Aim — the dotted line previews the stone's curl at current power |
| `A` / `D` or `←` / `→` | Set curl (spin): bend the stone up or down the sheet |
| Hold `Space` or mouse button | Charge delivery power (ping-pong meter; gold zone = draw weight to the house) |
| Release | Deliver the stone |
| Hold `Space`/mouse, or scrub the mouse fast, while your stone slides | **Sweep** — the stone travels farther and straighter; a polished brush trail is left on the ice |
| `R` | Restart match |
| `M` | Mute / unmute |
| `Enter` | Confirm end-of-end / match dialogs |

## Rules implemented

- Top-down sheet with hack, hog line, tee line, back line, centre line and a
  four-ring house with button.
- Alternating delivery, 8 stones per team per end, 4 ends.
- Physics: ice friction, spin-driven curl that increases as the stone slows,
  elastic stone-on-stone collisions (takeouts, raises, guards all work),
  sweeping that reduces friction and straightens curl.
- Stones that stop before the far hog line (untouched), slide past the back
  line, or leave the sheet sideways are removed from play.
- Scoring: only the team with the stone closest to the button scores, one
  point per stone closer than the opponent's best.
- Hammer (last stone) goes to the team that did not score; a blank end keeps
  the hammer. The scoreboard shows per-end scores, totals, hammer, stones
  remaining, end number and whose turn it is, both in the page and on canvas.
- CPU opponent: draws to the button, guards, and attempts takeouts of your
  shot stone (more aggressively late in the end), with human-like error and
  its own sweeping.
- Generated sound: sliding rumble, stone clacks, sweeping, score chimes.

Simplifications vs. real curling: the sheet is stylised (wider, slightly
shorter), there is no free-guard-zone or burned-stone rule, and sweeping is
allowed on your own stone only.

## File layout

```
main.ts            Node 22 entry: stages the game into out/, prints how to play
game/index.html    The entire game (inline CSS/JS, no external references)
README.md          This file
LICENSE            MIT
```

## Pending before submission

- `vendor/makefun-game.ts` from the official kit (kit handling not done yet).
- 3–4 screenshots (use `game/index.html?demo=1` for a mid-end scene; no
  browser binary was available on the build VM).
- Public GitHub repository creation and bounty submission (awaiting owner
  confirmation; nothing has been submitted).

## License

MIT — see `LICENSE`. "Frostline Curling", its artwork and code are original.
