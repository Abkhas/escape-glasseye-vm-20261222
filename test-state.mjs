// test-state.mjs — rules tests for THE GLASS-EYE ROOM (node test-state.mjs)
// SPDX-License-Identifier: MIT
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const G = require('./game/game-state.js');
let pass = 0, fail = 0;
function eq(name, got, want) {
  if (JSON.stringify(got) === JSON.stringify(want)) { pass++; }
  else { fail++; // 14 clues total, 4 endings, steps counted
s = G.newGame(); ['portrait','ledger','shelves'].forEach(a=>G.act(s,a,null,0)); eq('side clues', s.clues, 3);
eq('ending A', G.ending(G.preset(4)), 1);
s = G.preset(4); s.cracked = 1; eq('ending B', G.ending(s), 2); s.cracked = 2; eq('ending C', G.ending(s), 3);
s = G.newGame(); s.dials=[1,1,1]; G.act(s,'cabinetTry',null,0); G.act(s,'cabinetTry',null,0); G.act(s,'cabinetTry',null,0);
eq('ending flood', G.ending(s), 4); eq('steps counted', s.steps, 3);
console.log('FAIL', name, 'got', JSON.stringify(got), 'want', JSON.stringify(want)); }
}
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
eq('preset1 clues', G.preset(1).clues, 4);
eq('preset2 cabinet open+jars', [G.preset(2).cabinetOpen, G.preset(2).clues, G.preset(2).hatchOpen], [true, 10, false]);
eq('preset3 hatch+key+turned', [G.preset(3).hatchOpen, G.preset(3).items.includes('doorKey'), G.preset(3).eyesClosed, G.preset(3).escaped, G.preset(3).clues], [true, true, {fox:true,owl:true,deer:true}, false, 12]);
eq('preset4 escaped clean', [G.preset(4).escaped, G.preset(4).cracked, G.preset(4).clues], [true, 0, 12]);
// Locked things explain, never silently succeed
s = G.newGame(); G.act(s, 'coldStore', null, 0); eq('sealed hatch no key', s.items.length, 0);
G.act(s, 'door', null, 0); eq('no key no crack', s.cracked, 0);
// Deduction board rows fill only from real clues
s = G.preset(1); eq('board cover known', [G.deductions(s).known, G.deductions(s).total], [2, 6]);
eq('board owl gap', G.deductions(s).rows[1].known, false);
s = G.preset(3); eq('board shot3 known', G.deductions(s).known, 6);
eq('board watchers turned', G.deductions(s).turned, 3);
s = G.newGame(); eq('board fresh empty', G.deductions(s).known, 0);
console.log(`test-state: ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
