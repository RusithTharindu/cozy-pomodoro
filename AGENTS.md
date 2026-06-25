# Cozy Pomodoro Project Context

## Project Goal

Build a desktop Pomodoro timer app from scratch. The app should feel like a cozy pixel-art farm or forest timer, not a generic productivity dashboard. The main experience should be a calm animated farm scene with compact, clear timer controls.

Primary platform: Windows desktop.

## Product Concept

Cozy Pomodoro is an Electron desktop app with a warm pixel-art farm/forest scene. The timer state should influence the scene:

- Focus mode: warm sunlight, subtle ambient particles, calm movement.
- Break modes: brighter and more relaxed, with slightly more motion.
- Completed session: short glow, sparkle, or harvest pulse.

The first screen must be the actual timer app. Do not build a marketing landing page.

## Tech Stack

- Electron, latest stable supported version at implementation time.
- React + TypeScript for the renderer.
- Vite for frontend and build tooling.
- Prefer `electron-vite` or a clean Vite-based Electron setup with separate main, preload, and renderer entry points.
- `electron-builder` for Windows packaging.
- CSS animations and/or Canvas for cozy ambient effects.
- Do not use Three.js unless a 3D scene becomes an explicit requirement.

Before installing dependencies, verify current package versions. Pin dependency versions in `package.json` and commit `package-lock.json`.

## Electron Security Requirements

Keep Electron security defaults and avoid broad renderer privileges:

- `contextIsolation: true`
- `nodeIntegration: false`
- Use `sandbox` where practical.
- No remote module.
- Expose only narrow, safe APIs through preload.
- Do not expose raw Node APIs to the renderer.
- Keep IPC typed and limited to app needs.

## Timer MVP

Required modes:

- Focus
- Short break
- Long break

Default durations:

- Focus: 25 minutes
- Short break: 5 minutes
- Long break: 15 minutes

Required behavior:

- Long break after every 4 completed focus sessions.
- Start, pause, reset, and skip controls.
- Session completion notification.
- Optional completion sound.
- Persistent user settings.
- Daily completed focus session count.
- Cozy animated farm/forest scene tied to timer state.

## Timer Architecture

Use a small timer state machine rather than scattered UI state.

Timer modes:

- `focus`
- `shortBreak`
- `longBreak`

Timer statuses:

- `idle`
- `running`
- `paused`
- `completed`

Core state shape:

```ts
{
  mode: "focus" | "shortBreak" | "longBreak";
  status: "idle" | "running" | "paused" | "completed";
  durationSeconds: number;
  remainingSeconds: number;
  endsAt: number | null;
  completedFocusSessions: number;
  autoStartNext: boolean;
}
```

Important timer rules:

- On start, set `endsAt = Date.now() + remainingSeconds * 1000`.
- While running, derive remaining time from `endsAt - Date.now()`.
- On pause, calculate and store `remainingSeconds`, then clear `endsAt`.
- On resume, create a new `endsAt` from `remainingSeconds`.
- On completion, advance to the next mode based on completed focus sessions.
- Avoid timer drift from `setInterval` delays by treating timestamps as the source of truth.

## Suggested Structure

```text
cozy-pomodoro/
  package.json
  electron.vite.config.ts
  src/
    main/
      main.ts
      menu.ts
      tray.ts
      notifications.ts
      storage.ts
    preload/
      index.ts
    renderer/
      main.tsx
      App.tsx
      timer/
        timerMachine.ts
        useTimer.ts
        timerTypes.ts
      farm/
        FarmScene.tsx
        farmLayout.ts
        assetMap.ts
        particles.ts
      components/
        TimerPanel.tsx
        ModeTabs.tsx
        SettingsPanel.tsx
        SessionStats.tsx
        IconButton.tsx
      styles/
        global.css
        farm.css
      assets/
        harvest-summer/
          processed/
          README-license-notes.md
```

Adjust structure only when the implementation toolchain clearly calls for it.

## Main Process Responsibilities

- Create a secure `BrowserWindow`.
- Load the Vite dev server in development and built renderer in production.
- Register app menu.
- Manage tray behavior if implemented.
- Show native notifications.
- Persist settings and session stats.
- Own filesystem access and app data paths.
- Keep IPC narrow and typed.

## Preload Responsibilities

Expose a small typed API, such as:

- `getSettings()`
- `saveSettings(settings)`
- `notifySessionComplete(payload)`
- `getAppVersion()`
- `onTrayCommand(callback)`, if tray controls are implemented later.

