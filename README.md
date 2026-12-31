# Claude skills collection

141 skills for Claude Code in one download, and an installer that fetches 7 more from their makers. A skill is a folder of instructions that Claude reads when a task needs it.

Other people made nearly all of these. Their names and licences are [below](#who-made-them).

## Install

1. Press **Code**, then **Download ZIP**.
2. Give the zip to Claude Code and say: "Install the skills in this zip."
3. Tell Claude which groups you want, or say "everything".
4. Start a new chat.

Choose only the groups you will use. With too many skills, Claude sees shortened descriptions and can miss the right one.

If you prefer the terminal, unzip it and run this in the folder:

```bash
bash install.sh websites working-carefully
```

Skills you already have are left alone. A skill can contain small programs that Claude runs on your computer, so look through anything you're unsure about first.

**Plugins** are added separately. [Plugins to install.pdf](Plugins%20to%20install.pdf) has the steps.

## The groups

| Group | Skills | What it helps with |
| --- | --- | --- |
| [`websites`](skills/websites) | 13 | **Websites and design.** Less generic design, phone screens, speed, accessibility, search engines, checkout, and pages that tell a story as you scroll |
| [`3d`](skills/3d) | 10 | **3D on websites.** three.js scenes, models, lighting and testing. `sculta` and `modly-cli` make 3D models and need their own programs |
| [`browser-games`](skills/browser-games) | 34 | **Browser games.** Start with `router`, which picks the others. Covers planning, building, testing and publishing, with Phaser and PixiJS |
| [`more-games`](skills/more-games) | 15 | **Other games.** Shooters, role-playing games, tower defense and more, plus Bevy, Defold, Ebitengine, LÖVE and pygame |
| [`godot`](skills/godot) | 16 | **Godot.** Movement, physics, animation, interface, sound and export |
| [`unity`](skills/unity) | 9 | **Unity.** Scripts, input, physics, animation, tilemaps and builds |
| [`unreal`](skills/unreal) | 6 | **Unreal Engine.** Blueprints, C++, input, effects, enemy behaviour and packaging |
| [`roblox`](skills/roblox) | 8 | **Roblox.** Scripts, saving, networking, interface and economies |
| [`sound-and-video`](skills/sound-and-video) | 5 | **Sound and video.** Sound effects, soundtracks and short films made with code |
| [`working-carefully`](skills/working-carefully) | 24 | **Working carefully.** Planning, finding faults, testing, reviews and security, plus `ponytail` for smaller, simpler code |
| [`reading-the-web`](skills/reading-the-web) | 1 | **Reading the web.** `agent-reach` reads posts, comments and subtitles from social sites |
| `from-makers` | 7 | **Fetched from their own pages**, listed below |

`bash install.sh all` installs every group. Add `--agents` for 284 helper agents, such as code reviewers and testers.

## Fetched from their makers

These include brand logos, sounds, fonts, example prompts or a licence that limits sharing, so they aren't copied here. The installer downloads them from the original page.

| Skill | What it helps with | From |
| --- | --- | --- |
| `logo-design` | Logos, from brief to final files | [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) |
| `motionsites-web-builder` | Websites with a lot of movement | [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill) |
| `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use` | Videos made from web pages | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) |
| `lemo-opuscar` | Short films in many art styles | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) |

## Get newer versions

Nothing updates by itself. Download the zip again and tell Claude: "Update my skills from this zip." The old versions are kept in `replaced-skills`, inside your `.claude` folder.

## All the skills

