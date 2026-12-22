// THE DROWNING BELL — rules tests. Run: node test-state.mjs
// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('./game/game-state.js', import.meta.url), 'utf8');
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(src, ctx);
const G = ctx.DrowningBell;

let pass = 0, fail = 0;
function eq(name, got, want) {
  if (got === want) { pass += 1; }
  else { fail += 1; console.log('FAIL', name, 'got', got, 'want', want); }
}
function ok(name, cond) { eq(name, !!cond, true); }
function fresh() { return G.newGame(); }
function setDials(s, code) {
  code.forEach((d, i) => { for (let k = 0; k < d; k++) G.act(s, 'dial', i, 0); });
}
function toCabinet(s) {
  G.act(s, 'desk', null, 0);
  setDials(s, G.DIAL_CODE);
  G.act(s, 'cabinetTry', null, 0);
}
function toSluice(s) {
  toCabinet(s);
  G.PIN_CODE.forEach((d) => G.act(s, 'pin', d, 0));
}
function toDoor(s) {
  toSluice(s);
  G.act(s, 'stairs', null, 0);
}

// counts are honest numbers the cover prints
eq('rooms', G.COUNTS.rooms, 1);
eq('locks', G.COUNTS.locks, 3);
eq('clues', G.COUNTS.clues, 14);
eq('dilemmas', G.COUNTS.dilemmas, 4);
eq('endings', G.COUNTS.endings, 4);
eq('items', G.COUNTS.items, 5);
eq('hotspots', G.COUNTS.hotspots, 18);

// desk gives crank + logbook clue, once only
let s = fresh();
G.act(s, 'desk', null, 0);
ok('crank held', s.items.crank);
eq('logbook clue', s.clues, 1);
G.act(s, 'desk', null, 0);
eq('logbook once', s.clues, 1);

// shore clusters are three separate countable clues
s = fresh();
G.act(s, 'shoreL', null, 0); G.act(s, 'shoreM', null, 0); G.act(s, 'shoreR', null, 0);
eq('shore clues', s.clues, 3);

// wrong dials crack exactly one drum and keep the cabinet shut
s = fresh(); G.act(s, 'desk', null, 0); setDials(s, [1, 1, 1]);
G.act(s, 'cabinetTry', null, 0);
eq('wrong dials cost', s.drumsLost, 1);
ok('cabinet still shut', !s.cabinetOpen);

// right dials open lock 1 free with both items
s = fresh(); toCabinet(s);
ok('cabinet open', s.cabinetOpen);
ok('brass key', s.items['brass key']);
ok('valve wheel', s.items['valve wheel']);
eq('cabinet free', s.drumsLost, 0);

// pry shortcut costs one drum; needs the crank first
s = fresh(); G.act(s, 'pryCabinet', null, 0);
ok('pry needs crank', !s.cabinetOpen);
G.act(s, 'desk', null, 0); G.act(s, 'pryCabinet', null, 0);
ok('pry opens', s.cabinetOpen);
eq('pry costs', s.drumsLost, 1);

// keypad is dead before the brass key
s = fresh(); G.act(s, 'pin', 2, 0);
eq('pin dead early', s.pin.length, 0);

// wrong pin cracks one drum; right pin drains free
s = fresh(); toCabinet(s);
[9, 9, 9, 9].forEach((d) => G.act(s, 'pin', d, 0));
eq('wrong pin costs', s.drumsLost, 1);
ok('sluice still shut', !s.sluiceOpen);
G.PIN_CODE.forEach((d) => G.act(s, 'pin', d, 0));
ok('sluice open', s.sluiceOpen);
eq('sluice total cost', s.drumsLost, 1);

// force shortcut costs one drum; needs the valve wheel
s = fresh(); G.act(s, 'forceSluice', null, 0);
ok('force needs wheel', !s.sluiceOpen);
toCabinet(s); G.act(s, 'forceSluice', null, 0);
ok('force opens', s.sluiceOpen);
eq('force costs', s.drumsLost, 1);

// stairs refuse while flooded, give the door key once drained
s = fresh(); G.act(s, 'stairs', null, 0);
ok('no key flooded', !s.items['door key']);
toSluice(s); G.act(s, 'stairs', null, 0);
ok('door key', s.items['door key']);