Do not expose raw Node APIs to the renderer.

## Data Persistence

Use a simple JSON settings file via Electron `app.getPath("userData")` in the main process.

Suggested stored data:

```json
{
  "durations": {
    "focus": 1500,
    "shortBreak": 300,
    "longBreak": 900
  },
  "longBreakEvery": 4,
  "autoStartNext": false,
  "soundEnabled": true,
  "minimizeToTray": false,
  "alwaysOnTop": false,
  "stats": {
    "yyyy-mm-dd": {
      "completedFocusSessions": 0
    }
  }
}
```

## Renderer UI Direction

- Use a cozy farm scene as the main visual area.
- Keep controls clear and compact.
- Avoid a dashboard-heavy or marketing-site feel.
- Avoid excessive cards. Use one main app surface/layout.
- Use icon buttons where appropriate, with accessible labels and tooltips.
- Ensure text fits in small windows.
- Use stable dimensions for timer controls and the scene to prevent layout shifts.
- Pixel art should render crisp with `image-rendering: pixelated`.
- Prefer integer-ish scaling for pixel art where practical.
- Avoid blurry transforms on sprites.

## Asset Pack Context

Target asset pack:

- SnowHex "Harvest Summer Forest Pack"
- URL: https://snowhex.itch.io/harvest-summer-forest-pack
- Planned file: `Harvest Sumer Free Ver. Pack.rar`
- 16x16 pixel-art assets.

Assume the free/basic version unless premium assets are explicitly provided. The free/basic pack includes grass tiles, fences, trees, and other outdoor farm/forest assets. Premium-only preview content may include falling leaves, clouds, lightning, and Aseprite files; do not rely on those unless present in the downloaded files.

Before using the assets, inspect the downloaded files:

- Actual PNG or spritesheet names.
- Tile dimensions.
- README and license files.
- Whether the local license text conflicts with the itch page.
- Whether assets are individual images or packed sheets.

License constraints from the itch page:

- Assets may be used in commercial and non-commercial projects.
- Assets may be modified.
- Do not resell, repackage, or redistribute the asset pack.
- Do not include assets in game-making tools or code templates.
- Do not use assets to train AI image generators.
- Do not use assets in crypto, NFT, play-to-earn, or meta-related projects.
- Avoid bundling the original `.rar`, original source sheets as standalone browsable/exportable content, or anything that looks like redistributing the asset pack.
- Bundling processed assets inside the finished app is acceptable for app use.
- Check the downloaded README before shipping because prior comments mention a possible old free-version license mismatch.

If premium-only falling leaves or clouds are unavailable, create simple CSS or Canvas particles instead of depending on missing assets. Do not use AI-generated extensions of the asset pack unless explicitly allowed.

## Nice-To-Have Features After MVP

- Auto-start next session toggle.
- Minimize to tray.
- Tray controls: Start/Pause, Reset, Skip, Show App, Quit.
- Always-on-top compact mode.
- Keyboard shortcuts.
- Theme or time-of-day variants.
- Simple task label for the current focus session.
- Weekly stats later, but do not overbuild analytics in the first version.

## Development Phases

1. Scaffold Electron + React + TypeScript + Vite with current stable dependencies.
2. Add secure Electron main/preload/renderer structure.
3. Build and test the timer state machine.
4. Build basic UI: mode tabs, time display, start/pause/reset/skip.
5. Add settings persistence.
6. Add desktop notification and optional sound.
7. Inspect and process the SnowHex asset pack.
8. Build farm scene with crisp pixel rendering.
9. Add ambient CSS or Canvas animations.
10. Add tray and compact mode if the MVP is stable.
11. Run typecheck, build, and package checks.
12. Package a Windows build with `electron-builder`.

## Verification Checklist

- `npm install` succeeds with pinned versions.
- `npm run dev` launches the Electron app.
- `npm run typecheck` passes.
- `npm run build` passes.
- Packaged app launches on Windows.
- Timer remains accurate after minimize, pause, and resume.
- Renderer has no direct Node access.
- Assets render crisp and are not blurry.
- No raw asset pack archive is bundled as user-accessible content.
- License and README notes are documented in the repo.

## Implementation Priority

Build a working, polished MVP first. Avoid accounts, cloud sync, advanced analytics, or broad task management until the timer and farm scene are stable and cohesive.
