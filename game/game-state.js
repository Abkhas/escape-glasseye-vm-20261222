// THE DROWNING BELL — rules for one flooded lighthouse lamp room.
// SPDX-License-Identifier: MIT
// Keeper Maren Voss has locked lamp-tender Wren in the lamp room as the
// tide climbs the rock. Nothing on screen states an answer: the winch
// dials want the lit cottage windows across the bay, counted cluster by
// cluster through the great window; the sluice keypad wants the tide
// marks notched on four pillars; the iron door wants its key turned
// while the lens beam is shuttered, or the beam's heat cracks an oil
// drum. Every shortcut has its price printed before you pay it: pry the
// cabinet, force the sluice, cut the counterweight rope, or turn the
// key in the beam — each costs 1 of 3 oil drums. A wrong dial commit or
// wrong keypad code sends a surge through the floor and cracks a drum
// too. Lose all three and the lamp dies with you inside. Hints come
// only after a 75-second stall, never on tap.
(function (root) {
  'use strict';

  var DIAL_CODE = [4, 2, 6];
  var PIN_CODE = [2, 5, 1, 3];
  var HINT_AFTER_MS = 75000;
  var ITEMS = ['crank', 'brass key', 'valve wheel', 'shutter cloth', 'door key'];
  var COUNTS = { rooms: 1, locks: 3, clues: 14, dilemmas: 4, endings: 4, items: 5, hotspots: 18 };

  function newGame() {
    return {
      steps: 0, clues: 0, drumsLost: 0, escaped: false, dark: false,
      seen: {}, items: {}, dials: [0, 0, 0], pin: [],
      cabinetOpen: false, sluiceOpen: false, shuttered: false, ropeCut: false,
      lastProgressAt: 0,
      log: 'Maren Voss turned the key. The tide is climbing the rock.',
      dilemma: null
    };
  }

  function clue(s, id) {
    if (s.seen[id]) return false;
    s.seen[id] = true; s.clues += 1; return true;
  }
  function give(s, item) { s.items[item] = true; }
  function progress(s, now) { s.lastProgressAt = now || 0; }

  function loseDrum(s, why) {
    s.drumsLost += 1;
    if (s.drumsLost >= 3) {
      s.dark = true;
      s.log = why + ' The last drum splits — the lamp dies. Dark water, dark room.';
    } else {
      s.log = why + ' An oil drum cracks: ' + (3 - s.drumsLost) + ' of 3 left.';
    }
  }

  function grade(s) {
    if (s.dark) return 'DARK';
    if (!s.escaped) return null;
    return ['A', 'B', 'C'][Math.min(2, s.drumsLost)];
  }

  function act(s, action, arg, now) {
    if (s.escaped || s.dark) return s;
    s.steps += 1;
    s.dilemma = null;
    switch (action) {
      case 'desk':
        if (clue(s, 'logbook')) {
          give(s, 'crank'); progress(s, now);
          s.log = 'Logbook: "Winch answers the shore. Sluice answers the pillars." Crank taken.';
        } else s.log = 'Maren\'s logbook. The last page is only tide times.';
        break;
      case 'shoreL':
        if (clue(s, 'winL')) { progress(s, now); s.log = 'Left shore: count the lit cottage windows. Four burn steady.'; }
        else s.log = 'Left shore windows still burn. Count them again if unsure.';
        break;
      case 'shoreM':
        if (clue(s, 'winM')) { progress(s, now); s.log = 'Middle shore: two lit windows, one above the other.'; }
        else s.log = 'Middle shore: a pair of lit windows.';
        break;
      case 'shoreR':
        if (clue(s, 'winR')) { progress(s, now); s.log = 'Right shore: six lit windows along the harbour wall.'; }
        else s.log = 'Right shore windows glitter on the harbour wall.';
        break;
      case 'dial':
        if (s.cabinetOpen) { s.log = 'The winch cabinet stands open.'; break; }
        s.dials[arg] = (s.dials[arg] + 1) % 10;
        s.log = 'Winch dial ' + (arg + 1) + ' clicks to ' + s.dials[arg] + '.';
        break;
      case 'cabinetTry': {
        if (s.cabinetOpen) { s.log = 'Inside: an empty hook. Brass key and valve wheel already taken.'; break; }
        var ok = s.dials.every(function (d, i) { return d === DIAL_CODE[i]; });
        if (ok) {
          s.cabinetOpen = true; clue(s, 'cabinet');
          give(s, 'brass key'); give(s, 'valve wheel'); progress(s, now);
          s.log = 'The winch sighs open: brass key and valve wheel inside. Lock 1 of 3.';
        } else {
          loseDrum(s, 'Wrong dials — the winch kicks and a surge slaps the floor.');
        }
        break;
      }
      case 'pryCabinet':
        if (s.cabinetOpen) { s.log = 'Already open. No need to break anything else.'; break; }
        if (!s.items.crank) { s.log = 'Pry it with what? Bare hands will not move Maren\'s winch.'; break; }
        s.cabinetOpen = true; clue(s, 'cabinet');
        give(s, 'brass key'); give(s, 'valve wheel'); progress(s, now);
        loseDrum(s, 'The crank pries the cabinet — and splits a drum seam doing it.');
        if (!s.dark) s.log += ' Brass key and valve wheel taken. Lock 1 of 3.';
        break;
      case 'pillar1': case 'pillar2': case 'pillar3': case 'pillar4': {
        var n = Number(action.slice(-1));
        if (clue(s, 'pillar' + n)) {
          progress(s, now);
          s.log = 'Pillar ' + n + ': ' + PIN_CODE[n - 1] + ' tide-mark notches, cut deep.';
        } else s.log = 'Pillar ' + n + ' notches. Count them again if unsure.';
        break;
      }
      case 'pin':
        if (s.sluiceOpen) { s.log = 'The sluice stands open; the stairwell is drained.'; break; }
        if (!s.items['brass key']) { s.log = 'The sluice keypad is dead until the brass key wakes it.'; break; }
        s.pin.push(arg);
        s.log = 'Sluice keypad: ' + s.pin.join(' ') + ' …';
        if (s.pin.length === 4) {
          var pinOk = s.pin.every(function (d, i) { return d === PIN_CODE[i]; });
          s.pin = [];
          if (pinOk) {
            s.sluiceOpen = true; clue(s, 'sluice'); progress(s, now);
            s.log = 'The sluice groans open and the stairwell drains. Lock 2 of 3.';
          } else {
            loseDrum(s, 'Wrong code — the sluice backfires a surge through the floor.');
          }
        }
        break;
      case 'forceSluice':
        if (s.sluiceOpen) { s.log = 'Already drained. Save your strength for the door.'; break; }
        if (!s.items['valve wheel']) { s.log = 'Force it how? The valve stem has no wheel.'; break; }
        s.sluiceOpen = true; clue(s, 'sluice'); progress(s, now);
        loseDrum(s, 'You wrench the valve past its stop — a drum seam splits.');
        if (!s.dark) s.log += ' Stairwell drained. Lock 2 of 3.';
        break;
      case 'stairs':
        if (!s.sluiceOpen) { s.log = 'Black water fills the stairwell. Drain it first.'; break; }
        if (clue(s, 'doorKey')) {
          give(s, 'door key'); progress(s, now);
          s.log = 'Below the waterline: the iron door key, cold as a fish. Taken.';
        } else s.log = 'Wet steps, weed, nothing else down here.';
        break;
      case 'hook':
        if (clue(s, 'cloth')) {
          give(s, 'shutter cloth'); progress(s, now);
          s.log = 'The lens shutter cloth hangs on its hook. Taken.';
        } else s.log = 'An empty hook, still swinging.';
        break;
      case 'bell':
        if (clue(s, 'bell')) {
          progress(s, now);
          s.log = 'Bell plate: "NO KEY TURNS IN THE BEAM. SHUTTER THE LENS, OR PAY IN OIL."';
        } else s.log = 'The drowning bell. It tolls when the tide takes the rock.';
        break;
      case 'lens':
        if (clue(s, 'beam')) {
          progress(s, now);
          s.log = 'The beam sweeps the door every turn. Its heat would crack a drum.';
        } else s.log = 'The great lens turns, patient as a lighthouse should.';
        break;
      case 'shutter':
        if (!s.items['shutter cloth']) { s.log = 'Shutter the lens with what? The cloth hangs on its hook.'; break; }
        if (s.shuttered) { s.log = 'The lens is already shuttered. The room holds its breath.'; break; }
        s.shuttered = true; progress(s, now);
        s.log = 'You drape the shutter cloth. The beam dies to an ember. Now — the door.';
        break;
      case 'cutRope':
        if (s.ropeCut) { s.log = 'The counterweight already lies in the foam below.'; break; }
        s.ropeCut = true; progress(s, now);
        loseDrum(s, 'You cut the counterweight rope; it smashes a drum on its fall.');
        if (!s.dark) s.log += ' But the door bolt hangs slack — no beam price.';
        break;
      case 'door':
        if (!s.items['door key']) { s.log = 'Iron door, Maren\'s lock. The key sleeps below the waterline.'; break; }
        if (!s.shuttered && !s.ropeCut) {
          loseDrum(s, 'You turn the key in the beam — its heat cracks a drum.');
          if (s.dark) break;
        }
        s.escaped = true; progress(s, now);
        s.log = 'The iron door swings wide. Dawn, gulls, and Maren\'s boat below.';
        break;
      case 'drums':
        s.log = 'Oil drums: ' + (3 - s.drumsLost) + ' of 3 whole. The lamp drinks from these.';
        break;
      case 'tide':
        s.log = 'The tide gauge climbs. Every wrong answer lets the sea in faster.';
        break;
      default:
        s.log = 'Nothing answers your hand there.';
    }
    return s;
  }

  function hintDue(s, now) {
    return !s.escaped && !s.dark && (now - s.lastProgressAt) >= HINT_AFTER_MS;
  }

  function hint(s) {
    if (!s.seen.logbook) return 'Hint: Maren\'s desk first — her logbook names what answers what.';
    if (!s.cabinetOpen) return 'Hint: count lit windows left, middle, right — set the winch dials so.';
    if (!s.sluiceOpen) return 'Hint: pillar notches, left to right, are the sluice keypad code.';
    if (!s.items['door key']) return 'Hint: the drained stairwell keeps the iron door key.';
    if (!s.shuttered && !s.ropeCut) return 'Hint: shutter the lens with the cloth before turning the key.';
    return 'Hint: the door, Wren. Turn the key and take the boat.';
  }

  function preset(n) {
    var s = newGame();
    function a(action, arg) { act(s, action, arg, 0); }
    a('desk'); a('shoreL'); a('shoreM'); a('shoreR');
    if (n === 1) {
      s.dials = [4, 2, 0];
      s.dilemma = 'pry';
      s.log = 'Two dials set from the shore. The right cluster still glitters — count it.';
      return s;
    }
    s.dials = [4, 2, 6]; a('cabinetTry');
    a('pillar1'); a('pillar2'); a('pillar3'); a('pillar4');
    if (n === 2) {
      a('pin', 2); a('pin', 5);
      s.dilemma = 'force';
      s.log = 'Cabinet open, keypad awake: two digits in, four pillars counted.';
      return s;
    }
    [2, 5, 1, 3].forEach(function (d) { a('pin', d); });
    a('stairs'); a('hook'); a('bell'); a('lens');
    if (n === 3) {
      s.dilemma = 'beam';
      s.log = 'Door key in hand. The beam sweeps the iron door — shutter, cut, or pay.';
      return s;
    }
    a('shutter'); a('door');
    return s;
  }

  var api = {
    newGame: newGame, act: act, grade: grade, hint: hint, hintDue: hintDue,
    preset: preset, COUNTS: COUNTS, ITEMS: ITEMS,
    DIAL_CODE: DIAL_CODE, PIN_CODE: PIN_CODE, HINT_AFTER_MS: HINT_AFTER_MS
  };
  root.DrowningBell = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
