// test-state.mjs — rules tests for THE GLASS-EYE ROOM (node test-state.mjs)
// SPDX-License-Identifier: MIT
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const G = require('./game/game-state.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  if (JSON.stringify(got) === JSON.stringify(want)) { pass++; }
  else { fail++; console.log('FAIL', name, 'got', JSON.stringify(got), 'want', JSON.stringify(want)); }
}
// 14 clues total, 4 endings, steps counted
let s0 = G.newGame(); ['portrait','ledger','shelves'].forEach(a=>G.act(s0,a,null,0)); eq('side clues', s0.clues, 3);
eq('ending A', G.ending(G.preset(4)), 1);
s0 = G.preset(4); s0.cracked = 1; eq('ending B', G.ending(s0), 2); s0.cracked = 2; eq('ending C', G.ending(s0), 3);
s0 = G.newGame(); s0.dials=[1,1,1]; G.act(s0,'cabinetTry',null,0); G.act(s0,'cabinetTry',null,0); G.act(s0,'cabinetTry',null,0);
eq('ending flood', G.ending(s0), 4); eq('steps counted', s0.steps, 3);
// R15 watched-ink: turning a mount before the key wakes chalk, gaze state flips
s0 = G.newGame(); G.act(s0,'eyes','fox',0);
eq('turn early allowed', s0.eyesClosed.fox, true); eq('chalk wakes', s0.found.chalk_fox, true);
eq('chalk log', s0.log.includes('WATCHED INK SLEEPS'), true);
G.act(s0,'eyes','fox',0); eq('turn back watches', s0.eyesClosed.fox, false);
eq('cover mid-progress', [G.preset(1).cabinetOpen, G.preset(1).eyesClosed.fox, G.preset(1).clues], [true, true, 10]);
// R16 one-rule spine: each mount answers its own lock, same rule x3
s0 = G.newGame(); G.act(s0,'eyes','owl',0); eq('owl wakes lock 2', s0.log.includes('Lock 2 ink wakes'), true);
G.act(s0,'eyes','deer',0); eq('deer wakes lock 3', s0.log.includes('Lock 3 ink wakes'), true);
G.act(s0,'eyes','fox',0); eq('fox wakes lock 1', s0.log.includes('Lock 1 ink wakes'), true);
G.act(s0,'eyes','owl',0); eq('owl back sleeps lock 2', s0.log.includes('Lock 2 ink sleeps'), true);
// Full clean chain: needle -> tags -> unpick -> dials -> jars -> keypad -> key -> turn mounts -> out
let s = G.newGame();
G.act(s, 'bench', null, 0); eq('needle+awl', s.items, ['needle','awl']);
G.act(s, 'foxTag', null, 0); G.act(s, 'heronTag', null, 0); G.act(s, 'owlSeam', null, 0);
eq('unpick free', s.cracked, 0); eq('clues after tags', s.clues, 4);
s.dials = [4, 2, 9]; G.act(s, 'cabinetTry', null, 0);
eq('cabinet open', s.cabinetOpen, true); eq('brass key', s.items.includes('brassKey'), true);
G.act(s, 'jars', null, 0); eq('clues after jars', s.clues, 9);
[3, 1, 4, 2].forEach(d => G.act(s, 'pin', d, 0));
eq('hatch open', s.hatchOpen, true);
G.act(s, 'coldStore', null, 0); eq('door key', s.items.includes('doorKey'), true); eq('chain clues', s.clues, 11); eq('5 items', s.items.length, 5);
G.act(s, 'door', null, 0); eq('watched key cracks jar', s.cracked, 1); eq('not out watched', s.escaped, false);
['fox', 'owl', 'deer'].forEach(k => G.act(s, 'eyes', k, 0));
G.act(s, 'door', null, 0); eq('escaped unwatched', s.escaped, true); eq('grade B', G.grade(s).startsWith('B'), true);
// Dilemma prices: tearing owl without needle costs a specimen
s = G.newGame(); G.act(s, 'owlSeam', null, 0); eq('tear costs 1', s.cracked, 1); eq('tear still yields tag', s.found.owlTag, true);
// Wrong codes crack jars; three = flood
s = G.newGame(); s.dials = [1, 1, 1];
G.act(s, 'cabinetTry', null, 0); G.act(s, 'cabinetTry', null, 0); eq('two wrong = 2 cracked', s.cracked, 2);
G.act(s, 'cabinetTry', null, 0); eq('three wrong = flooded', s.flooded, true); eq('grade flood', G.grade(s), 'FLOODED');
// Force hatch priced
s = G.newGame(); G.act(s, 'forceHatch', null, 0); eq('force needs awl', [s.hatchOpen, s.cracked], [false, 0]);
G.act(s, 'bench', null, 0); G.act(s, 'forceHatch', null, 0); eq('force opens + costs', [s.hatchOpen, s.cracked], [true, 1]);
// Hint only after stall
s = G.newGame(); s.lastProgressAt = 0;
eq('no hint early', G.hintDue(s, 5000), false); eq('hint after stall', G.hintDue(s, 75000), true);
eq('no hint at 18s', G.hintDue(s, 18000), false);
eq('hint names bench first', G.hint(s).includes('workbench'), true);
// Presets are real states
eq('preset1 clues', G.preset(1).clues, 10);
eq('preset2 cabinet open+jars', [G.preset(2).cabinetOpen, G.preset(2).clues, G.preset(2).hatchOpen], [true, 10, false]);
eq('preset3 hatch+key+turned', [G.preset(3).hatchOpen, G.preset(3).items.includes('doorKey'), G.preset(3).eyesClosed, G.preset(3).escaped, G.preset(3).clues], [true, true, {fox:true,owl:true,deer:true}, false, 12]);
eq('preset4 escaped clean', [G.preset(4).escaped, G.preset(4).cracked, G.preset(4).clues], [true, 0, 12]);
// Locked things explain, never silently succeed
s = G.newGame(); G.act(s, 'coldStore', null, 0); eq('sealed hatch no key', s.items.length, 0);
G.act(s, 'door', null, 0); eq('no key no crack', s.cracked, 0);
console.log(`test-state: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
