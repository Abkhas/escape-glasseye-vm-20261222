// THE DROWNING BELL — dossier entrypoint.
// SPDX-License-Identifier: MIT
//
// The lighthouse game ships as plain files: this script stages the playable
// lamp room (game/) and its four judge screenshots (screenshots/) into the
// output folder, then asks the vendored make.fun library to fold them
// into dossier.json under the scorer's caps. Everything is local — no
// network, no build step — the same way Wren counts lit shore windows
// and pillar notches by lantern light, nothing fetched from outside.
// Local check: MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function stageFolder(name: string): void {
  const source = join(repoRoot, name);
  if (existsSync(source)) {
    cpSync(source, join(outputDir, name), { recursive: true });
  }
}

mkdirSync(outputDir, { recursive: true });
stageFolder('game');
stageFolder('screenshots');

// Caps the gate enforces: a 160 KiB dossier text budget, at most four
// screenshots of 256 KiB each, and the game-tree size limits.
const scorerCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, scorerCaps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('dossier.json written');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`dossier refused (${err.limit}): ${err.message}`);
  process.exitCode = 1;
}
