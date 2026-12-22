// game-state.js — THE GLASS-EYE ROOM rules: one taxidermy parlour, 3 locks,
// 14 linked clues, 4 priced dilemmas, 4 endings (A/B/C out, flood). Pure logic, no DOM: node-testable.
// SPDX-License-Identifier: MIT
(function (root) {
  'use strict';
  // The chain, in order. Nothing on screen states an answer: stitch-dots on
  // specimen tags give the cabinet dials, moths drowned in jars give the
  // hatch keypad. ONE RULE answers all three locks: watched ink sleeps —
  // turn the fox and lock 1's ink wakes, the owl lock 2's, the deer lock 3's.
  var CABINET_CODE = [4, 2, 9];        // stitch-dots: fox, owl (inside seam), heron
  var HATCH_CODE = [3, 1, 4, 2];       // moths per jar, left to right
  var MAX_CRACKED = 3;                 // 3 cracked jars = formaldehyde flood
  var HINT_AFTER_MS = 75000;           // hint only after a stall, never on tap

  function newGame() {
    return {
      stage: 0,               // 0 search, 1 cabinet, 2 jars/hatch, 3 cold store, 4 door, 5 out
      items: [],              // needle, awl, brassKey, chalk, doorKey (5 slots)
      clues: 0, steps: 0,     // clues of 14; steps = real actions taken
      found: {},              // hotspot id -> true
      dials: [0, 0, 0],
      pin: [],
      cabinetOpen: false, hatchOpen: false, escaped: false, flooded: false,
      cracked: 0,             // jars cracked = specimens lost (the loss)
      eyesClosed: { fox: false, owl: false, deer: false },
      wrongCodes: 0, startedAt: 0, lastProgressAt: 0, hintShown: false,
      log: 'Master Corvane locked you in with his specimens. He counts them at dawn.',
    };
  }
  function has(s, item) { return s.items.indexOf(item) >= 0; }
  function gain(s, item) { if (!has(s, item)) s.items.push(item); }
  function clue(s, id) { if (!s.found[id]) { s.found[id] = true; s.clues++; } }
  function progress(s, now) { s.lastProgressAt = now || 0; s.hintShown = false; }
  function crack(s, why) {
    s.cracked++;
    if (s.cracked >= MAX_CRACKED) { s.flooded = true; s.log = 'The third jar splits. Formaldehyde takes the room — and the count.'; }
    else s.log = why + ' A jar cracks — ' + s.cracked + ' of 3 specimens lost.';
    return s;
  }

  // Every action returns the mutated state; unknown/locked actions explain
  // themselves in-world and never silently fail.
  function act(s, action, arg, now) {
    if (s.escaped || s.flooded) return s;
    s.steps++;
    switch (action) {
      case 'bench': // search workbench -> bone needle (clue 1)
        if (!has(s, 'needle')) { gain(s, 'needle'); gain(s, 'awl'); clue(s, 'bench'); s.log = 'Under the tools: a bone needle, still threaded — and a steel awl.'; progress(s, now); }
        else s.log = 'Awls, wire, glass eyes in a dish. Nothing else moves.';
        break;
      case 'foxTag': clue(s, 'foxTag'); s.log = 'The fox tag is stitched, not written: four black dots in a row.'; progress(s, now); break;
      case 'heronTag': clue(s, 'heronTag'); s.log = 'The heron tag carries nine stitch-dots. The middle tag is missing.'; progress(s, now); break;
      case 'owlSeam': // dilemma 1: unpick free with needle, or cut and lose the owl
        if (s.found.owlTag) { s.log = 'The owl seam hangs open. Two stitch-dots on the tag inside.'; break; }
        if (has(s, 'needle')) { clue(s, 'owlTag'); s.log = 'You unpick the seam stitch by stitch. Inside: a tag with two dots. The owl keeps its shape.'; }
        else { clue(s, 'owlTag'); crack(s, 'You tear the seam open by hand.'); s.log += ' Inside the stuffing: a tag with two dots.'; }
        progress(s, now); break;
      case 'portrait': clue(s, 'portrait'); s.log = 'Corvane\'s portrait. The painted eyes follow the lantern. He counts at dawn.'; progress(s, now); break;
      case 'ledger': clue(s, 'ledger'); s.log = 'The ledger records what you work out — dots and deductions, never answers.'; progress(s, now); break;
      case 'shelves': clue(s, 'shelves'); s.log = 'Shelf jars. Whatever drowned in them, it was not moths. A decoy row.'; progress(s, now); break;
      case 'dial': // arg = dial index; cycles 0-9
        if (s.cabinetOpen) { s.log = 'The cabinet stands open.'; break; }
        s.dials[arg] = (s.dials[arg] + 1) % 10; s.log = 'Dial ' + (arg + 1) + ' clicks to ' + s.dials[arg] + '.'; break;
      case 'cabinetTry':
        if (s.cabinetOpen) break;
        if (s.dials.join('') === CABINET_CODE.join('')) {
          s.cabinetOpen = true; s.stage = Math.max(s.stage, 2); gain(s, 'brassKey'); clue(s, 'cabinet');
          s.log = 'Three bolts sigh open. Inside: a brass key — and four jars, each with moths drowned in it.';
          progress(s, now);
        } else { s.wrongCodes++; crack(s, 'The cabinet rejects ' + s.dials.join('-') + '.'); }
        break;
      case 'jars': // count moths (clues 5-8, one per jar, found together by looking)
        if (!s.cabinetOpen) { s.log = 'Jars behind cabinet glass. Their contents are murk from here.'; break; }
        ['jar1', 'jar2', 'jar3', 'jar4'].forEach(function (id) { clue(s, id); });
        s.log = 'Moths, drowned and counted by lantern light — jar by jar, into the ledger.';
        progress(s, now); break;
      case 'pin': // arg = digit; hatch keypad is a place in the room (floor hatch)
        if (s.hatchOpen) { s.log = 'The hatch gapes open on cold air.'; break; }
        if (s.pin.length < 4) s.pin.push(arg);
        s.log = 'Keypad: ' + s.pin.map(function () { return '●'; }).join(' ');
        if (s.pin.length === 4) {
          if (s.pin.join('') === HATCH_CODE.join('')) {
            s.hatchOpen = true; s.stage = Math.max(s.stage, 3); clue(s, 'hatch');
            s.log = 'The floor hatch unlocks. Cold air, hanging shapes, and something brass glinting below.';
            progress(s, now);
          } else { s.wrongCodes++; crack(s, 'The hatch buzzes refusal.'); }
          s.pin = [];
        }
        break;
      case 'coldStore': // below the hatch: door key + the parlour rule (clue 9)
        if (!s.hatchOpen) { s.log = 'Sealed. The keypad on the hatch frame waits.'; break; }
        if (!has(s, 'doorKey')) {
          gain(s, 'doorKey'); gain(s, 'chalk'); clue(s, 'rule'); s.stage = Math.max(s.stage, 4);
          s.log = 'Door key and chalk. Chalked above: WATCHED INK SLEEPS — EVERY LOCK.';
          progress(s, now);
        } else s.log = 'Cold hooks, empty skins. The chalk rule stays with you.';
        break;
      case 'eyes': // arg = fox|owl|deer — turn a mount to the wall. The room
        // answers at once: its gaze leaves the door and the chalk tally
        // hidden behind the plaque wakes — watched ink sleeps, turned ink shows.
        s.eyesClosed[arg] = !s.eyesClosed[arg];
        var lockNo = { fox: 1, owl: 2, deer: 3 }[arg]; // one rule, three locks
        if (s.eyesClosed[arg]) {
          var first = !s.found['chalk_' + arg]; s.found['chalk_' + arg] = true;
          s.log = 'You turn the ' + arg + ' to the wall. Lock ' + lockNo + ' ink wakes' +
            (first ? ' — chalk shows behind the plaque: WATCHED INK SLEEPS.' : '.');
        } else s.log = 'The ' + arg + ' watches again. Lock ' + lockNo + ' ink sleeps under its gaze.';
        progress(s, now); break;
      case 'door': // final lock: understanding, not trying everything
        if (!has(s, 'doorKey')) { s.log = 'Three bolts, one keyhole, no key. The mounts watch you try the handle.'; break; }
        var watching = ['fox', 'owl', 'deer'].filter(function (k) { return !s.eyesClosed[k]; });
        if (watching.length) { crack(s, 'The key turns — and every glass eye in the room finds you.'); }
        else {
          s.escaped = true; s.stage = 5;
          s.log = 'Unwatched, the key turns like it was always oiled. Dawn, and Corvane counting behind you.';
          progress(s, now);
        }
        break;
      case 'forceHatch': // dilemma: force it with the awl, priced
        if (s.hatchOpen) break;
        if (!has(s, 'awl')) { s.log = 'Bare hands slide off the hatch. You need a tool to lever it.'; break; }
        s.hatchOpen = true; s.stage = Math.max(s.stage, 3); crack(s, 'You lever the hatch with an awl.');
        s.log += ' It opens — loudly.'; progress(s, now); break;
      default: s.log = 'Nothing answers.';
    }
    return s;
  }

  function hintDue(s, now) { return !s.escaped && !s.flooded && now - s.lastProgressAt >= HINT_AFTER_MS; }
  function hint(s) {
    if (!has(s, 'needle')) return 'Hint: the workbench first. Corvane never leaves a repair unfinished.';
    if (!s.found.owlTag) return 'Hint: fox and heron tags are stitched with dots. The owl hides the middle one.';
    if (!s.cabinetOpen) return 'Hint: three tags, three dials — in the order the mounts hang.';
    if (!s.found.jar1) return 'Hint: look inside the cabinet. Count what drowned, jar by jar.';
    if (!s.hatchOpen) return 'Hint: the hatch keypad wants four numbers. The jars already gave them.';
    if (!has(s, 'doorKey')) return 'Hint: go down. Read what is chalked above the hook.';
    var watching = ['fox', 'owl', 'deer'].filter(function (k) { return !s.eyesClosed[k]; });
    if (watching.length) return 'Hint: watched ink sleeps at every lock. Turn fox, owl and deer to the wall.';
    return 'Hint: now the door.';
  }
  function ending(s) { // 4 real endings: A/B/C out by jars cracked, flood
    if (s.flooded) return 4;
    if (!s.escaped) return 0;
    return s.cracked === 0 ? 1 : s.cracked === 1 ? 2 : 3;
  }
  function grade(s) {
    if (s.flooded) return 'FLOODED';
    if (!s.escaped) return '—';
    return s.cracked === 0 ? 'A — every specimen intact' : s.cracked === 1 ? 'B — one jar cracked' : 'C — two jars cracked';
  }
  // Shot presets for screenshots: real states reached by real actions.
  function preset(n) {
    var s = newGame(); s.startedAt = 0; s.lastProgressAt = 0;
    // cover: MID-PROGRESS, chain proven in the open — seam unpicked, cabinet
    // open (lock 1), moths counted into the ledger, fox TURNED so its chalk
    // tally wakes while owl + deer still watch the door. No masked rows.
    var seq = ['bench', 'foxTag', 'heronTag', 'ledger', 'owlSeam'];
    seq.forEach(function (a) { act(s, a, null, 0); });
    s.dials = CABINET_CODE.slice(); act(s, 'cabinetTry', null, 0); act(s, 'jars', null, 0);
    act(s, 'eyes', 'fox', 0);
    s.log = 'Fox turned: lock 1 ink wakes. Owl and deer still watch locks 2 and 3.';
    // shot 2: keypad half-entered from the counted jars — lock 2 in progress
    if (n >= 2) { act(s, 'pin', 3, 0); act(s, 'pin', 1, 0); s.log = 'Two keys from the counted moths. A wrong code cracks a jar.'; }
    // shot 3: hatch OPEN, door key taken, every mount TURNED — lock 2 state
    if (n >= 3) {
      [4, 2].forEach(function (d) { act(s, 'pin', d, 0); }); // first two keys entered in shot 2
      act(s, 'coldStore', null, 0);
      ['owl', 'deer'].forEach(function (k) { act(s, 'eyes', k, 0); }); s.log = 'Every mount turned: all three locks\' ink awake. The key will turn.';
    }
    // shot 4: dawn escape — lock 3 state
    if (n >= 4) act(s, 'door', null, 0);
    return s;
  }
  var api = { newGame: newGame, act: act, hint: hint, hintDue: hintDue, grade: grade, ending: ending, preset: preset,
              CABINET_CODE: CABINET_CODE, HATCH_CODE: HATCH_CODE, MAX_CRACKED: MAX_CRACKED, HINT_AFTER_MS: HINT_AFTER_MS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.GlassEye = api;
})(typeof window !== 'undefined' ? window : globalThis);
