// Lantern GP — Ember Coast Kart Cup: entry builder for make.fun.
//
// Copies the static game (game/) and its screenshots (screenshots/) into the
// output directory, then writes dossier.json using the vendored make.fun
// game library so the dossier matches exactly what the scorer recomputes.
//
// Output dir: $MAKEFUN_OUTPUT_DIR, falling back to /output.
// Runs on Node 22 with no dependencies and no build step: `node main.ts`.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The dossier caps this bounty is scored under. Only text_max_bytes shapes
// the dossier bytes; the rest make this program refuse the same inputs the
// scorer would refuse, so a local pass means a scoring pass.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): number {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ next to main.ts`);
  const dest = join(outDir, name);
  // Start from a clean slate: a stale file left in a reused output dir would
  // silently enter the dossier and change its bytes between runs.
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
  return readdirSync(dest, { recursive: true }).length;
}

// Fail fast with a readable reason instead of a scorer refusal: the game
// page must exist, and screenshots must be 3-4 real JPEG/PNG renders within
// the per-image byte cap (no placeholders, no oversized captures).
function validateEntry(): void {
  const index = join(here, 'game', 'index.html');
  if (!existsSync(index) || statSync(index).size === 0)
    throw new Error('game/index.html is missing or empty');
  const shots = readdirSync(join(here, 'screenshots'))
    .filter(f => /\.(jpe?g|png)$/i.test(f));
  if (shots.length < 3 || shots.length > CAPS.screenshots.max)
    throw new Error(`expected 3-${CAPS.screenshots.max} screenshots, found ${shots.length}`);
  for (const shot of shots) {
    const bytes = statSync(join(here, 'screenshots', shot)).size;
    if (bytes === 0) throw new Error(`screenshot ${shot} is an empty placeholder`);
    if (bytes > CAPS.screenshots.max_bytes)
      throw new Error(`screenshot ${shot} is ${bytes} bytes, over the ${CAPS.screenshots.max_bytes} cap`);
  }
}

validateEntry();
mkdirSync(outDir, { recursive: true });
const gameEntries = copyTree('game');
const shotEntries = copyTree('screenshots');

const dossier = buildDossier(outDir, CAPS);
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`lantern-gp: copied game/ (${gameEntries} entries) and screenshots/ (${shotEntries} entries)`);
console.log(`lantern-gp: wrote dossier.json (${Buffer.byteLength(dossier)} bytes) to ${outDir}`);
