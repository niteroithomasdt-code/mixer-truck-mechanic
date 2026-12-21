# Mixer Truck Mechanic

A standalone steady-hand game. Truck 314 is down with 11 repair jobs — a cracked
drum bolt, keys in the hopper, a soot ball in the exhaust, hardened concrete
to chip out of the drum, and more. Draw a
repair card, then drag the part up and out of its hole with your finger or
mouse without touching the metal edge. Touch the edge and the horn blasts:
that's a strike. Three strikes ends your shift. Fix all 11 to become Master
Mechanic.

Original game, art, and pieces (drawn in SVG/CSS in the page). No accounts,
no payments, no host pass — anyone with the link just plays. Best score is
saved in the player's own browser (localStorage).

## How it plays

- 11 repair jobs, drawn in random order as repair cards, each paying loads
  (40–150) plus a speed bonus for fast, clean pulls. The hardest, chipping
  the drum (150 loads), means pulling 3 hardened concrete chunks out one at
  a time through the tightest hole on the truck; a strike on any chunk drops
  it back in, and the job only pays when all 3 are in the tray.
- Each part sits in a round cavity on the side-view mixer truck (drum, chute,
  hopper, tire, engine, fuel tank, ladder, mud flap, exhaust, cab). The only
  safe way out is straight up through the opening at the top of the hole.
- Drag with touch or mouse (pointer events). Edge touch = buzzer + horn flash
  + truck shake + phone vibration where supported; the part drops back in and
  the same job stays on the card.
- After the part is fully out, carry it down to the parts tray and release.
- Bigger-paying jobs have tighter holes. Optional "Shaky hands" toggle adds a
  hand tremor that grows as you fix more jobs.
- Sound on/off toggle. Mobile-first layout, big touch targets.

## Run locally

```bash
node server.js
# open http://localhost:3000
```

Single-file Node.js app, zero npm dependencies. It only serves the game page
(and `/api/health`); all game state lives in the browser.

## Environment variables

| Var | Purpose | Default |
| --- | --- | --- |
| `PORT` | Port to listen on (Railway sets this) | `3000` |

## Deploy (own GitHub repo -> Railway)

1. Create a GitHub repo named `mixer-truck-mechanic` and upload `server.js`,
   `package.json`, and this README to the repo root.
2. In Railway: New Project -> Deploy from GitHub repo -> pick the repo.
   Railway runs `npm start`, which runs `node server.js`.
3. No volume or variables needed — there is no server-side state.
4. Generate a public domain (Settings -> Networking) and share that link.

## Updating

Edit `server.js`, test locally, upload the replacement to the GitHub repo
root, and Railway auto-deploys. Client JS lives in a server template literal,
so keep it free of backslashes and backticks, and extract the served
`<script>` and `node --check` it after any change.
