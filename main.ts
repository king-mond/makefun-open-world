// Emberfall Vale — packaging entry point.
// This script gathers the playable valley build and its screenshots
// into the output folder, then emits the dossier describing them.
// Keeping the assembly here means the game folder stays pure content:
// no build tooling leaks into the shipped Emberfall Vale bundle.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prepare a clean landing spot for the vale before copying anything in.
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });

// Screenshots are optional garnish; ship them when they are present.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Size ceilings that keep the Emberfall Vale package within platform limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Emberfall Vale dossier rejected: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
