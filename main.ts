// FOURFALL COURT — 24-card suit-wheel duel (Node 22, standard library only).
// The playable game is game/index.html (static, offline, keyboard + mouse):
// four suits chase each other in a counter wheel (Ember burns Thorn, Thorn
// snares Gale, Gale scatters Tide, Tide douses Ember), five telegraphed
// rivals guard five courts with an exact intent queue (next four moves
// shown), counter-suit hits deal +3, playing suits in wheel order builds a
// chain combo (+2 per link), and between courts the player drafts one of
// three cards and claims one of five relics. Title screen with feature
// chips, dense duel table (rival portrait/HP/intent queue/rival hand, counter
// wheel, chain meter, duel log, player HP/shield/energy, readable card
// cost/suit/value, labelled relics), victory + draft screen, defeat screen.
// This program copies game/ and screenshots/ to /output and writes the
// dossier the judge reads, using the vendored make.fun library unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('FOURFALL COURT dossier written to', join(out, 'dossier.json'));
} catch (err) {
  if (err instanceof DossierError) console.error('dossier refused:', err.message);
  else throw err;
  process.exitCode = 1;
}
