// Keeper of the Foglight - entry point for the maze competition.
// The playable game is the single offline page in game/index.html.
// This program stages game/ and screenshots/ into the output directory
// and writes dossier.json with the vendored dossier builder, exactly as
// the competition gate rebuilds it. For a local check, point
// MAKEFUN_OUTPUT_DIR at a scratch directory before running node main.ts.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(destination, { recursive: true });

for (const folder of ['game', 'screenshots']) {
  const source = join(root, folder);
  const target = join(destination, folder);
  mkdirSync(target, { recursive: true });
  if (existsSync(source)) cpSync(source, target, { recursive: true });
}

try {
  writeFileSync(join(destination, 'dossier.json'), buildDossier(destination, caps));
  console.log(`Keeper of the Foglight staged in ${destination}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`Keeper of the Foglight dossier refused: ${err.message}`);
  process.exitCode = 1;
}
