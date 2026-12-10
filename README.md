# Lost Signal

Phase 1 of a single-player pixel-art sci-fi horror game. The menu runs in the browser. Play opens a placeholder scene, and Continue becomes available when a valid local save exists.

## Run locally

Install Node.js 22.13 or newer and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the client URL printed by Vite (normally http://localhost:5173). The command also starts Express on port 3000. Vite serves source files during development. Express serves the most recent production build. Use `npm run dev:client` or `npm run dev:server` to run either process independently.

## Production

```sh
npm run typecheck
npm run build
npm start
```

Visit http://localhost:3000. Set the environment variable `PORT` to choose a different port. Deploy the compiled `client/dist` and `server/dist` directories with the same relative structure, the root package files, and production dependencies. Express serves the entire game from one origin.

### VM and domain handoff

Lost Signal runs in the player's browser. Vite builds the Phaser client into `client/dist`, and one Node.js/Express process serves those files and all game assets at the domain root. Saves and settings live in browser localStorage. To deploy from a checkout on a VM, use Node.js 22.13 or newer and run `npm ci` and `npm run build` from the repository root. Run `npm start` under a service manager. Point the domain's DNS A record at the VM's public IPv4 address, and configure an HTTPS reverse proxy on the VM to forward requests to `127.0.0.1:3000` (or the configured `PORT`). Allow public web traffic on ports 80 and 443 and keep the Express port private in the VM's firewall.

## Menu controls

Click or tap a button, or use Tab, Shift+Tab, and the up/down arrows to navigate. Enter and Space activate focused buttons. Back or Escape closes a dialog. Reduced motion pauses star twinkle and ship drift, centers parallax, and shortens scene fades. Fullscreen requires browser support and a user gesture. A saved fullscreen preference is reapplied on the first interaction.

To adjust mouse parallax, edit `parallaxStrength` in `client/src/config/menu.ts`. The default is `1.25` (25% more travel than the original `1.0`). Raise it for more movement or lower it for less. To tune individual layers, adjust `planetParallax`, `shipParallax`, or each star layer's `drift`.

## Project guide

- **Scenes** in `client/src/scenes` boot Phaser, preload registered assets, run the main menu, and handle the independent placeholder game scene. Scene changes fade the camera and HTML controls together. Opening a dialog keeps the menu scene alive.
- **Components** in `client/src/components` own the seeded star layers, idle ship, fixed logo stack, image buttons, and native modal dialogs. Phaser renders the world at the viewport size. HTML buttons provide keyboard, touch, and focus behavior using the original PNG artwork.
- **Visual tuning** lives in `client/src/config/menu.ts`. Planet anchors are fractions of the viewport. Planet diameter follows height and ship width follows viewport width, with caps for extreme aspect ratios. Change the star seed, per-layer density and drift, ship float period and amplitude, damping, or fade duration here. Logo/button scaling, spacing, focus treatment, and the portrait fallback live in `client/src/style.css`.
- **Artwork** lives under `client/public/assets`. Keep environment and ship sprites in `sprites/environment` and `sprites/ships`, and UI artwork in `ui/logos` and `ui/buttons`. Register lowercase filenames and stable logical keys in `client/src/config/assets.ts`. Button lettering is part of each PNG.
- **Audio** can be added under `client/public/assets/audio`. Map a cue to its URL in `audioFiles`. PreloadScene loads registered cues, and AudioManager checks the cache and applies the master and channel volumes. Hover, click, and transition hooks are connected. The registry starts empty.
- **Ship animation** belongs in MenuSpaceship. Its sprite position combines a layout anchor, a damped idle offset, and a parallax offset. To add departure, register and preload the future thruster sheet with its frame dimensions, define its Phaser animation, and extend the component with ignition and departure behavior. Invoke that sequence from MainMenuScene.startGame before the existing fade.
- **Persistence** uses independent `lost-signal.settings` and `lost-signal.save` localStorage keys. SaveManager supports validation, load, write, existence checks, and deletion. Version 1 requires `version: 1`, `metadata.savedAt` as a date string, and a `state` object reserved for gameplay. Editing settings or entering the placeholder scene never writes a game save. Invalid or unsupported save records disable Continue.
