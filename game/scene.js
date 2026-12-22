// THE DROWNING BELL — the lamp room in one frame, drawn live.
// SPDX-License-Identifier: MIT
// Living scene first: a great arched window onto a storm sea and a lit
// shore, the turning Fresnel lens throwing its beam across the room,
// lamp-tender Wren large in her yellow oilskins with a swinging lantern,
// tide water creeping over the floorboards. The locks sit in the world
// — winch cabinet, sluice keypad, iron door — and the HUD stays small:
// one top bar, one priced-decision card, one log line, one pocket row.
(function (root) {
  'use strict';

  var HOTSPOTS = [
    { id: 'desk', x: 52, y: 438, w: 178, h: 66 },
    { id: 'shoreL', x: 66, y: 330, w: 130, h: 104 },
    { id: 'shoreM', x: 228, y: 330, w: 104, h: 104 },
    { id: 'shoreR', x: 360, y: 330, w: 150, h: 104 },
    { id: 'dial0', x: 712, y: 362, w: 52, h: 62, action: 'dial', arg: 0 },
    { id: 'dial1', x: 768, y: 362, w: 52, h: 62, action: 'dial', arg: 1 },
    { id: 'dial2', x: 824, y: 362, w: 52, h: 62, action: 'dial', arg: 2 },
    { id: 'cabinetTry', x: 724, y: 434, w: 140, h: 40 },
    { id: 'pillar1', x: 262, y: 462, w: 52, h: 132 },
    { id: 'pillar2', x: 332, y: 462, w: 52, h: 132 },
    { id: 'pillar3', x: 402, y: 462, w: 52, h: 132 },
    { id: 'pillar4', x: 472, y: 462, w: 52, h: 132 },
    { id: 'pin', x: 700, y: 486, w: 96, h: 112 },
    { id: 'stairs', x: 806, y: 500, w: 82, h: 96 },
    { id: 'hook', x: 472, y: 300, w: 64, h: 118 },
    { id: 'bell', x: 530, y: 58, w: 84, h: 104 },
    { id: 'lens', x: 622, y: 66, w: 176, h: 196 },
    { id: 'door', x: 898, y: 206, w: 112, h: 390 }
  ];

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function txt(c, s, x, y, size, color, align, weight) {
    c.fillStyle = color;
    c.font = (weight || '700') + ' ' + size + 'px Georgia, serif';
    c.textAlign = align || 'left';
    c.textBaseline = 'middle';
    c.fillText(s, x, y);
  }
  function grad(c, x0, y0, x1, y1, stops) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    return g;
  }

  function drawWindow(c, s, t) {
    var dawn = s.escaped;
    c.save();
    rr(c, 48, 62, 472, 378, 90);
    c.clip();
    c.fillStyle = grad(c, 0, 62, 0, 440, dawn
      ? [[0, '#2c4a6b'], [0.55, '#c96f3b'], [1, '#e8a34e']]
      : [[0, '#0a1e33'], [0.55, '#123a52'], [1, '#175263']]);
    c.fillRect(48, 62, 472, 378);
    // moon or low sun
    var mx = 452, my = dawn ? 330 : 128;
    var halo = c.createRadialGradient(mx, my, 4, mx, my, 90);
    halo.addColorStop(0, dawn ? 'rgba(255,190,90,0.85)' : 'rgba(220,235,255,0.55)');
    halo.addColorStop(1, 'rgba(220,235,255,0)');
    c.fillStyle = halo; c.fillRect(mx - 90, my - 90, 180, 180);
    c.fillStyle = dawn ? '#ffd98a' : '#e9f1f8';
    c.beginPath(); c.arc(mx, my, dawn ? 34 : 27, 0, 7); c.fill();
    if (!dawn) { c.fillStyle = '#b9c9d6'; c.beginPath(); c.arc(mx - 9, my - 6, 5, 0, 7); c.fill(); }
    // storm clouds
    c.fillStyle = dawn ? 'rgba(70,50,70,0.35)' : 'rgba(6,16,28,0.55)';
    for (var i = 0; i < 5; i++) {
      var cx = 90 + i * 105 + Math.sin(t * 0.14 + i * 2) * 12;
      c.beginPath(); c.ellipse(cx, 92 + (i % 2) * 26, 78, 20, 0, 0, 7); c.fill();
    }
    // sea with moving wave crests
    c.fillStyle = grad(c, 0, 268, 0, 440, dawn
      ? [[0, '#27556b'], [1, '#12303f']] : [[0, '#0d3d52'], [1, '#07222f']]);
    c.fillRect(48, 268, 472, 172);
    c.strokeStyle = dawn ? 'rgba(255,200,130,0.5)' : 'rgba(150,220,235,0.45)';
    c.lineWidth = 2.4;
    for (var w = 0; w < 6; w++) {
      c.beginPath();
      for (var x = 48; x <= 520; x += 14) {
        var y = 284 + w * 26 + Math.sin(x * 0.045 + t * 2.1 + w * 1.7) * 4.5;
        if (x === 48) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    // moon glitter path
    c.fillStyle = dawn ? 'rgba(255,205,120,0.35)' : 'rgba(200,230,250,0.28)';
    for (var gI = 0; gI < 22; gI++) {
      var gx = 428 + Math.sin(gI * 12.9 + t * 3) * 26;
      c.fillRect(gx, 278 + gI * 7.2, 16 + (gI % 3) * 9, 2.4);
    }
    drawShore(c, s, t);
    // rain
    if (!dawn) {
      c.strokeStyle = 'rgba(180,220,240,0.30)'; c.lineWidth = 1.4;
      c.beginPath();
      for (var r = 0; r < 46; r++) {
        var rx = 56 + ((r * 97 + t * 190) % 456);
        var ry = 70 + ((r * 61 + t * 330) % 360);
        c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 15);
      }
      c.stroke();
    }
    // gulls
    c.strokeStyle = dawn ? '#2c2c38' : 'rgba(220,235,245,0.8)'; c.lineWidth = 2.2;
    for (var b = 0; b < 4; b++) {
      var bx = 110 + b * 92 + Math.sin(t * 0.7 + b * 2.4) * 16;
      var by = 150 + (b % 2) * 34 + Math.cos(t * 1.3 + b) * 6;
      var flap = Math.sin(t * 6 + b * 2) * 5;
      c.beginPath();
      c.moveTo(bx - 13, by - flap); c.quadraticCurveTo(bx - 4, by + 3, bx, by);
      c.quadraticCurveTo(bx + 4, by + 3, bx + 13, by - flap);
      c.stroke();
    }
    c.restore();
    // stone frame + mullions
    c.strokeStyle = '#2e3d42'; c.lineWidth = 14;
    rr(c, 48, 62, 472, 378, 90); c.stroke();
    c.strokeStyle = 'rgba(20,32,36,0.85)'; c.lineWidth = 7;
    [166, 284, 402].forEach(function (x) {
      c.beginPath(); c.moveTo(x, 70); c.lineTo(x, 440); c.stroke();
    });
    c.beginPath(); c.moveTo(52, 252); c.lineTo(516, 252); c.stroke();
    c.strokeStyle = 'rgba(255,196,96,0.20)'; c.lineWidth = 3;
    rr(c, 56, 70, 456, 362, 84); c.stroke();
  }

  // The clue in plain sight: three cottage clusters, lit windows to count.
  function drawShore(c, s, t) {
    var clusters = [
      { x: 64, houses: 3, lit: 4, seen: s.seen.winL },
      { x: 232, houses: 2, lit: 2, seen: s.seen.winM },
      { x: 356, houses: 4, lit: 6, seen: s.seen.winR }
    ];
    c.fillStyle = '#0a1a24';
    c.beginPath();
    c.moveTo(48, 440); c.lineTo(48, 404);
    c.quadraticCurveTo(200, 378, 330, 396);
    c.quadraticCurveTo(440, 380, 520, 402); c.lineTo(520, 440);
    c.closePath(); c.fill();
    clusters.forEach(function (cl, ci) {
      var placed = 0;
      var spacing = cl.houses > 3 ? 40 : 46;
      for (var h = 0; h < cl.houses; h++) {
        var hx = cl.x + h * spacing, hy = 384 - (h % 2) * 12;
        c.fillStyle = '#22424f';
        c.fillRect(hx, hy, 38, 46);
        c.fillStyle = '#0a1a24';
        c.beginPath();
        c.moveTo(hx - 4, hy); c.lineTo(hx + 19, hy - 16); c.lineTo(hx + 42, hy);
        c.closePath(); c.fill();
        for (var wy = 0; wy < 2; wy++) {
          for (var wx = 0; wx < 2; wx++) {
            if (placed < cl.lit) {
              var flick = 0.82 + Math.sin(t * 3 + placed * 2.7 + ci) * 0.18;
              c.fillStyle = 'rgba(255,' + Math.round(190 * flick) + ',80,0.98)';
              placed += 1;
            } else c.fillStyle = '#1b3038';
            c.fillRect(hx + 6 + wx * 16, hy + 8 + wy * 19, 11, 14);
          }
        }
      }
      if (cl.seen) {
        c.strokeStyle = 'rgba(120,240,190,0.9)'; c.lineWidth = 2.6;
        c.beginPath(); c.arc(cl.x + cl.houses * 21, 352, 12, 0, 7); c.stroke();
        txt(c, '✓', cl.x + cl.houses * 21, 353, 16, '#78f0be', 'center');
      }
    });
  }

  function drawLens(c, s, t) {
    var cx = 710, cy = 158;
    // pedestal
    c.fillStyle = '#24363c';
    c.beginPath();
    c.moveTo(cx - 58, 292); c.lineTo(cx - 30, 226); c.lineTo(cx + 30, 226); c.lineTo(cx + 58, 292);
    c.closePath(); c.fill();
    c.fillStyle = '#31474f'; c.fillRect(cx - 70, 288, 140, 12);
    // Fresnel lens: stacked glass rings around a burning core
    var glow = c.createRadialGradient(cx, cy, 6, cx, cy, 118);
    glow.addColorStop(0, s.shuttered || s.dark ? 'rgba(255,170,80,0.18)' : 'rgba(255,205,105,0.75)');
    glow.addColorStop(1, 'rgba(255,205,105,0)');
    c.fillStyle = glow; c.fillRect(cx - 118, cy - 118, 236, 236);
    for (var i = 5; i >= 1; i--) {
      c.fillStyle = i % 2 ? 'rgba(255,196,92,0.92)' : 'rgba(255,226,150,0.92)';
      if (s.shuttered || s.dark) c.fillStyle = i % 2 ? '#5a4a38' : '#6e5a42';
      c.beginPath(); c.ellipse(cx, cy, i * 15.5, 88 - i * 3, 0, 0, 7); c.fill();
      c.strokeStyle = 'rgba(90,55,20,0.55)'; c.lineWidth = 2; c.stroke();
    }
    c.fillStyle = s.dark ? '#241c14' : '#fff3cf';
    c.beginPath(); c.ellipse(cx, cy, 13, 62, 0, 0, 7); c.fill();
    if (s.shuttered) {
      c.fillStyle = 'rgba(58,72,66,0.94)';
      rr(c, cx - 84, cy - 92, 168, 184, 26); c.fill();
      c.strokeStyle = 'rgba(200,220,205,0.35)'; c.lineWidth = 3;
      for (var f = 0; f < 5; f++) {
        c.beginPath(); c.moveTo(cx - 60 + f * 30, cy - 88);
        c.quadraticCurveTo(cx - 52 + f * 30, cy, cx - 60 + f * 30, cy + 88); c.stroke();
      }
      txt(c, 'SHUTTERED', cx, cy, 19, '#cfe6d4', 'center');
    }
    c.strokeStyle = '#1c2b30'; c.lineWidth = 8;
    c.beginPath(); c.ellipse(cx, cy, 84, 94, 0, 0, 7); c.stroke();
  }

  function drawBeam(c, s, t) {
    var cx = 710, cy = 158;
    // beam: sweeps the room; at rest it falls on the iron door
    if (!s.shuttered && !s.dark) {
      var ang = 0.30 + Math.sin(t * 0.55) * 0.38;
      var bx = cx + Math.cos(ang) * 430, by = cy + Math.sin(ang) * 430;
      var beam = c.createLinearGradient(cx, cy, bx, by);
      beam.addColorStop(0, 'rgba(255,214,120,0.50)');
      beam.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(cx, cy - 26); c.lineTo(bx, by - 66); c.lineTo(bx, by + 66); c.lineTo(cx, cy + 26);
      c.closePath(); c.fill();
      var ang2 = ang + Math.PI;
      var bx2 = cx + Math.cos(ang2) * 430, by2 = cy + Math.sin(ang2) * 430;
      var beam2 = c.createLinearGradient(cx, cy, bx2, by2);
      beam2.addColorStop(0, 'rgba(255,214,120,0.30)');
      beam2.addColorStop(1, 'rgba(255,214,120,0)');
      c.fillStyle = beam2;
      c.beginPath();
      c.moveTo(cx, cy - 22); c.lineTo(bx2, by2 - 52); c.lineTo(bx2, by2 + 52); c.lineTo(cx, cy + 22);
      c.closePath(); c.fill();
    }
  }

  function drawBell(c, s, t) {
    var sway = Math.sin(t * 1.1) * 4;
    c.strokeStyle = '#0f1c20'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(572, 52); c.lineTo(572 + sway, 86); c.stroke();
    c.fillStyle = grad(c, 532, 86, 612, 160, [[0, '#8a6a34'], [0.5, '#d9a84e'], [1, '#7a5c2c']]);
    c.beginPath();
    c.moveTo(572 + sway - 16, 86);
    c.quadraticCurveTo(572 + sway - 34, 118, 572 + sway - 40, 146);
    c.lineTo(572 + sway + 40, 146);
    c.quadraticCurveTo(572 + sway + 34, 118, 572 + sway + 16, 86);
    c.closePath(); c.fill();
    c.fillStyle = '#5e4722'; c.fillRect(572 + sway - 43, 146, 86, 9);
    c.beginPath(); c.arc(572 + sway, 164, 8, 0, 7); c.fill();
    txt(c, 'BELL', 572, 182, 14, '#c9a86a', 'center');
  }

  function drawWren(c, s, t) {
    var bob = Math.sin(t * 1.8) * 3;
    var x = 588, y = 486 + bob;
    // lantern glow
    var lx = x + 74, ly = y - 118 + Math.sin(t * 2.3) * 5;
    var glow = c.createRadialGradient(lx, ly, 4, lx, ly, 120);
    glow.addColorStop(0, 'rgba(255,196,96,0.55)');
    glow.addColorStop(1, 'rgba(255,196,96,0)');
    c.fillStyle = glow; c.fillRect(lx - 120, ly - 120, 240, 240);
    // shadow
    c.fillStyle = 'rgba(0,0,0,0.4)';
    c.beginPath(); c.ellipse(x, 592, 62, 13, 0, 0, 7); c.fill();
    // boots + oilskin coat (big, yellow, acting)
    c.fillStyle = '#20303a';
    c.fillRect(x - 34, y + 62, 24, 42); c.fillRect(x + 12, y + 62, 24, 42);
    c.fillStyle = '#10181d';
    c.fillRect(x - 40, y + 98, 34, 12); c.fillRect(x + 8, y + 98, 34, 12);
    c.fillStyle = grad(c, x - 58, y - 120, x + 58, y + 80,
      [[0, '#f2b63c'], [0.6, '#e09a26'], [1, '#b97a1c']]);
    c.beginPath();
    c.moveTo(x - 30, y - 122);
    c.quadraticCurveTo(x - 62, y - 40, x - 56, y + 72);
    c.lineTo(x + 56, y + 72);
    c.quadraticCurveTo(x + 62, y - 40, x + 30, y - 122);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(120,74,14,0.7)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, y - 118); c.lineTo(x, y + 70); c.stroke();
    c.fillStyle = '#7a4d10';
    [-84, -46, -8, 30].forEach(function (dy) {
      c.beginPath(); c.arc(x + 9, y + dy, 4.4, 0, 7); c.fill();
    });
    // belt + pocket with key glint when held
    c.fillStyle = '#5e3c12'; c.fillRect(x - 55, y + 26, 110, 13);
    if (s.items['door key']) {
      c.strokeStyle = '#ffe9a8'; c.lineWidth = 3.4;
      c.beginPath(); c.arc(x - 34, y + 52, 8, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(x - 28, y + 58); c.lineTo(x - 16, y + 72); c.stroke();
    }
    // arm raised with lantern
    c.strokeStyle = '#e09a26'; c.lineWidth = 21; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 42, y - 96);
    c.quadraticCurveTo(x + 82, y - 116, lx - 4, ly - 26); c.stroke();
    c.strokeStyle = '#c9851f'; c.lineWidth = 19;
    c.beginPath(); c.moveTo(x - 44, y - 94);
    c.quadraticCurveTo(x - 70, y - 40, x - 58, y + 8); c.stroke();
    c.lineCap = 'butt';
    // head: sou'wester hat, determined face, braid
    c.fillStyle = '#e8b48c';
    c.beginPath(); c.arc(x, y - 152, 31, 0, 7); c.fill();
    c.fillStyle = '#6e4520';
    c.beginPath(); c.arc(x - 34, y - 116, 9, 0, 7); c.fill();
    c.beginPath(); c.arc(x - 38, y - 92, 8, 0, 7); c.fill();
    c.fillStyle = '#f2b63c';
    c.beginPath(); c.ellipse(x, y - 172, 48, 13, -0.06, 0, 7); c.fill();
    c.beginPath(); c.ellipse(x, y - 184, 30, 19, 0, Math.PI, 7); c.fill();
    c.fillStyle = '#20303a';
    c.beginPath(); c.arc(x - 11, y - 152, 3.6, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 12, y - 152, 3.6, 0, 7); c.fill();
    c.strokeStyle = '#20303a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 18, y - 164); c.lineTo(x - 5, y - 160); c.stroke();
    c.beginPath(); c.moveTo(x + 19, y - 164); c.lineTo(x + 6, y - 160); c.stroke();
    c.beginPath(); c.arc(x + 1, y - 134, 9, 0.25, Math.PI - 0.7); c.stroke();
    c.fillStyle = 'rgba(230,120,90,0.45)';
    c.beginPath(); c.arc(x - 20, y - 140, 7, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 22, y - 140, 7, 0, 7); c.fill();
    // lantern
    c.strokeStyle = '#2a3438'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(lx - 4, ly - 26); c.lineTo(lx, ly - 16); c.stroke();
    c.fillStyle = '#2a3438'; rr(c, lx - 15, ly - 16, 30, 40, 5); c.fill();
    c.fillStyle = '#ffd98a'; rr(c, lx - 10, ly - 11, 20, 30, 4); c.fill();
    c.fillStyle = '#fff6dc';
    c.beginPath(); c.ellipse(lx, ly + 4, 5.5, 10 + Math.sin(t * 9) * 1.6, 0, 0, 7); c.fill();
    txt(c, 'WREN', x - 66, y - 34, 15, '#f2cf8a', 'right');
  }

  function drawCabinet(c, s, t) {
    var x = 700, y = 306;
    c.fillStyle = grad(c, x, y, x, y + 168, [[0, '#37525a'], [1, '#22383f']]);
    rr(c, x, y, 188, 168, 12); c.fill();
    c.strokeStyle = '#101e23'; c.lineWidth = 5; rr(c, x, y, 188, 168, 12); c.stroke();
    txt(c, s.cabinetOpen ? 'WINCH — OPEN ✓' : 'WINCH CABINET · LOCK 1', x + 94, y + 22, 14.5,
      s.cabinetOpen ? '#78f0be' : '#cfe3e6', 'center');
    if (s.cabinetOpen) {
      c.fillStyle = '#16262c'; rr(c, x + 18, y + 42, 152, 74, 8); c.fill();
      txt(c, 'brass key ✓', x + 94, y + 66, 18, '#ffd98a', 'center');
      txt(c, 'valve wheel ✓', x + 94, y + 94, 18, '#ffd98a', 'center');
    } else {
      s.dials.forEach(function (d, i) {
        var dx = x + 38 + i * 56, dy = y + 82;
        c.fillStyle = '#e8dfc8';
        c.beginPath(); c.arc(dx, dy, 25, 0, 7); c.fill();
        c.strokeStyle = '#8a6a34'; c.lineWidth = 5; c.stroke();
        for (var k = 0; k < 10; k++) {
          var a = k / 10 * Math.PI * 2 - Math.PI / 2;
          c.strokeStyle = '#5e4a26'; c.lineWidth = 2.4;
          c.beginPath();
          c.moveTo(dx + Math.cos(a) * 19, dy + Math.sin(a) * 19);
          c.lineTo(dx + Math.cos(a) * 23, dy + Math.sin(a) * 23);
          c.stroke();
        }
        txt(c, String(d), dx, dy + 1, 30, '#20303a', 'center');
        txt(c, ['LEFT', 'MID', 'RIGHT'][i], dx, dy + 40, 11, '#9fc4c9', 'center');
      });
    }
    c.fillStyle = s.cabinetOpen ? '#2c4a42' : '#c96f3b';
    rr(c, x + 24, y + 128, 140, 32, 9); c.fill();
    txt(c, s.cabinetOpen ? 'LOCK 1 OPEN' : 'TRY THE WINCH', x + 94, y + 145, 16, '#fff6dc', 'center');
  }

  function drawKeypad(c, s) {
    var x = 700, y = 486;
    c.fillStyle = grad(c, x, y, x, y + 112, [[0, '#37525a'], [1, '#22383f']]);
    rr(c, x, y, 96, 112, 10); c.fill();
    c.strokeStyle = '#101e23'; c.lineWidth = 4; rr(c, x, y, 96, 112, 10); c.stroke();
    txt(c, 'SLUICE · 2', x + 48, y + 15, 13, s.sluiceOpen ? '#78f0be' : '#cfe3e6', 'center');
    c.fillStyle = '#0d1c22'; rr(c, x + 12, y + 26, 72, 24, 5); c.fill();
    var shown = s.sluiceOpen ? 'OPEN ✓' : (s.pin.length ? s.pin.join(' ') : '· · · ·');
    txt(c, shown, x + 48, y + 39, 16, s.sluiceOpen ? '#78f0be' : '#ffd98a', 'center');
    for (var n = 1; n <= 9; n++) {
      var col = (n - 1) % 3, row = Math.floor((n - 1) / 3);
      var kx = x + 14 + col * 26, ky = y + 56 + row * 19;
      c.fillStyle = s.items['brass key'] && !s.sluiceOpen ? '#e8dfc8' : '#5a6d72';
      rr(c, kx, ky, 22, 16, 4); c.fill();
      txt(c, String(n), kx + 11, ky + 9, 12, '#20303a', 'center');
    }
  }

  function drawPillars(c, s) {
    var counts = [2, 5, 1, 3];
    counts.forEach(function (n, i) {
      var x = 262 + i * 70, y = 470;
      c.fillStyle = grad(c, x, y, x + 52, y, [[0, '#4a5d60'], [0.5, '#6b8284'], [1, '#3c4e50']]);
      rr(c, x, y, 52, 124, 7); c.fill();
      c.strokeStyle = '#18282c'; c.lineWidth = 4; rr(c, x, y, 52, 124, 7); c.stroke();
      c.fillStyle = '#31474f'; c.fillRect(x - 4, y - 8, 60, 12);
      for (var k = 0; k < n; k++) {
        c.fillStyle = s.seen['pillar' + (i + 1)] ? '#ffd98a' : '#f2b63c';
        rr(c, x + 10, y + 16 + k * 17, 32, 8, 4); c.fill();
      }
      txt(c, 'P' + (i + 1), x + 26, y + 112, 14, '#cfe3e6', 'center');
    });
    txt(c, 'TIDE-MARK PILLARS', 392, 456, 14, '#9fc4c9', 'center');
  }

  function drawDoor(c, s, t) {
    var x = 898, y = 206;
    // counterweight rope beside the door
    if (!s.ropeCut) {
      c.strokeStyle = '#c9a86a'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x - 12, 120); c.lineTo(x - 12, 330); c.stroke();
      c.fillStyle = '#37525a'; rr(c, x - 30, 330, 36, 54, 7); c.fill();
      c.strokeStyle = '#101e23'; c.lineWidth = 3; rr(c, x - 30, 330, 36, 54, 7); c.stroke();
      txt(c, 'WT', x - 12, 358, 13, '#cfe3e6', 'center');
    }
    var open = s.escaped;
    c.fillStyle = open ? grad(c, x, y, x, y + 390, [[0, '#e8a34e'], [1, '#7a4a2c']])
      : grad(c, x, y, x + 112, y, [[0, '#2c454e'], [0.5, '#40626c'], [1, '#243a42']]);
    rr(c, x, y, 112, 390, 46); c.fill();
    c.strokeStyle = '#0d1a1f'; c.lineWidth = 7; rr(c, x, y, 112, 390, 46); c.stroke();
    if (open) {
      c.fillStyle = '#fff0c0';
      c.beginPath(); c.arc(x + 56, y + 120, 30, 0, 7); c.fill();
      c.fillStyle = '#2c2c38';
      c.beginPath();
      c.moveTo(x + 14, y + 330); c.lineTo(x + 98, y + 330);
      c.lineTo(x + 84, y + 356); c.lineTo(x + 28, y + 356);
      c.closePath(); c.fill();
      c.fillRect(x + 52, y + 282, 5, 50);
      c.fillStyle = '#fff6dc';
      c.beginPath();
      c.moveTo(x + 57, y + 284); c.lineTo(x + 57, y + 326); c.lineTo(x + 88, y + 326);
      c.closePath(); c.fill();
    } else {
      c.strokeStyle = 'rgba(10,22,26,0.65)'; c.lineWidth = 4;
      [300, 392, 484].forEach(function (yy) {
        c.beginPath(); c.moveTo(x + 6, yy); c.lineTo(x + 106, yy); c.stroke();
      });
      c.fillStyle = '#12262e';
      c.beginPath(); c.arc(x + 56, y + 92, 27, 0, 7); c.fill();
      c.strokeStyle = '#c9a86a'; c.lineWidth = 6; c.stroke();
      c.fillStyle = 'rgba(150,220,235,0.5)';
      c.beginPath(); c.arc(x + 47, y + 84, 9, 0, 7); c.fill();
      // wheel handle + keyhole
      c.strokeStyle = '#d9a84e'; c.lineWidth = 7;
      c.beginPath(); c.arc(x + 56, y + 226, 30, 0, 7); c.stroke();
      for (var sp = 0; sp < 4; sp++) {
        var a = sp * Math.PI / 2 + (s.ropeCut ? 0.7 : 0.2);
        c.beginPath();
        c.moveTo(x + 56, y + 226);
        c.lineTo(x + 56 + Math.cos(a) * 30, y + 226 + Math.sin(a) * 30);
        c.stroke();
      }
      c.fillStyle = s.items['door key'] ? '#ffd98a' : '#0d1a1f';
      c.beginPath(); c.arc(x + 56, y + 292, 9, 0, 7); c.fill();
      c.fillRect(x + 52, y + 292, 8, 18);
    }
    txt(c, open ? 'OUT ✓' : 'IRON DOOR · 3', x + 56, y + 366, 15,
      open ? '#fff6dc' : '#cfe3e6', 'center');
  }

  function drawFurniture(c, s, t) {
    // desk with logbook + crank
    c.fillStyle = '#4a3826'; rr(c, 52, 478, 178, 18, 5); c.fill();
    c.fillRect(64, 496, 14, 66); c.fillRect(202, 496, 14, 66);
    c.fillStyle = '#e8dfc8'; rr(c, 78, 448, 74, 34, 4); c.fill();
    c.strokeStyle = '#8a6a34'; c.lineWidth = 3; rr(c, 78, 448, 74, 34, 4); c.stroke();
    c.strokeStyle = '#5e4a26'; c.lineWidth = 2;
    [458, 467, 476].forEach(function (yy) {
      c.beginPath(); c.moveTo(86, yy); c.lineTo(144, yy); c.stroke();
    });
    txt(c, 'LOGBOOK', 115, 440, 13, '#e8d9b0', 'center');
    if (!s.items.crank) {
      c.strokeStyle = '#d9a84e'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(176, 472); c.lineTo(196, 452); c.lineTo(212, 460); c.stroke();
      c.lineCap = 'butt';
    }
    // oil drums — the loss counter, in the world
    for (var i = 0; i < 3; i++) {
      var dx = 58 + i * 62, lost = i < s.drumsLost;
      c.fillStyle = lost ? '#3a3f42' : grad(c, dx, 522, dx + 54, 522,
        [[0, '#8a4a2c'], [0.5, '#c96f3b'], [1, '#7a3f24']]);
      rr(c, dx, 522, 54, 72, 9); c.fill();
      c.strokeStyle = '#241a12'; c.lineWidth = 4; rr(c, dx, 522, 54, 72, 9); c.stroke();
      c.strokeStyle = lost ? '#22262a' : 'rgba(60,32,16,0.7)'; c.lineWidth = 3;
      [542, 566].forEach(function (yy) {
        c.beginPath(); c.moveTo(dx + 3, yy); c.lineTo(dx + 51, yy); c.stroke();
      });
      if (lost) {
        c.strokeStyle = '#e84a3c'; c.lineWidth = 7; c.lineCap = 'round';
        c.beginPath(); c.moveTo(dx + 12, 534); c.lineTo(dx + 42, 582); c.stroke();
        c.beginPath(); c.moveTo(dx + 42, 534); c.lineTo(dx + 12, 582); c.stroke();
        c.lineCap = 'butt';
      } else {
        txt(c, 'OIL', dx + 27, 558, 15, '#ffe9c8', 'center');
      }
    }
    // hook with shutter cloth
    c.strokeStyle = '#c9a86a'; c.lineWidth = 5;
    c.beginPath(); c.arc(500, 316, 13, Math.PI * 0.9, Math.PI * 2.1); c.stroke();
    if (!s.items['shutter cloth']) {
      var sway = Math.sin(t * 1.6) * 4;
      c.fillStyle = 'rgba(127,163,147,0.97)';
      c.beginPath();
      c.moveTo(474, 322);
      c.quadraticCurveTo(500 + sway, 372, 482 + sway, 414);
      c.lineTo(520 + sway, 414);
      c.quadraticCurveTo(508 + sway, 368, 526, 322);
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(230,245,235,0.65)'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(500, 326); c.lineTo(500 + sway, 410); c.stroke();
    }
    txt(c, 'CLOTH', 500, 430, 13, '#a8c8b4', 'center');
    // stair hatch
    var hx = 806, hy = 500;
    c.fillStyle = s.sluiceOpen ? '#0d2028' : '#14506b';
    rr(c, hx, hy, 82, 96, 9); c.fill();
    c.strokeStyle = '#101e23'; c.lineWidth = 5; rr(c, hx, hy, 82, 96, 9); c.stroke();
    if (s.sluiceOpen) {
      c.fillStyle = '#37525a';
      for (var st = 0; st < 4; st++) c.fillRect(hx + 10, hy + 18 + st * 19, 62 - st * 9, 9);
      if (!s.items['door key']) {
        c.strokeStyle = '#ffd98a'; c.lineWidth = 4;
        c.beginPath(); c.arc(hx + 34, hy + 76, 9, 0, 7); c.stroke();
        c.beginPath(); c.moveTo(hx + 41, hy + 82); c.lineTo(hx + 58, hy + 90); c.stroke();
      }
    } else {
      c.strokeStyle = 'rgba(170,230,245,0.75)'; c.lineWidth = 3;
      for (var wv = 0; wv < 3; wv++) {
        c.beginPath();
        for (var wx = 0; wx <= 70; wx += 10) {
          var wy = hy + 26 + wv * 26 + Math.sin(wx * 0.22 + t * 3 + wv) * 3.4;
          if (wx === 0) c.moveTo(hx + 6 + wx, wy); else c.lineTo(hx + 6 + wx, wy);
        }
        c.stroke();
      }
    }
    txt(c, s.sluiceOpen ? 'STAIRS ✓' : 'FLOODED STAIRS', hx + 41, hy - 14, 11.5,
      s.sluiceOpen ? '#78f0be' : '#9fd4e6', 'center');
  }

  function decision(s) {
    if (s.escaped || s.dark) return null;
    if (!s.cabinetOpen) return {
      title: 'LOCK 1 · WINCH',
      lines: ['PRY IT OPEN  −1 DRUM', 'count shore windows · FREE', 'wrong dials crack 1 of 3'],
      buttons: [{ action: 'pryCabinet', label: 'PRY −1' }]
    };
    if (!s.sluiceOpen) return {
      title: 'LOCK 2 · SLUICE',
      lines: ['FORCE VALVE  −1 DRUM', 'pillar-notch code · FREE', 'wrong code cracks 1 of 3'],
      buttons: [{ action: 'forceSluice', label: 'FORCE −1' }]
    };
    if (!s.items['door key']) return {
      title: 'THE STAIRWELL',
      lines: ['door key below · FREE', 'shutter cloth on its hook', 'bell plate tells the price'],
      buttons: []
    };
    return {
      title: 'LOCK 3 · IRON DOOR',
      lines: ['TURN IN BEAM  −1 DRUM', 'SHUTTER LENS · FREE', 'CUT ROPE  −1 DRUM'],
      buttons: [
        { action: 'shutter', label: 'SHUTTER' },
        { action: 'cutRope', label: 'CUT −1' },
        { action: 'door', label: 'TURN KEY' }
      ]
    };
  }

  var CARD = { x: 60, y: 86, w: 318, h: 152 };
  function cardButtons(s) {
    var d = decision(s);
    if (!d || !d.buttons.length) return [];
    return d.buttons.map(function (b, i) {
      return {
        action: b.action, label: b.label,
        x: CARD.x + 14 + i * 100, y: CARD.y + CARD.h - 42, w: 92, h: 32
      };
    });
  }

  function drawCard(c, s) {
    var d = decision(s);
    if (!d) return;
    c.fillStyle = 'rgba(8,22,28,0.90)';
    rr(c, CARD.x, CARD.y, CARD.w, CARD.h, 14); c.fill();
    c.strokeStyle = '#d9a84e'; c.lineWidth = 3.4;
    rr(c, CARD.x, CARD.y, CARD.w, CARD.h, 14); c.stroke();
    txt(c, d.title, CARD.x + 16, CARD.y + 24, 17, '#ffd98a', 'left');
    d.lines.forEach(function (line, i) {
      var hot = line.indexOf('−1') >= 0;
      txt(c, line, CARD.x + 16, CARD.y + 50 + i * 21, 16.5,
        hot ? '#ff9a7a' : '#bfe8cf', 'left');
    });
    cardButtons(s).forEach(function (b) {
      c.fillStyle = b.label.indexOf('−1') >= 0 ? '#8a3b26' : '#2c6b52';
      rr(c, b.x, b.y, b.w, b.h, 8); c.fill();
      txt(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 14.5, '#fff6dc', 'center');
    });
  }

  function drawHud(c, s, ui) {
    c.fillStyle = 'rgba(6,18,24,0.94)'; c.fillRect(0, 0, 1024, 68);
    c.fillStyle = '#d9a84e'; c.fillRect(0, 68, 1024, 3);
    txt(c, 'THE DROWNING BELL', 18, 22, 23, '#ffe9c8', 'left');
    txt(c, '1 room · 3 locks · 14 clues · 4 endings · 5 items', 352, 22, 15, '#9fc4c9', 'left');
    var locks = (s.cabinetOpen ? 1 : 0) + (s.sluiceOpen ? 1 : 0) + (s.escaped ? 1 : 0);
    txt(c, 'locks ' + locks + '/3 · clues ' + s.clues + '/14', 18, 52, 16, '#cfe3e6', 'left');
    txt(c, 'OIL ' + (3 - s.drumsLost) + '/3', 1010, 22, 25,
      s.drumsLost ? '#ff9a7a' : '#ffd98a', 'right');
    // pocket row
    var items = ['crank', 'brass key', 'valve wheel', 'shutter cloth', 'door key'];
    var px = 1024 - 14;
    items.slice().reverse().forEach(function (item) {
      var held = !!s.items[item];
      c.font = '700 13.5px Georgia, serif';
      var w = c.measureText(item).width + 22;
      px -= w + 7;
      c.fillStyle = held ? 'rgba(44,107,82,0.92)' : 'rgba(20,38,44,0.75)';
      rr(c, px, 40, w, 24, 8); c.fill();
      txt(c, (held ? '✓ ' : '· ') + item, px + w / 2, 53, 13.5,
        held ? '#eafff2' : '#7d9aa0', 'center');
    });
    txt(c, 'POCKET', px - 8, 53, 12, '#7d9aa0', 'right');
    // log line
    c.fillStyle = 'rgba(6,18,24,0.95)'; c.fillRect(0, 602, 1024, 38);
    c.fillStyle = '#d9a84e'; c.fillRect(0, 602, 1024, 2.4);
    var line = (ui && ui.hintText) ? ui.hintText : s.log;
    txt(c, line, 512, 622, 17, (ui && ui.hintText) ? '#bfe8cf' : '#f2e8d2', 'center', '600');
    if (ui && ui.hint && !ui.hintText) {
      c.fillStyle = 'rgba(44,107,82,0.95)'; rr(c, 872, 78, 138, 30, 9); c.fill();
      txt(c, 'HINT READY · H', 941, 94, 14, '#eafff2', 'center');
    }
  }

  function draw(c, s, ui, t) {
    // stone lamp-room wall
    c.fillStyle = grad(c, 0, 0, 0, 640, [[0, '#1d3238'], [0.6, '#16282e'], [1, '#0e1e24']]);
    c.fillRect(0, 0, 1024, 640);
    c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2;
    for (var by = 96; by < 640; by += 54) {
      c.beginPath(); c.moveTo(0, by); c.lineTo(1024, by); c.stroke();
    }
    for (var bx = 40; bx < 1024; bx += 92) {
      c.beginPath(); c.moveTo(bx, 48); c.lineTo(bx, 640); c.stroke();
    }
    // floor + creeping tide water
    c.fillStyle = '#2a2118'; c.fillRect(0, 584, 1024, 56);
    var tide = 14 + s.drumsLost * 13 + Math.min(16, s.steps);
    c.fillStyle = 'rgba(23,96,120,0.78)';
    c.beginPath(); c.moveTo(0, 640);
    for (var x = 0; x <= 1024; x += 32) {
      c.lineTo(x, 640 - tide + Math.sin(x * 0.03 + t * 2.6) * 3.6);
    }
    c.lineTo(1024, 640); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(170,230,245,0.8)'; c.lineWidth = 2.6;
    c.beginPath();
    for (var x2 = 0; x2 <= 1024; x2 += 32) {
      var y2 = 640 - tide + Math.sin(x2 * 0.03 + t * 2.6) * 3.6;
      if (x2 === 0) c.moveTo(x2, y2); else c.lineTo(x2, y2);
    }
    c.stroke();
    // tide gauge, giant, left edge
    c.fillStyle = 'rgba(8,22,28,0.85)'; rr(c, 10, 120, 30, 300, 8); c.fill();
    var fillH = 60 + s.drumsLost * 62 + Math.min(70, s.steps * 2);
    c.fillStyle = '#2e9db8'; rr(c, 15, 420 - fillH, 20, fillH, 5); c.fill();
    c.strokeStyle = '#9fc4c9'; c.lineWidth = 2; rr(c, 10, 120, 30, 300, 8); c.stroke();
    txt(c, 'TIDE', 25, 106, 13, '#9fd4e6', 'center');

    drawWindow(c, s, t);
    drawLens(c, s, t);
    drawBell(c, s, t);
    drawDoor(c, s, t);
    drawCabinet(c, s, t);
    drawPillars(c, s);
    drawFurniture(c, s, t);
    drawKeypad(c, s);
    drawBeam(c, s, t);
    drawWren(c, s, t);
    drawCard(c, s);
    drawHud(c, s, ui);

    if (s.escaped || s.dark) {
      c.fillStyle = s.dark ? 'rgba(2,6,10,0.72)' : 'rgba(20,30,20,0.34)';
      c.fillRect(0, 48, 1024, 554);
      var grade = root.DrowningBell.grade(s);
      c.fillStyle = 'rgba(8,22,28,0.94)';
      rr(c, 252, 238, 520, 150, 18); c.fill();
      c.strokeStyle = s.dark ? '#e84a3c' : '#78f0be'; c.lineWidth = 4;
      rr(c, 252, 238, 520, 150, 18); c.stroke();
      txt(c, s.dark ? 'THE LAMP DIES' : 'ESCAPED AT DAWN', 512, 282, 40,
        s.dark ? '#ff9a7a' : '#eafff2', 'center');
      txt(c, s.dark
        ? 'grade DARK · 0/3 drums · clues ' + s.clues + '/14'
        : 'GRADE ' + grade + ' · ' + (3 - s.drumsLost) + '/3 drums whole · clues ' + s.clues + '/14',
        512, 326, 21, '#ffd98a', 'center');
      txt(c, s.dark ? 'Maren finds only dark water. R to try again.'
        : 'Maren\'s boat, gulls, and a keeper to answer to. R to replay.',
        512, 358, 16.5, '#cfe3e6', 'center', '600');
    }
    if (ui && ui.paused) {
      c.fillStyle = 'rgba(4,12,16,0.66)'; c.fillRect(0, 0, 1024, 640);
      txt(c, 'PAUSED — P to resume', 512, 320, 34, '#ffe9c8', 'center');
    }
  }

  root.DrowningBellScene = { draw: draw, HOTSPOTS: HOTSPOTS, cardButtons: cardButtons };
})(typeof window !== 'undefined' ? window : globalThis);
