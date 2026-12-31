---
name: web-game-embed
description: Use when putting a browser game inside a website, shop or landing page, or when an embedded game slows the page, keeps running after it is closed, plays sound in a hidden tab, goes black after a graphics reset (webglcontextlost), loses saved progress, or gives rewards, coupons or loyalty points that players could fake. Covers Canvas, Phaser, PixiJS, three.js and single-file HTML games. Not for designing the game itself.
---

# Games inside a website

The page comes first: a visitor who never plays should pay nothing for the game. The browser belongs to the player: anything worth money is decided on the server.

## Pick the route

| Situation | Route |
|---|---|
| Finished game in one HTML file, or its CSS and globals clash with the site | `frameGame(url)`: an iframe created on Play and removed on close |
| Game shares the site's bundle, cart or design | Module with `mount(host, api)`, loaded by `import()` on Play |
| No server or database | Play for fun, or a demo reward labelled as a demo. A static site cannot protect a reward |

## Client

Copy `scripts/game-embed.js` into the project.

```js
import { embedGame, frameGame, makeSave } from './game-embed.js';
const save = makeSave('beans', { version: 1, fresh: { best: 0 } });
const game = embedGame(document.querySelector('#game'), {
  title: 'Play First Crack',
  load: (attempt) => import(`./first-crack.js?try=${attempt}`).then((m) => m.mount),
  // finished single-file game: load: async () => frameGame('/games/first-crack.html', 'First Crack')
  save,
  onEnd: (result) => finishRun(result),
});
// on route change or dialog close: game.close()
```

Vite cannot resolve a variable `import()` query. Under a bundler write `() => import('./first-crack.js')`.

**The game's contract:** `mount(host, { save, end })` returns `{ pause, resume, destroy }`.

- `pause` stops the update loop, timers and audio (`audioContext.suspend()`), and clears held keys and touches.
- `resume` resets the frame clock first, so the time away is not simulated in one step.
- `destroy` cancels animation frames, removes window and document listeners, closes audio and disposes GPU resources.
- Save at checkpoints, not only on exit. A reset or closed tab gives no warning.

The helper pauses when the tab hides or the game scrolls out of view, then waits for the player to press Resume. After a graphics reset it destroys the game and remounts from the save. A graphics event inside an iframe never reaches the page, so a framed game posts `{ type: 'game:crashed' }`, and listens for `game:pause` and `game:resume`.

## Page fit

- Reserve the space with `aspect-ratio` so nothing jumps. Show a real still picture with a Play button.
- Put `touch-action: none` on the play surface only. Page scroll must work around it.
- Size with `dvh` and `env(safe-area-inset-*)`. Cap the pixel ratio at 2.
- Keep Escape and a visible Close button working. Return focus to Play. Start muted or follow the site's sound setting.
- Give people who cannot or will not play another way to the same offer.

## Rewards

Copy and adapt `scripts/rewards.mjs` (Node 22.13+, SQLite). For Postgres keep the same unique keys and conditional updates.

1. The server creates the run for the signed-in user and issues its seed.
2. The browser sends back the run id and score. It never sends a reward, discount or total.
3. The server uses each run once, rejects impossible times and scores, and applies the daily limit through a unique key.
4. Checkout redeems the code in the same transaction as the order and recalculates the total.

Score limits stop casual cheating, not a determined player. For rewards worth real money, make the rules deterministic and replay the recorded inputs on the server with the issued seed. Otherwise keep the reward small and capped, whatever the score.

Confirm amounts, limits and expiry with the owner before publishing them. The numbers in the script are examples.

## Verify

Run `node --test scripts/rewards.test.mjs` after adapting the rules. In a browser check:

- the network panel shows no game files before Play
- a double click on Play starts one game; closing during loading starts none
- hiding the tab stops sound and time
- `canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()` leads to Resume, with progress kept
- opening and closing ten times leaves no extra canvas, sound or listeners
- a phone can still scroll the page past the game

For scripted play use `web-game-playtest`. For phone details use `mobile-native`. For discounts at checkout use `handle-checkout-flow`.