- **Websites and design:** `unslop`, `break-ui`, `mobile-native`, `accessibility`, `performance`, `core-web-vitals`, `web-quality-audit`, `best-practices`, `seo`, `handle-checkout-flow`, `cinematic-scroll-websites`, `walk-in`, `fontpool-typography`
- **3D on websites:** `threejs-scene-setup`, `threejs-materials-lighting`, `threejs-gltf-loading`, `threejs-asset-pipeline`, `threejs-game-ui-designer`, `threejs-qa-release`, `threejs-terrain-and-landscapes`, `shader-programming`, `sculta`, `modly-cli`
- **Browser games:** `router`, `game-loop`, `prototype-fast`, `game-docs`, `web-game-embed`, `web-game-playtest`, `game-feel`, `game-visuals`, `game-ui-ux`, `create-game-assets`, `input-systems`, `gamedev-craft-controls`, `gamedev-craft-loading`, `level-design`, `headless-game-balance`, `puzzle`, `platformer`, `card-game`, `physics-tuning`, `camera-systems`, `save-systems`, `procedural-gen`, `performance-optimization`, `phaser-core`, `phaser-arcade-physics`, `input-keyboard-mouse-touch`, `scale-and-responsive`, `audio-and-sound`, `pixijs`, `pixijs-rendering`, `pixijs-3d`, `pixijs-sound`, `game-jam`, `itch-publish`
- **Other games:** `ai-behavior-trees-utility-ai`, `dialogue-systems`, `fps-shooter`, `game-ai`, `roguelike`, `rpg`, `survival-crafting`, `tower-defense`, `visual-novel`, `steam-publish`, `bevy-ecs`, `defold-core`, `ebitengine-game`, `love2d-core`, `pygame-core`
- **Godot:** `godot-2d-movement`, `godot-3d-essentials`, `godot-animation`, `godot-audio`, `godot-csharp`, `godot-export`, `godot-gdscript`, `godot-gdscript-headless-testing`, `godot-multiplayer`, `godot-nodes-scenes`, `godot-physics`, `godot-resources`, `godot-shaders`, `godot-signals-groups`, `godot-tilemap`, `godot-ui-control`
- **Unity:** `unity-animation`, `unity-build-pipeline`, `unity-build-size`, `unity-csharp-scripting`, `unity-input-system`, `unity-navmesh`, `unity-physics`, `unity-scriptableobjects`, `unity-tilemap-2d`
- **Unreal Engine:** `unreal-behavior-trees`, `unreal-blueprints`, `unreal-cpp-gameplay`, `unreal-enhanced-input`, `unreal-niagara`, `unreal-packaging`
- **Roblox:** `roblox-characters`, `roblox-datastores`, `roblox-luau`, `roblox-networking`, `roblox-physics`, `roblox-simulator-economy`, `roblox-studio-workflow`, `roblox-ui`
- **Sound and video:** `earshot`, `real-sound`, `audio-design`, `gamedev-craft-audio`, `cinetic-studio`
- **Working carefully:** `ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`, `ponytail-task-to-pr`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `systematic-debugging`, `diagnosing-bugs`, `test-driven-development`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `using-git-worktrees`, `finishing-a-development-branch`, `security-audit`, `using-superpowers`, `diagnosing-superpowers`, `writing-skills`
- **Reading the web:** `agent-reach`

## Who made them

Each skill folder contains its maker's licence. Copied in December 2026.

| Made by | Licence | Skills |
| --- | --- | --- |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Apache 2.0 | 83 game skills: every skill in this collection that is not named in another row |
| [obra/superpowers](https://github.com/obra/superpowers) | MIT | `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `systematic-debugging`, `test-driven-development`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `using-git-worktrees`, `finishing-a-development-branch`, `using-superpowers`, `diagnosing-superpowers`, `writing-skills` |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | MIT | `ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`, `ponytail-gain`, `ponytail-help`, `ponytail-task-to-pr` |
| [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | MIT | `accessibility`, `performance`, `core-web-vitals`, `web-quality-audit`, `best-practices`, `seo` |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | `break-ui`, `mobile-native` |
| [heydamir/unslop](https://github.com/heydamir/unslop) | CC BY 4.0 | `unslop` |
| [Motionsites-AI/claude-skill](https://github.com/Motionsites-AI/claude-skill) | MIT | `cinematic-scroll-websites`, `walk-in` |
| [vesviet/agent-skills](https://github.com/vesviet/agent-skills) | Apache 2.0 | `handle-checkout-flow` |
| [pixijs/pixijs-skills](https://github.com/pixijs/pixijs-skills) | MIT | `pixijs`, `pixijs-3d`, `pixijs-sound` |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | MIT | `input-keyboard-mouse-touch`, `scale-and-responsive`, `audio-and-sound` |
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | MIT | `threejs-asset-pipeline` |
| [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | MIT | `threejs-qa-release`, `threejs-game-ui-designer` |
| [scottstts/Threejs-Awesome-Graphics-Agent-Skills](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) | MIT | `threejs-terrain-and-landscapes` |
| [ndragun92/gamedev-craft](https://github.com/ndragun92/gamedev-craft) | MIT | `gamedev-craft-audio`, `gamedev-craft-controls`, `gamedev-craft-loading` |
| [nitzangames/headless-game-balance](https://github.com/nitzangames/headless-game-balance) | MIT | `headless-game-balance` |
| [Leonxlnx/earshot](https://github.com/Leonxlnx/earshot) | MIT | `earshot`, `real-sound` |
| [Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic) | MIT | `cinetic-studio` |
| [mattpocock/skills](https://github.com/mattpocock/skills) | MIT | `diagnosing-bugs` |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | MIT | `security-audit` |
| [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | MIT | `sculta` |
| [lightningpixel/modly](https://github.com/lightningpixel/modly) | MIT | `modly-cli` |
| [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | MIT | `agent-reach` |
| [travisvaleri/fontpool](https://github.com/travisvaleri/fontpool) | MIT | `fontpool-typography` |
| Written for this collection | MIT | `web-game-embed` |
| [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | MIT | Everything in `agents` |

**Changed from the originals**

- The `obra/superpowers` skills call each other by their short names, so they work without the plugin.
- `modly-cli` points to Claude's skills folder.
- `agent-reach` uses its English guide as the main file.

`unslop` is by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and is unchanged.

This is not an official Anthropic project. If you made one of these skills and want it removed, open an issue.
