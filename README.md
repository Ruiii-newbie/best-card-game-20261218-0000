# FOURFALL COURT — Suit-Wheel Card Duel, Draft Relics, Five Telegraphed Rivals

A complete original card game for desktop browser (static files, no network).

**The wheel:** Ember 🔥 burns Thorn 🌿 · Thorn snares Gale 🌀 · Gale scatters
Tide 💧 · Tide douses Ember. Hit a rival with the suit that counters theirs
for **+3 damage**; play suits in wheel order to build a **combo chain**
(+2 damage per link).

**The duel:** five courts, five rivals with telegraphed intent (strike /
guard / charge). Each turn: 3 energy, a hand of cards with readable cost,
suit and value — attack, shield, heal, draw, gain energy. End turn and take
the telegraphed hit. Between courts, draft 1 of 3 cards and claim a relic
(Wheelstone, Court Heart, Storm Battery, Gilded Fan, Counter Eye). Beat the
Fourfall Monarch in Court V to win; fall and the court keeps your deck.

**Play:** open `game/index.html`, or serve this folder and visit it. Mouse,
or keys 1–6 to play a card, E to end turn. Sound via WebAudio.

**Hand-in:** `node main.ts` copies `game/` + `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` with the vendored
make.fun library. Screenshots: title, mid-duel table, victory draft, defeat
(`game/index.html?shot=title|play|win|loss` stages each real screen).

MIT licensed. All names, art (CSS/emoji composition) and rules are original.