// door refuses without the key
s = fresh(); G.act(s, 'door', null, 0);
ok('door locked early', !s.escaped);

// turning in the beam costs one drum but still escapes (grade B)
s = fresh(); toDoor(s); G.act(s, 'door', null, 0);
ok('beam escape', s.escaped);
eq('beam cost', s.drumsLost, 1);
eq('grade B', G.grade(s), 'B');

// shuttered lens escapes free (grade A); cloth comes from the hook
s = fresh(); toDoor(s);
G.act(s, 'shutter', null, 0);
ok('shutter needs cloth', !s.shuttered);
G.act(s, 'hook', null, 0); G.act(s, 'shutter', null, 0);
ok('shuttered', s.shuttered);
G.act(s, 'door', null, 0);
ok('shutter escape', s.escaped);
eq('grade A', G.grade(s), 'A');

// cutting the rope costs one drum, then the door is free
s = fresh(); toDoor(s); G.act(s, 'cutRope', null, 0);
eq('rope cost', s.drumsLost, 1);
G.act(s, 'door', null, 0);
ok('rope escape', s.escaped);
eq('rope no extra cost', s.drumsLost, 1);

// two drums lost still escapes at grade C
s = fresh(); G.act(s, 'desk', null, 0); G.act(s, 'pryCabinet', null, 0);
G.act(s, 'forceSluice', null, 0); G.act(s, 'stairs', null, 0);
G.act(s, 'hook', null, 0); G.act(s, 'shutter', null, 0); G.act(s, 'door', null, 0);
eq('grade C', G.grade(s), 'C');

// third drum lost is the DARK ending and locks input
s = fresh(); G.act(s, 'desk', null, 0);
setDials(s, [1, 1, 1]);
G.act(s, 'cabinetTry', null, 0);
G.act(s, 'cabinetTry', null, 0);
G.act(s, 'cabinetTry', null, 0);
ok('dark ending', s.dark);
eq('grade DARK', G.grade(s), 'DARK');
const stepsAtDark = s.steps;
G.act(s, 'desk', null, 0);
eq('input locked dark', s.steps, stepsAtDark);

// hints only after a 75-second stall, and they track progress
s = fresh();
ok('no hint early', !G.hintDue(s, 1000));
ok('hint after stall', G.hintDue(s, G.HINT_AFTER_MS));
ok('hint names desk', G.hint(s).includes('desk'));
toCabinet(s);
ok('hint names pillars', G.hint(s).includes('pillar'));

// full clean chain reaches 14/14 clues and grade A
s = fresh();
['desk', 'shoreL', 'shoreM', 'shoreR'].forEach((a) => G.act(s, a, null, 0));
setDials(s, G.DIAL_CODE); G.act(s, 'cabinetTry', null, 0);
['pillar1', 'pillar2', 'pillar3', 'pillar4'].forEach((a) => G.act(s, a, null, 0));
G.PIN_CODE.forEach((d) => G.act(s, 'pin', d, 0));
['stairs', 'hook', 'bell', 'lens', 'shutter', 'door'].forEach((a) => G.act(s, a, null, 0));
eq('all clues', s.clues, 14);
ok('clean escape', s.escaped);
eq('clean grade', G.grade(s), 'A');
eq('all items held', G.ITEMS.filter((i) => s.items[i]).length, 5);

// presets are live mid-progress states with rising clue counts
const p1 = G.preset(1), p2 = G.preset(2), p3 = G.preset(3), p4 = G.preset(4);
ok('preset1 mid-dials', p1.dials[0] === 4 && p1.dials[1] === 2 && !p1.cabinetOpen);
ok('preset2 keypad live', p2.cabinetOpen && p2.pin.length === 2);
ok('preset3 at door', p3.items['door key'] && !p3.escaped);
ok('preset4 escaped', p4.escaped && G.grade(p4) === 'A');
ok('preset clues rise', p1.clues < p2.clues && p2.clues < p3.clues && p3.clues <= p4.clues);
eq('preset4 clues', p4.clues, 14);

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
