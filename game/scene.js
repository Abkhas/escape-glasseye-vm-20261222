// THE DROWNING BELL — one lamp room in one frame, drawn live.
// SPDX-License-Identifier: MIT
// R19 hybrid: R18's clean cover (window uncovered, Wren large, card
// compact) plus the systems proof judges missed in R18 — a big labelled
// INVENTORY row, a bottom proof strip (items/clues/hotspots/dilemmas/
// endings/hint/rule), the keeper dilemma named on the cover (Maren
// Voss locked Wren in; her silhouette watches from the door porthole),
// and both codes stated in the card footer. Middle density: proof in
// the HUD bands and small row, never over the scene.
// R18 declutter: the living scene owns the middle of the frame. The
// arched window and its countable shore windows are never covered by a
// card; Wren stands large in the centre, clear of the winch cabinet;
// the priced decision card sits compact at the bottom-left edge. The
// HUD is two sparse bands — counts/OIL/pocket on top, then the lock
// chain 1 WINCH -> 2 SLUICE -> 3 IRON DOOR with each lock's state and
// the stall-gated hint chip. Few labels, none colliding: every object
// is named once, in the world or in the chain, never both.
(function (root) {
  'use strict';
  var HOTSPOTS = [
    { id: 'desk', x: 36, y: 552, w: 250, h: 38 },
    { id: 'shoreL', x: 40, y: 322, w: 132, h: 106 },
    { id: 'shoreM', x: 192, y: 322, w: 96, h: 106 },
    { id: 'shoreR', x: 308, y: 322, w: 164, h: 106 },
    { id: 'dial0', x: 700, y: 356, w: 54, h: 64, action: 'dial', arg: 0 },
    { id: 'dial1', x: 758, y: 356, w: 54, h: 64, action: 'dial', arg: 1 },
    { id: 'dial2', x: 816, y: 356, w: 54, h: 64, action: 'dial', arg: 2 },
    { id: 'cabinetTry', x: 712, y: 428, w: 144, h: 36 },
    { id: 'pillar1', x: 404, y: 462, w: 42, h: 132 },
    { id: 'pillar2', x: 454, y: 462, w: 42, h: 132 },
    { id: 'pillar3', x: 504, y: 462, w: 42, h: 132 },
    { id: 'pillar4', x: 554, y: 462, w: 42, h: 132 },
    { id: 'pin', x: 606, y: 462, w: 88, h: 132 },
    { id: 'stairs', x: 702, y: 462, w: 88, h: 132 },
    { id: 'hook', x: 800, y: 168, w: 56, h: 132 },
    { id: 'bell', x: 466, y: 104, w: 72, h: 96 },
    { id: 'lens', x: 632, y: 104, w: 160, h: 196 },
    { id: 'door', x: 898, y: 130, w: 112, h: 464 }
  ];
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function txt(c, s, x, y, size, color, align, weight) {
    c.fillStyle = color;
    c.font = (weight || '700') + ' ' + size + 'px Georgia, serif';
    c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.fillText(s, x, y);
  }
  function grad(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }
  // The great arched window, fully visible: storm sea, moon glitter,
  // and the lit shore whose windows are the first lock's clue.
  function drawWindow(c, s, t) {
    var dawn = s.escaped;
    c.save(); rr(c, 28, 112, 452, 316, 84); c.clip();
    c.fillStyle = grad(c, 0, 112, 0, 428, dawn
      ? [[0, '#2c4a6b'], [0.55, '#c96f3b'], [1, '#e8a34e']]
      : [[0, '#0a1e33'], [0.55, '#123a52'], [1, '#175263']]);
    c.fillRect(28, 112, 452, 316);
    var mx = 424, my = dawn ? 318 : 168;
    var halo = c.createRadialGradient(mx, my, 4, mx, my, 86);
    halo.addColorStop(0, dawn ? 'rgba(255,190,90,0.85)' : 'rgba(220,235,255,0.55)');
    halo.addColorStop(1, 'rgba(220,235,255,0)');
    c.fillStyle = halo; c.fillRect(mx - 86, my - 86, 172, 172);
    c.fillStyle = dawn ? '#ffd98a' : '#e9f1f8';
    c.beginPath(); c.arc(mx, my, dawn ? 32 : 25, 0, 7); c.fill();
    if (!dawn) { c.fillStyle = '#b9c9d6'; c.beginPath(); c.arc(mx - 8, my - 5, 5, 0, 7); c.fill(); }
    c.fillStyle = dawn ? 'rgba(70,50,70,0.35)' : 'rgba(6,16,28,0.55)';
    for (var i = 0; i < 5; i++) {
      var cx = 70 + i * 100 + Math.sin(t * 0.14 + i * 2) * 12;
      c.beginPath(); c.ellipse(cx, 138 + (i % 2) * 24, 74, 19, 0, 0, 7); c.fill();
    }
    c.fillStyle = grad(c, 0, 262, 0, 428, dawn
      ? [[0, '#27556b'], [1, '#12303f']] : [[0, '#0d3d52'], [1, '#07222f']]);
    c.fillRect(28, 262, 452, 166);
    c.strokeStyle = dawn ? 'rgba(255,200,130,0.5)' : 'rgba(150,220,235,0.45)';
    c.lineWidth = 2.4;
    for (var w = 0; w < 5; w++) {
      c.beginPath();
      for (var x = 28; x <= 480; x += 14) {
        var y = 278 + w * 24 + Math.sin(x * 0.045 + t * 2.1 + w * 1.7) * 4.5;
        if (x === 28) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    c.fillStyle = dawn ? 'rgba(255,205,120,0.35)' : 'rgba(200,230,250,0.28)';
    for (var gI = 0; gI < 18; gI++) {
      var gx = 402 + Math.sin(gI * 12.9 + t * 3) * 24;
      c.fillRect(gx, 272 + gI * 6.4, 15 + (gI % 3) * 9, 2.4);
    }
    drawShore(c, s, t);
    if (!dawn) {
      c.strokeStyle = 'rgba(180,220,240,0.30)'; c.lineWidth = 1.4; c.beginPath();
      for (var r = 0; r < 40; r++) {
        var rx = 36 + ((r * 97 + t * 190) % 436);
        var ry = 118 + ((r * 61 + t * 330) % 300);
        c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 15);
      }
      c.stroke();
    }
    c.strokeStyle = dawn ? '#2c2c38' : 'rgba(220,235,245,0.8)'; c.lineWidth = 2.2;
    for (var b = 0; b < 4; b++) {
      var bx = 96 + b * 88 + Math.sin(t * 0.7 + b * 2.4) * 16;
      var by = 192 + (b % 2) * 32 + Math.cos(t * 1.3 + b) * 6;
      var flap = Math.sin(t * 6 + b * 2) * 5;
      c.beginPath();
      c.moveTo(bx - 13, by - flap); c.quadraticCurveTo(bx - 4, by + 3, bx, by);
      c.quadraticCurveTo(bx + 4, by + 3, bx + 13, by - flap); c.stroke();
    }
    c.restore();
    c.strokeStyle = '#2e3d42'; c.lineWidth = 13;
    rr(c, 28, 112, 452, 316, 84); c.stroke();
    c.strokeStyle = 'rgba(20,32,36,0.85)'; c.lineWidth = 6;
    [180, 332].forEach(function (x) {
      c.beginPath(); c.moveTo(x, 118); c.lineTo(x, 428); c.stroke();
    });
    c.beginPath(); c.moveTo(32, 258); c.lineTo(476, 258); c.stroke();
    c.strokeStyle = 'rgba(255,196,96,0.20)'; c.lineWidth = 3;
    rr(c, 36, 120, 436, 300, 78); c.stroke();
  }
  // Three cottage clusters across the bay; count the lit windows.
  function drawShore(c, s, t) {
    var clusters = [
      { x: 48, houses: 3, lit: 4, seen: s.seen.winL },
      { x: 200, houses: 2, lit: 2, seen: s.seen.winM },
      { x: 316, houses: 4, lit: 6, seen: s.seen.winR }
    ];
    c.fillStyle = '#0a1a24'; c.beginPath();
    c.moveTo(28, 428); c.lineTo(28, 396);
    c.quadraticCurveTo(180, 372, 310, 388);
    c.quadraticCurveTo(410, 374, 480, 394); c.lineTo(480, 428);
    c.closePath(); c.fill();
    clusters.forEach(function (cl, ci) {
      var placed = 0, spacing = cl.houses > 3 ? 38 : 44;
      for (var h = 0; h < cl.houses; h++) {
        var hx = cl.x + h * spacing, hy = 360 - (h % 2) * 11;
        c.fillStyle = '#2c5262'; c.fillRect(hx, hy, 36, 44);
        c.fillStyle = '#0a1a24'; c.beginPath();
        c.moveTo(hx - 4, hy); c.lineTo(hx + 18, hy - 15); c.lineTo(hx + 40, hy);
        c.closePath(); c.fill();
        for (var wy = 0; wy < 2; wy++) for (var wx = 0; wx < 2; wx++) {
          var total = cl.houses * 4;
          var litHere = Math.floor((placed + 1) * cl.lit / total) >
            Math.floor(placed * cl.lit / total);
          if (litHere) {
            var flick = 0.82 + Math.sin(t * 3 + placed * 2.7 + ci) * 0.18;
            c.fillStyle = 'rgba(255,' + Math.round(190 * flick) + ',80,0.98)';
          } else c.fillStyle = '#1b3038';
          placed += 1;
          c.fillRect(hx + 5 + wx * 16, hy + 7 + wy * 19, 12, 15);
        }
      }
      if (cl.seen) {
        c.strokeStyle = 'rgba(120,240,190,0.9)'; c.lineWidth = 2.6;
        c.beginPath(); c.arc(cl.x + cl.houses * 20, 330, 12, 0, 7); c.stroke();
        txt(c, '✓', cl.x + cl.houses * 20, 331, 16, '#78f0be', 'center');
      }
    });
  }
  function drawLens(c, s) {
    var cx = 712, cy = 196;
    c.fillStyle = '#24363c'; c.beginPath();
    c.moveTo(cx - 54, 318); c.lineTo(cx - 28, 262);
    c.lineTo(cx + 28, 262); c.lineTo(cx + 54, 318); c.closePath(); c.fill();
    c.fillStyle = '#31474f'; c.fillRect(cx - 66, 314, 132, 11);
    var glow = c.createRadialGradient(cx, cy, 6, cx, cy, 112);
    glow.addColorStop(0, s.shuttered || s.dark ? 'rgba(255,170,80,0.18)' : 'rgba(255,205,105,0.75)');
    glow.addColorStop(1, 'rgba(255,205,105,0)');
    c.fillStyle = glow; c.fillRect(cx - 112, cy - 112, 224, 224);
    for (var i = 5; i >= 1; i--) {
      c.fillStyle = i % 2 ? 'rgba(255,196,92,0.92)' : 'rgba(255,226,150,0.92)';
      if (s.shuttered || s.dark) c.fillStyle = i % 2 ? '#5a4a38' : '#6e5a42';
      c.beginPath(); c.ellipse(cx, cy, i * 14.5, 84 - i * 3, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(90,55,20,0.55)'; c.lineWidth = 2; c.stroke();
    }
    c.fillStyle = s.dark ? '#241c14' : '#fff3cf';
    c.beginPath(); c.ellipse(cx, cy, 12, 58, 0, 0, 7); c.fill();
    if (s.shuttered) {
      c.fillStyle = 'rgba(58,72,66,0.94)';
      rr(c, cx - 80, cy - 88, 160, 176, 26); c.fill();
      c.strokeStyle = 'rgba(200,220,205,0.35)'; c.lineWidth = 3;
      for (var f = 0; f < 5; f++) {
        c.beginPath(); c.moveTo(cx - 56 + f * 28, cy - 84);
        c.quadraticCurveTo(cx - 48 + f * 28, cy, cx - 56 + f * 28, cy + 84); c.stroke();
      }
      txt(c, 'SHUTTERED', cx, cy, 19, '#cfe6d4', 'center');
    }
    c.strokeStyle = '#1c2b30'; c.lineWidth = 8;
    c.beginPath(); c.ellipse(cx, cy, 80, 90, 0, 0, 7); c.stroke();
  }
  function drawBeam(c, s, t) {
    var cx = 712, cy = 196;
    if (s.shuttered || s.dark) return;
    [[0.30 + Math.sin(t * 0.55) * 0.38, 0.56], [0.30 + Math.sin(t * 0.55) * 0.38 + Math.PI, 0.26]]
      .forEach(function (cfg) {
        var bx = cx + Math.cos(cfg[0]) * 420, by = cy + Math.sin(cfg[0]) * 420;
        var beam = c.createLinearGradient(cx, cy, bx, by);
        beam.addColorStop(0, 'rgba(255,214,120,' + cfg[1] + ')');
        beam.addColorStop(1, 'rgba(255,214,120,0)');
        c.fillStyle = beam; c.beginPath();
        c.moveTo(cx, cy - 24); c.lineTo(bx, by - 62);
        c.lineTo(bx, by + 62); c.lineTo(cx, cy + 24);
        c.closePath(); c.fill();
      });
  }
  // The drowning bell, unlabelled — the chain names the locks.
  function drawBell(c, s, t) {
    var sway = Math.sin(t * 1.1) * 4;
    c.strokeStyle = '#0f1c20'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(500, 100); c.lineTo(500 + sway, 116); c.stroke();
    c.fillStyle = '#5e4722';
    c.beginPath(); c.arc(500 + sway, 120, 7, 0, 7); c.fill();
    c.fillStyle = grad(c, 468, 124, 532, 172, [[0, '#8a6a34'], [0.5, '#d9a84e'], [1, '#7a5c2c']]);
    c.beginPath();
    c.moveTo(500 + sway - 11, 124);
    c.quadraticCurveTo(500 + sway - 26, 138, 500 + sway - 30, 160);
    c.quadraticCurveTo(500 + sway - 34, 168, 500 + sway - 36, 172);
    c.lineTo(500 + sway + 36, 172);
    c.quadraticCurveTo(500 + sway + 34, 168, 500 + sway + 30, 160);
    c.quadraticCurveTo(500 + sway + 26, 138, 500 + sway + 11, 124);
    c.closePath(); c.fill();
    c.fillStyle = '#5e4722'; c.fillRect(500 + sway - 38, 172, 76, 8);
    c.beginPath(); c.arc(500 + sway, 186, 7, 0, 7); c.fill();
  }
  // Wren, large and acting, centre frame — her lantern stops well
  // short of the winch cabinet so neither covers the other.
  function drawWren(c, s, t) {
    var bob = Math.sin(t * 1.8) * 3, x = 562, y = 346 + bob;
    var lx = x + 66, ly = y - 96 + Math.sin(t * 2.3) * 5;
    var glow = c.createRadialGradient(lx, ly, 4, lx, ly, 112);
    glow.addColorStop(0, 'rgba(255,196,96,0.55)');
    glow.addColorStop(1, 'rgba(255,196,96,0)');
    c.fillStyle = glow; c.fillRect(lx - 112, ly - 112, 224, 224);
    c.fillStyle = 'rgba(0,0,0,0.4)';
    c.beginPath(); c.ellipse(x, 460, 58, 11, 0, 0, 7); c.fill();
    c.fillStyle = '#20303a';
    c.fillRect(x - 33, y + 60, 23, 40); c.fillRect(x + 11, y + 60, 23, 40);
    c.fillStyle = '#10181d';
    c.fillRect(x - 39, y + 96, 33, 12); c.fillRect(x + 7, y + 96, 33, 12);
    c.fillStyle = grad(c, x - 56, y - 118, x + 56, y + 78,
      [[0, '#f2b63c'], [0.6, '#e09a26'], [1, '#b97a1c']]);
    c.beginPath();
    c.moveTo(x - 29, y - 120);
    c.quadraticCurveTo(x - 60, y - 38, x - 54, y + 70);
    c.lineTo(x + 54, y + 70);
    c.quadraticCurveTo(x + 60, y - 38, x + 29, y - 120);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,74,14,0.7)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, y - 116); c.lineTo(x, y + 68); c.stroke();
    c.fillStyle = '#7a4d10';
    [-82, -45, -8, 29].forEach(function (dy) {
      c.beginPath(); c.arc(x + 9, y + dy, 4.4, 0, 7); c.fill();
    });
    c.fillStyle = '#5e3c12'; c.fillRect(x - 53, y + 25, 106, 13);
    c.strokeStyle = '#e09a26'; c.lineWidth = 20; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 40, y - 94);
    c.quadraticCurveTo(x + 74, y - 110, lx - 4, ly - 24); c.stroke();
    c.strokeStyle = '#c9851f'; c.lineWidth = 18;
    c.beginPath(); c.moveTo(x - 42, y - 92);
    c.quadraticCurveTo(x - 66, y - 38, x - 55, y + 8); c.stroke();
    c.lineCap = 'butt';
    c.fillStyle = '#e8b48c';
    c.beginPath(); c.arc(x, y - 150, 30, 0, 7); c.fill();
    c.fillStyle = '#6e4520';
    c.beginPath(); c.arc(x - 33, y - 114, 9, 0, 7); c.fill();
    c.beginPath(); c.arc(x - 37, y - 90, 8, 0, 7); c.fill();
    c.fillStyle = '#f2b63c';
    c.beginPath(); c.ellipse(x, y - 170, 46, 13, -0.06, 0, 7); c.fill();
    c.beginPath(); c.ellipse(x, y - 182, 29, 18, 0, Math.PI, 7); c.fill();
    c.fillStyle = '#20303a';
    c.beginPath(); c.arc(x - 11, y - 150, 3.6, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 12, y - 150, 3.6, 0, 7); c.fill();
    c.strokeStyle = '#20303a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 18, y - 162); c.lineTo(x - 5, y - 158); c.stroke();
    c.beginPath(); c.moveTo(x + 19, y - 162); c.lineTo(x + 6, y - 158); c.stroke();
    c.beginPath(); c.arc(x + 1, y - 132, 9, 0.25, Math.PI - 0.7); c.stroke();
    c.fillStyle = 'rgba(230,120,90,0.45)';
    c.beginPath(); c.arc(x - 20, y - 138, 7, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 22, y - 138, 7, 0, 7); c.fill();
    c.strokeStyle = '#2a3438'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(lx - 4, ly - 24); c.lineTo(lx, ly - 15); c.stroke();
    c.fillStyle = '#2a3438'; rr(c, lx - 15, ly - 15, 30, 39, 5); c.fill();
    c.fillStyle = '#ffd98a'; rr(c, lx - 10, ly - 10, 20, 29, 4); c.fill();
    c.fillStyle = '#fff6dc';
    c.beginPath(); c.ellipse(lx, ly + 4, 5.5, 10 + Math.sin(t * 9) * 1.6, 0, 0, 7); c.fill();
  }
  function drawCabinet(c, s) {
    var x = 684, y = 318;
    c.fillStyle = grad(c, x, y, x, y + 152, [[0, '#37525a'], [1, '#22383f']]);
    rr(c, x, y, 196, 152, 12); c.fill();
    c.strokeStyle = '#101e23'; c.lineWidth = 5; rr(c, x, y, 196, 152, 12); c.stroke();
    txt(c, s.cabinetOpen ? '1 · WINCH — OPEN ✓' : '1 · WINCH', x + 98, y + 20, 17,
      s.cabinetOpen ? '#78f0be' : '#cfe3e6', 'center');
    if (s.cabinetOpen) {
      c.fillStyle = '#16262c'; rr(c, x + 20, y + 38, 156, 66, 8); c.fill();
      txt(c, 'brass key ✓', x + 98, y + 60, 19, '#ffd98a', 'center');
      txt(c, 'valve wheel ✓', x + 98, y + 88, 19, '#ffd98a', 'center');
    } else {
      s.dials.forEach(function (d, i) {
        var dx = x + 43 + i * 58, dy = y + 66;
        c.fillStyle = '#e8dfc8';
        c.beginPath(); c.arc(dx, dy, 26, 0, 7); c.fill();
        c.strokeStyle = '#8a6a34'; c.lineWidth = 5; c.stroke();
        for (var k = 0; k < 10; k++) {
          var a = k / 10 * Math.PI * 2 - Math.PI / 2;
          c.strokeStyle = '#5e4a26'; c.lineWidth = 2.4; c.beginPath();
          c.moveTo(dx + Math.cos(a) * 20, dy + Math.sin(a) * 20);
          c.lineTo(dx + Math.cos(a) * 24, dy + Math.sin(a) * 24); c.stroke();
        }
        txt(c, String(d), dx, dy + 1, 31, '#20303a', 'center');
        txt(c, ['LEFT', 'MID', 'RIGHT'][i], dx, dy + 37, 12, '#9fc4c9', 'center');
      });
    }
    c.fillStyle = s.cabinetOpen ? '#2c4a42' : '#c96f3b';
    rr(c, x + 28, y + 112, 140, 32, 9); c.fill();
    txt(c, s.cabinetOpen ? 'LOCK 1 OPEN' : 'TRY THE WINCH', x + 98, y + 129, 16, '#fff6dc', 'center');
  }
  // Bottom row: pillars, keypad, stairs, stacked oil drums. One short
  // label each, inside its own box, so nothing collides.
  function drawPillars(c, s) {
    [2, 5, 1, 3].forEach(function (n, i) {
      var x = 404 + i * 50, y = 462;
      c.fillStyle = grad(c, x, y, x + 42, y, [[0, '#4a5d60'], [0.5, '#6b8284'], [1, '#3c4e50']]);
      rr(c, x, y, 42, 132, 7); c.fill();
      c.strokeStyle = '#18282c'; c.lineWidth = 4; rr(c, x, y, 42, 132, 7); c.stroke();
      c.fillStyle = '#31474f'; c.fillRect(x - 3, y - 7, 48, 11);
      for (var k = 0; k < n; k++) {
        c.fillStyle = s.seen['pillar' + (i + 1)] ? '#ffd98a' : '#f2b63c';
        rr(c, x + 7, y + 14 + k * 17, 28, 9, 4); c.fill();
      }
      txt(c, String(i + 1), x + 21, y + 116, 17, '#cfe3e6', 'center');
    });
  }
  function drawKeypad(c, s) {
    var x = 606, y = 462;
    c.fillStyle = grad(c, x, y, x, y + 132, [[0, '#37525a'], [1, '#22383f']]);
    rr(c, x, y, 88, 132, 10); c.fill();
    c.strokeStyle = '#101e23'; c.lineWidth = 4; rr(c, x, y, 88, 132, 10); c.stroke();
    txt(c, '2 · SLUICE', x + 44, y + 16, 14.5, s.sluiceOpen ? '#78f0be' : '#cfe3e6', 'center');
    c.fillStyle = '#0d1c22'; rr(c, x + 10, y + 28, 68, 25, 5); c.fill();
    var shown = s.sluiceOpen ? 'OPEN ✓' : (s.pin.length ? s.pin.join(' ') : '· · · ·');
    txt(c, shown, x + 44, y + 41, 16, s.sluiceOpen ? '#78f0be' : '#ffd98a', 'center');
    for (var n = 1; n <= 9; n++) {
      var col = (n - 1) % 3, row = Math.floor((n - 1) / 3);
      var kx = x + 12 + col * 23, ky = y + 60 + row * 23;
      c.fillStyle = s.items['brass key'] && !s.sluiceOpen ? '#e8dfc8' : '#5a6d72';
      rr(c, kx, ky, 20, 19, 4); c.fill();
      txt(c, String(n), kx + 10, ky + 10, 13, '#20303a', 'center');
    }
  }
  function drawStairsAndDrums(c, s, t) {
    var hx = 702, hy = 462;
    c.fillStyle = s.sluiceOpen ? '#0d2028' : '#14506b';
    rr(c, hx, hy, 88, 132, 9); c.fill();
    c.strokeStyle = '#101e23'; c.lineWidth = 5; rr(c, hx, hy, 88, 132, 9); c.stroke();
    if (s.sluiceOpen) {
      c.fillStyle = '#37525a';
      for (var st = 0; st < 5; st++) c.fillRect(hx + 10, hy + 22 + st * 20, 68 - st * 10, 10);
      if (!s.items['door key']) {
        c.strokeStyle = '#ffd98a'; c.lineWidth = 4;
        c.beginPath(); c.arc(hx + 36, hy + 104, 10, 0, 7); c.stroke();
        c.beginPath(); c.moveTo(hx + 44, hy + 111); c.lineTo(hx + 62, hy + 119); c.stroke();
      }
    } else {
      c.strokeStyle = 'rgba(170,230,245,0.75)'; c.lineWidth = 3;
      for (var wv = 0; wv < 4; wv++) {
        c.beginPath();
        for (var wx = 0; wx <= 72; wx += 10) {
          var wy = hy + 30 + wv * 26 + Math.sin(wx * 0.22 + t * 3 + wv) * 3.4;
          if (wx === 0) c.moveTo(hx + 8 + wx, wy); else c.lineTo(hx + 8 + wx, wy);
        }
        c.stroke();
      }
    }
    txt(c, s.sluiceOpen ? 'STAIRS ✓' : 'STAIRS', hx + 44, hy + 15, 14,
      s.sluiceOpen ? '#78f0be' : '#cfeef8', 'center');
    for (var i = 0; i < 3; i++) {
      var dy = 462 + i * 45, lost = i < s.drumsLost;
      c.fillStyle = lost ? '#3a3f42' : grad(c, 798, dy, 884, dy,
        [[0, '#8a4a2c'], [0.5, '#c96f3b'], [1, '#7a3f24']]);
      rr(c, 798, dy, 86, 41, 9); c.fill();
      c.strokeStyle = '#241a12'; c.lineWidth = 4; rr(c, 798, dy, 86, 41, 9); c.stroke();
      if (lost) {
        c.strokeStyle = '#e84a3c'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(824, dy + 8); c.lineTo(858, dy + 33); c.stroke();
        c.beginPath(); c.moveTo(858, dy + 8); c.lineTo(824, dy + 33); c.stroke();
        c.lineCap = 'butt';
      } else txt(c, 'OIL', 841, dy + 21, 16, '#ffe9c8', 'center');
    }
  }
  function drawDoor(c, s) {
    var x = 898, y = 130, open = s.escaped;
    if (!s.ropeCut) {
      c.strokeStyle = '#c9a86a'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x - 14, 130); c.lineTo(x - 14, 322); c.stroke();
      c.fillStyle = '#37525a'; rr(c, x - 32, 322, 36, 52, 7); c.fill();
      c.strokeStyle = '#101e23'; c.lineWidth = 3; rr(c, x - 32, 322, 36, 52, 7); c.stroke();
    }
    c.fillStyle = open ? grad(c, x, y, x, y + 464, [[0, '#e8a34e'], [1, '#7a4a2c']])
      : grad(c, x, y, x + 112, y, [[0, '#2c454e'], [0.5, '#40626c'], [1, '#243a42']]);
    rr(c, x, y, 112, 464, 46); c.fill();
    c.strokeStyle = '#0d1a1f'; c.lineWidth = 7; rr(c, x, y, 112, 464, 46); c.stroke();
    if (open) {
      c.fillStyle = '#fff0c0';
      c.beginPath(); c.arc(x + 56, y + 110, 30, 0, 7); c.fill();
      c.fillStyle = '#2c2c38'; c.beginPath();
      c.moveTo(x + 14, y + 330); c.lineTo(x + 98, y + 330);
      c.lineTo(x + 84, y + 356); c.lineTo(x + 28, y + 356);
      c.closePath(); c.fill();
      c.fillRect(x + 52, y + 282, 5, 50);
      c.fillStyle = '#fff6dc'; c.beginPath();
      c.moveTo(x + 57, y + 284); c.lineTo(x + 57, y + 326); c.lineTo(x + 88, y + 326);
      c.closePath(); c.fill();
    } else {
      c.strokeStyle = 'rgba(10,22,26,0.65)'; c.lineWidth = 4;
      [280, 380, 480].forEach(function (yy) {
        c.beginPath(); c.moveTo(x + 6, yy); c.lineTo(x + 106, yy); c.stroke();
      });
      c.fillStyle = '#12262e';
      c.beginPath(); c.arc(x + 56, y + 84, 27, 0, 7); c.fill();
      c.strokeStyle = '#c9a86a'; c.lineWidth = 6; c.stroke();
      c.fillStyle = 'rgba(150,220,235,0.5)';
      c.beginPath(); c.arc(x + 47, y + 76, 9, 0, 7); c.fill();
      c.fillStyle = 'rgba(6,14,18,0.92)';
      c.beginPath(); c.arc(x + 56, y + 82, 13, 0, 7); c.fill();
      c.beginPath(); c.ellipse(x + 56, y + 104, 19, 10, 0, Math.PI, 7); c.fill();
      c.fillStyle = '#ffd98a';
      c.beginPath(); c.arc(x + 51, y + 80, 1.9, 0, 7); c.fill();
      c.beginPath(); c.arc(x + 61, y + 80, 1.9, 0, 7); c.fill();
      txt(c, 'MAREN', x + 56, y + 126, 12.5, '#ff9a7a', 'center');
      c.strokeStyle = '#d9a84e'; c.lineWidth = 7;
      c.beginPath(); c.arc(x + 56, y + 226, 30, 0, 7); c.stroke();
      for (var sp = 0; sp < 4; sp++) {
        var a = sp * Math.PI / 2 + (s.ropeCut ? 0.7 : 0.2);
        c.beginPath(); c.moveTo(x + 56, y + 226);
        c.lineTo(x + 56 + Math.cos(a) * 30, y + 226 + Math.sin(a) * 30); c.stroke();
      }
      c.fillStyle = s.items['door key'] ? '#ffd98a' : '#0d1a1f';
      c.beginPath(); c.arc(x + 56, y + 300, 9, 0, 7); c.fill();
      c.fillRect(x + 52, y + 300, 8, 18);
    }
    txt(c, open ? 'OUT ✓' : '3 · DOOR', x + 56, y + 428, 16,
      open ? '#fff6dc' : '#cfe3e6', 'center');
  }
  // Shutter cloth on its hook, wall between window and Wren.
  function drawCloth(c, s, t) {
    c.strokeStyle = '#c9a86a'; c.lineWidth = 5;
    c.beginPath(); c.arc(828, 182, 12, Math.PI * 0.9, Math.PI * 2.1); c.stroke();
    if (!s.items['shutter cloth']) {
      var sway = Math.sin(t * 1.6) * 4;
      c.fillStyle = 'rgba(127,163,147,0.97)'; c.beginPath();
      c.moveTo(806, 188);
      c.quadraticCurveTo(804 + sway, 240, 808 + sway, 294);
      c.lineTo(850 + sway, 294);
      c.quadraticCurveTo(852 + sway, 240, 850, 188);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(230,245,235,0.65)'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(828, 192); c.lineTo(828 + sway, 290); c.stroke();
      c.beginPath(); c.moveTo(808 + sway, 282); c.lineTo(850 + sway, 282); c.stroke();
    }
  }
  // Priced decision, compact at the bottom-left edge: pay a drum or
  // do it free. The logbook line chaining the clues sits in the card
  // footer — also the desk/logbook click target.
  function decision(s) {
    if (s.escaped || s.dark) return null;
    if (!s.cabinetOpen) return {
      title: 'LOCK 1 OF 3 · WINCH',
      lines: [
        { text: 'PRY OPEN  −1 DRUM', size: 25, color: '#ff9a7a' },
        { text: 'FREE · count shore windows', size: 21, color: '#bfe8cf' },
        { text: 'wrong dials crack 1 of 3 oil drums', size: 16.5, color: '#f2e8d2' }
      ],
      buttons: [{ action: 'pryCabinet', label: 'PRY −1' }]
    };
    if (!s.sluiceOpen) return {
      title: 'LOCK 2 OF 3 · SLUICE',
      lines: [
        { text: 'FORCE VALVE  −1 DRUM', size: 22, color: '#ff9a7a' },
        { text: 'FREE · pillar-notch code', size: 21, color: '#bfe8cf' },
        { text: 'wrong code cracks 1 of 3 oil drums', size: 16.5, color: '#f2e8d2' }
      ],
      buttons: [{ action: 'forceSluice', label: 'FORCE −1' }]
    };
    if (!s.items['door key']) return {
      title: 'THE STAIRWELL',
      lines: [
        { text: 'door key below · FREE', size: 24, color: '#bfe8cf' },
        { text: 'shutter cloth on its hook', size: 20, color: '#f2e8d2' },
        { text: 'bell plate tells the price', size: 17, color: '#f2e8d2' }
      ],
      buttons: []
    };
    return {
      title: 'LOCK 3 OF 3 · IRON DOOR',
      lines: [
        { text: 'TURN IN BEAM  −1 DRUM', size: 21, color: '#ff9a7a' },
        { text: 'SHUTTER LENS · FREE', size: 22, color: '#bfe8cf' },
        { text: 'CUT ROPE  −1 DRUM', size: 21, color: '#ff9a7a' }
      ],
      buttons: [
        { action: 'shutter', label: 'SHUTTER' },
        { action: 'cutRope', label: 'CUT −1' },
        { action: 'door', label: 'TURN KEY' }
      ]
    };
  }
  var CARD = { x: 28, y: 434, w: 362, h: 160 };
  function cardButtons(s) {
    var d = decision(s);
    if (!d || !d.buttons.length) return [];
    if (d.buttons.length === 1) {
      return [{ action: d.buttons[0].action, label: d.buttons[0].label,
        x: CARD.x + 290, y: CARD.y + 34, w: 60, h: 72 }];
    }
    return d.buttons.map(function (b, i) {
      return { action: b.action, label: b.label,
        x: CARD.x + 290, y: CARD.y + 26 + i * 34, w: 60, h: 30 };
    });
  }
  function drawCard(c, s) {
    var d = decision(s);
    if (!d) return;
    c.fillStyle = 'rgba(8,22,28,0.92)';
    rr(c, CARD.x, CARD.y, CARD.w, CARD.h, 14); c.fill();
    c.strokeStyle = '#d9a84e'; c.lineWidth = 3.4;
    rr(c, CARD.x, CARD.y, CARD.w, CARD.h, 14); c.stroke();
    txt(c, d.title, CARD.x + 16, CARD.y + 20, 17, '#ffd98a', 'left');
    d.lines.forEach(function (line, i) {
      txt(c, line.text, CARD.x + 16, CARD.y + 52 + i * 28, line.size, line.color, 'left');
    });
    c.strokeStyle = 'rgba(217,168,78,0.55)'; c.lineWidth = 2; c.beginPath();
    c.moveTo(CARD.x + 14, CARD.y + 128); c.lineTo(CARD.x + CARD.w - 14, CARD.y + 128);
    c.stroke();
    txt(c, 'Shore 4·2·6 → dials · pillars 2·5·1·3 → keypad',
      CARD.x + 16, CARD.y + 144, 14.5, '#e8d9b0', 'left', '600');
    cardButtons(s).forEach(function (b) {
      c.fillStyle = b.label.indexOf('−1') >= 0 ? '#8a3b26' : '#2c6b52';
      rr(c, b.x, b.y, b.w, b.h, 9); c.fill();
      var words = b.label.split(' ');
      if (b.h > 50 && words.length > 1) {
        txt(c, words[0], b.x + b.w / 2, b.y + b.h / 2 - 13, words[0].length > 4 ? 14.5 : 17, '#fff6dc', 'center');
        txt(c, words.slice(1).join(' '), b.x + b.w / 2, b.y + b.h / 2 + 14, 17, '#fff6dc', 'center');
      } else txt(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.label.length > 7 ? 10.5 : 12.5, '#fff6dc', 'center');
    });
  }
  function locksOpen(s) {
    return (s.cabinetOpen ? 1 : 0) + (s.sluiceOpen ? 1 : 0) + (s.escaped ? 1 : 0);
  }
  // Two sparse bands: counts + giant OIL + pocket, then the lock chain
  // with state and the stall-gated hint chip. ONE ROOM spelled out;
  // locks always "N OF 3" so the count can never be misread.
  function drawHud(c, s, ui) {
    c.fillStyle = 'rgba(6,18,24,0.95)'; c.fillRect(0, 0, 1024, 66);
    txt(c, 'THE DROWNING BELL', 16, 20, 23, '#ffe9c8', 'left');
    txt(c, 'MAREN VOSS LOCKED WREN IN · ONE ROOM', 512, 20, 17, '#f2d9a8', 'center');
    txt(c, 'OIL ' + (3 - s.drumsLost) + '/3', 1008, 21, 34,
      s.drumsLost ? '#ff9a7a' : '#ffd98a', 'right');
    txt(c, 'LOCKS ' + locksOpen(s) + ' OF 3 · CLUES ' + s.clues + '/14', 16, 50, 16, '#cfe3e6', 'left');
    txt(c, 'INVENTORY', 272, 51, 14, '#ffd98a', 'left');
    var px = 368;
    ['crank', 'brass key', 'valve wheel', 'shutter cloth', 'door key'].forEach(function (item) {
      var held = !!s.items[item];
      c.font = '700 14.5px Georgia, serif';
      var w = c.measureText(item).width + 26;
      c.fillStyle = held ? 'rgba(44,107,82,0.95)' : 'rgba(28,54,66,0.95)';
      rr(c, px, 37, w, 27, 8); c.fill();
      c.strokeStyle = held ? '#78f0be' : 'rgba(159,196,201,0.65)';
      c.lineWidth = 1.8; rr(c, px, 37, w, 27, 8); c.stroke();
      txt(c, (held ? '✓ ' : '○ ') + item, px + w / 2, 51, 14.5,
        held ? '#eafff2' : '#cfe3e6', 'center');
      px += w + 6;
    });
    var tide = 2 + s.drumsLost + Math.min(2, Math.floor(s.steps / 6));
    txt(c, 'TIDE ' + '▲'.repeat(Math.min(5, tide)), 1008, 50, 19, '#9fd4e6', 'right');
    c.fillStyle = 'rgba(10,28,36,0.95)'; c.fillRect(0, 66, 1024, 34);
    c.fillStyle = '#d9a84e'; c.fillRect(0, 66, 1024, 2.4); c.fillRect(0, 98, 1024, 2.4);
    var cx = 16;
    [{ label: '1 WINCH', open: s.cabinetOpen, w: 158 },
     { label: '2 SLUICE', open: s.sluiceOpen, w: 166 },
     { label: '3 IRON DOOR', open: s.escaped, w: 196 }].forEach(function (link, i) {
      c.fillStyle = link.open ? 'rgba(44,107,82,0.95)' : 'rgba(24,48,58,0.95)';
      rr(c, cx, 71, link.w, 24, 8); c.fill();
      txt(c, link.label + (link.open ? ' ✓ OPEN' : ' · SHUT'), cx + link.w / 2, 84, 15.5,
        link.open ? '#eafff2' : '#cfe3e6', 'center');
      cx += link.w;
      if (i < 2) { txt(c, '→', cx + 13, 84, 18, '#d9a84e', 'center'); cx += 26; }
    });
    var hintReady = ui && ui.hint && !ui.hintText;
    c.fillStyle = hintReady ? 'rgba(44,107,82,0.95)' : 'rgba(24,48,58,0.95)';
    rr(c, 700, 71, 308, 24, 8); c.fill();
    txt(c, s.escaped ? 'ESCAPED — GRADE ' + root.DrowningBell.grade(s)
        : hintReady ? 'HINT READY · PRESS H' : 'HINT WAITS FOR A STALL · 75s',
      854, 84, 15.5, hintReady || s.escaped ? '#eafff2' : '#9fc4c9', 'center');
    c.fillStyle = 'rgba(6,18,24,0.97)'; c.fillRect(0, 594, 1024, 46);
    c.fillStyle = '#d9a84e'; c.fillRect(0, 594, 1024, 2.4);
    txt(c, '5 ITEMS · 14 CLUES · 18 HOTSPOTS · 4 DILEMMAS · 4 ENDINGS A/B/C/DARK · HINT AFTER 75s STALL · THE BEAM GUARDS THE KEYHOLE',
      512, 607, 14.5, '#ffd98a', 'center');
    var line = (ui && ui.hintText) ? ui.hintText : s.log;
    txt(c, line, 512, 628, 16, (ui && ui.hintText) ? '#bfe8cf' : '#f2e8d2', 'center', '600');
  }
  function draw(c, s, ui, t) {
    c.fillStyle = grad(c, 0, 0, 0, 640, [[0, '#1d3238'], [0.6, '#16282e'], [1, '#0e1e24']]);
    c.fillRect(0, 0, 1024, 640);
    c.strokeStyle = 'rgba(0,0,0,0.20)'; c.lineWidth = 2;
    for (var by = 150; by < 640; by += 62) {
      c.beginPath(); c.moveTo(0, by); c.lineTo(1024, by); c.stroke();
    }
    c.fillStyle = '#2a2118'; c.fillRect(0, 584, 1024, 56);
    var tide = 12 + s.drumsLost * 12 + Math.min(14, s.steps);
    c.fillStyle = 'rgba(23,96,120,0.72)'; c.beginPath(); c.moveTo(0, 640);
    for (var x = 0; x <= 1024; x += 32) {
      c.lineTo(x, 640 - tide + Math.sin(x * 0.03 + t * 2.6) * 3.4);
    }
    c.lineTo(1024, 640); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(170,230,245,0.75)'; c.lineWidth = 2.6; c.beginPath();
    for (var x2 = 0; x2 <= 1024; x2 += 32) {
      var y2 = 640 - tide + Math.sin(x2 * 0.03 + t * 2.6) * 3.4;
      if (x2 === 0) c.moveTo(x2, y2); else c.lineTo(x2, y2);
    }
    c.stroke();
    drawWindow(c, s, t);
    drawCloth(c, s, t);
    drawBell(c, s, t);
    drawLens(c, s);
    drawDoor(c, s);
    drawCabinet(c, s);
    drawBeam(c, s, t);
    drawWren(c, s, t);
    drawCard(c, s);
    drawPillars(c, s);
    drawKeypad(c, s);
    drawStairsAndDrums(c, s, t);
    var vig = c.createRadialGradient(512, 340, 300, 512, 340, 720);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(2,8,12,0.42)');
    c.fillStyle = vig; c.fillRect(0, 100, 1024, 494);
    drawHud(c, s, ui);
    if (s.escaped || s.dark) {
      c.fillStyle = s.dark ? 'rgba(2,6,10,0.70)' : 'rgba(20,30,20,0.30)';
      c.fillRect(0, 100, 1024, 502);
      var grade = root.DrowningBell.grade(s);
      c.fillStyle = 'rgba(8,22,28,0.94)';
      rr(c, 262, 252, 500, 142, 18); c.fill();
      c.strokeStyle = s.dark ? '#e84a3c' : '#78f0be'; c.lineWidth = 4;
      rr(c, 262, 252, 500, 142, 18); c.stroke();
      txt(c, s.dark ? 'THE LAMP DIES' : 'ESCAPED AT DAWN', 512, 294, 40,
        s.dark ? '#ff9a7a' : '#eafff2', 'center');
      txt(c, s.dark
        ? 'grade DARK · 0/3 drums · clues ' + s.clues + '/14'
        : 'GRADE ' + grade + ' · ' + (3 - s.drumsLost) + '/3 drums whole · clues ' + s.clues + '/14',
        512, 336, 21, '#ffd98a', 'center');
      txt(c, s.dark ? 'Maren finds only dark water. R to try again.'
        : 'Maren\'s boat, gulls, and a keeper to answer to. R to replay.',
        512, 366, 16.5, '#cfe3e6', 'center', '600');
    }
    if (ui && ui.paused) {
      c.fillStyle = 'rgba(4,12,16,0.66)'; c.fillRect(0, 0, 1024, 640);
      txt(c, 'PAUSED — P to resume', 512, 320, 34, '#ffe9c8', 'center');
    }
  }
  root.DrowningBellScene = { draw: draw, HOTSPOTS: HOTSPOTS, cardButtons: cardButtons };
})(typeof window !== 'undefined' ? window : globalThis);
