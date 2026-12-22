// scene.js — THE GLASS-EYE ROOM: one moonlit taxidermy parlour filling the
// frame. Locks are places (cabinet dials, hatch keypad, bolted door), the
// apprentice acts in-world with a lantern, mounts watch. Small HUD only.
// SPDX-License-Identifier: MIT
(function (root) {
  'use strict';
  var W = 1024, H = 640;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function poly(c, pts, fill) { c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } }
  function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } }
  function txt(c, s, x, y, size, color, align, weight, spacing) {
    c.fillStyle = color; c.font = (weight || 700) + ' ' + size + 'px Georgia, "Times New Roman", serif';
    c.textAlign = align || 'left'; c.textBaseline = 'middle';
    if (spacing) { try { c.letterSpacing = spacing + 'px'; } catch (e) {} }
    c.fillText(s, x, y); try { c.letterSpacing = '0px'; } catch (e) {}
  }
  function grad(c, x0, y0, x1, y1, stops) { var g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function grain(c, x, y, w, h, n, col) { // deterministic material texture
    c.strokeStyle = col; c.lineWidth = 1.1;
    for (var i = 0; i < n; i++) { var gy = y + ((i * 37) % Math.max(8, h - 6)) + 3, wob = ((i * 53) % 9) - 4;
      c.beginPath(); c.moveTo(x + 4, gy); c.quadraticCurveTo(x + w / 2, gy + wob, x + w - 4, gy - wob * 0.5); c.stroke(); }
  }
  function speckle(c, x, y, w, h, n) {
    for (var i = 0; i < n; i++) { var sx = x + ((i * 97) % w), sy = y + ((i * 61) % h);
      c.fillStyle = i % 3 ? 'rgba(0,0,0,.16)' : 'rgba(210,225,215,.05)'; c.fillRect(sx, sy, 3, 2); }
  }

  // ---- room shell -------------------------------------------------------
  function room(c, t) {
    c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#0a1214'], [0.55, '#10201f'], [1, '#06090a']]); c.fillRect(0, 0, W, H);
    // back wall (deep teal plaster, wainscot)
    c.fillStyle = grad(c, 0, 60, 0, 480, [[0, '#1b3033'], [0.55, '#112224'], [1, '#081314']]); c.fillRect(150, 62, 724, 416);
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(150, 62, 724, 14); c.fillStyle = 'rgba(201,162,90,.35)'; c.fillRect(150, 76, 724, 2); // picture rail shadow
    c.fillStyle = '#0e1a1c'; c.fillRect(150, 392, 724, 86);
    c.fillStyle = '#2a4446'; c.fillRect(150, 388, 724, 5); speckle(c, 156, 68, 712, 314, 130);
    for (var i = 0; i < 9; i++) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.strokeRect(166 + i * 80, 402, 62, 62); }
    // side walls in perspective
    poly(c, [[0, 0], [150, 62], [150, 478], [0, 640]], '#0c1a1c');
    poly(c, [[1024, 0], [874, 62], [874, 478], [1024, 640]], '#091517');
    poly(c, [[0, 0], [1024, 0], [874, 62], [150, 62]], '#0b1618');
    // ceiling beams
    c.fillStyle = '#08100f';
    [210, 420, 630].forEach(function (x) { poly(c, [[x, 0], [x + 34, 0], [x + 26, 64], [x - 6, 64]], '#08100f'); });
    // floor boards converging
    poly(c, [[0, 640], [150, 478], [874, 478], [1024, 640]], grad(c, 0, 478, 0, 640, [[0, '#1c130c'], [1, '#0a0605']]));
    c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2;
    for (var b = 0; b <= 10; b++) { c.beginPath(); c.moveTo(150 + b * 72.4, 478); c.lineTo(b * 112 - 40, 640); c.stroke(); }
    [500, 532, 572].forEach(function (y) { c.beginPath(); c.moveTo(150 - (y - 478) * 0.92, y); c.lineTo(874 + (y - 478) * 0.92, y); c.stroke(); });
    // worn rug
    poly(c, [[300, 512], [720, 512], [790, 622], [230, 622]], '#2b1619');
    poly(c, [[322, 522], [700, 522], [758, 610], [264, 610]], '#381d20');
    c.strokeStyle = 'rgba(201,162,90,.5)'; c.lineWidth = 2;
    poly(c, [[322, 522], [700, 522], [758, 610], [264, 610]]); c.stroke();
    c.strokeStyle = 'rgba(201,162,90,.28)'; c.lineWidth = 1.4;
    for (var rd = 0; rd < 5; rd++) { var rx = 380 + rd * 66; poly(c, [[rx, 540], [rx + 24, 566], [rx, 592], [rx - 24, 566]]); c.stroke(); }
    // moon window, back-left, with shaft
    c.fillStyle = '#0a1418'; rr(c, 196, 96, 118, 196, 52); c.fill();
    var mg = c.createRadialGradient(255, 150, 8, 255, 190, 130);
    mg.addColorStop(0, '#dfe9e4'); mg.addColorStop(0.35, '#8fb0ac'); mg.addColorStop(1, '#22383c');
    c.fillStyle = mg; rr(c, 204, 104, 102, 180, 46); c.fill();
    ell(c, 278, 140, 30, 30, 'rgba(230,242,238,.28)'); ell(c, 278, 140, 22, 22, '#f4f7ef'); ell(c, 270, 134, 5, 5, 'rgba(160,175,170,.6)'); ell(c, 286, 150, 4, 4, 'rgba(160,175,170,.5)');
    c.strokeStyle = 'rgba(8,16,18,.85)'; c.lineCap = 'round';
    c.lineWidth = 5; c.beginPath(); c.moveTo(204, 262); c.quadraticCurveTo(248, 210, 306, 168); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.moveTo(246, 218); c.quadraticCurveTo(262, 192, 292, 182); c.moveTo(232, 232); c.quadraticCurveTo(222, 206, 206, 196); c.stroke();
    c.fillStyle = '#0a1418'; c.fillRect(250, 104, 7, 180); c.fillRect(204, 186, 102, 7);
    c.save(); c.globalCompositeOperation = 'lighter';
    poly(c, [[210, 290], [310, 290], [580, 610], [320, 628]], 'rgba(150,190,185,0.30)');
    poly(c, [[232, 290], [288, 290], [480, 596], [356, 606]], 'rgba(185,220,214,0.26)');
    ell(c, 452, 606, 170, 22, 'rgba(170,205,200,0.18)'); ell(c, 452, 606, 90, 12, 'rgba(210,235,230,0.14)');
    c.restore();
    c.strokeStyle = 'rgba(210,225,220,.28)'; c.lineWidth = 1.2;
    [[150, 62, 1], [874, 62, -1]].forEach(function (w) {
      for (var r = 18; r <= 62; r += 15) { c.beginPath(); c.arc(w[0], w[1], r, w[2] > 0 ? 0 : Math.PI / 2, w[2] > 0 ? Math.PI / 2 : Math.PI); c.stroke(); }
      for (var a = 0; a <= 4; a++) { var ang = (w[2] > 0 ? 0 : Math.PI / 2) + a * Math.PI / 8; c.beginPath(); c.moveTo(w[0], w[1]); c.lineTo(w[0] + Math.cos(ang) * 64, w[1] + Math.sin(ang) * 64); c.stroke(); }
    });
    c.save(); c.globalCompositeOperation = 'lighter';
    ell(c, 512, 502, 260, 28, 'rgba(255,170,80,.13)'); ell(c, 700, 496, 110, 16, 'rgba(255,170,80,.10)'); ell(c, 752, 300, 160, 95, 'rgba(255,150,70,.08)'); ell(c, 512, 360, 200, 120, 'rgba(255,180,94,.05)');
    ell(c, 255, 300, 120, 130, 'rgba(150,190,185,.06)'); c.restore();
    // hanging hooks + a caged shape, ceiling silhouettes
    c.strokeStyle = 'rgba(4,8,9,.9)'; c.lineWidth = 3;
    [[352, 118], [648, 96], [792, 132]].forEach(function (hk) {
      c.beginPath(); c.moveTo(hk[0], 0); c.lineTo(hk[0], hk[1]); c.stroke();
      c.beginPath(); c.arc(hk[0] + 7, hk[1] + 8, 8, Math.PI * 0.9, Math.PI * 2.15); c.stroke();
    });
    c.strokeStyle = 'rgba(4,8,9,.75)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(648, 96); c.lineTo(648, 118); c.stroke();
    ell(c, 648, 140, 17, 23, 'rgba(5,10,11,.88)');
    c.strokeStyle = 'rgba(150,190,185,.20)';
    [-12, -6, 0, 6, 12].forEach(function (d) { c.beginPath(); c.moveTo(648 + d, 119); c.lineTo(648 + d * 1.25, 161); c.stroke(); });
    // dust in the shaft
    c.fillStyle = 'rgba(220,235,230,.5)';
    for (var d = 0; d < 26; d++) { var dx = 280 + ((d * 67 + t * 6) % 240), dy = 300 + ((d * 41 + t * 11) % 280); c.fillRect(dx, dy, 2, 2); }
  }

  // ---- specimen jars on shelves ----------------------------------------
  function jar(c, x, y, s, moths, cracked, seed) {
    c.fillStyle = 'rgba(140,180,175,.16)'; rr(c, x, y, 34 * s, 52 * s, 7 * s); c.fill();
    c.strokeStyle = 'rgba(190,220,215,.45)'; c.lineWidth = 1.6; rr(c, x, y, 34 * s, 52 * s, 7 * s); c.stroke();
    c.fillStyle = 'rgba(62,96,90,.38)'; c.fillRect(x + 3 * s, y + 16 * s, 28 * s, 33 * s); // formaldehyde
    c.fillStyle = '#6d5326'; c.fillRect(x + 4 * s, y - 6 * s, 26 * s, 8 * s); // cork lid
    // pale shape inside
    ell(c, x + 17 * s, y + 36 * s, 9 * s, 13 * s, 'rgba(178,168,146,.42)');
    ell(c, x + 17 * s, y + 24 * s, 6 * s, 6 * s, 'rgba(190,180,158,.45)');
    ell(c, x + 14.5 * s, y + 23 * s, 1.6 * s, 1.6 * s, '#10161a'); ell(c, x + 19.5 * s, y + 23 * s, 1.6 * s, 1.6 * s, '#10161a');
    for (var m = 0; m < moths; m++) { // drowned moths, countable
      var mx = x + (8 + ((seed + m * 9) % 18)) * s, my = y + (20 + ((seed * 3 + m * 7) % 22)) * s;
      ell(c, mx - 3 * s, my, 3.4 * s, 1.8 * s, 'rgba(232,222,195,.9)');
      ell(c, mx + 3 * s, my, 3.4 * s, 1.8 * s, 'rgba(232,222,195,.9)');
      ell(c, mx, my, 1.2 * s, 2.6 * s, '#8a7648');
    }
    if (cracked) {
      c.strokeStyle = 'rgba(240,250,248,.85)'; c.lineWidth = 1.4; c.beginPath();
      c.moveTo(x + 6 * s, y + 8 * s); c.lineTo(x + 16 * s, y + 22 * s); c.lineTo(x + 11 * s, y + 34 * s); c.lineTo(x + 22 * s, y + 46 * s);
      c.moveTo(x + 16 * s, y + 22 * s); c.lineTo(x + 27 * s, y + 28 * s); c.stroke();
      c.fillStyle = 'rgba(120,170,160,.35)'; ell(c, x + 17 * s, y + 54 * s, 20 * s, 3.5 * s, 'rgba(120,170,160,.35)');
    }
    c.fillStyle = 'rgba(255,255,255,.20)'; c.fillRect(x + 5 * s, y + 6 * s, 4 * s, 40 * s);
  }
  function shelves(c, s) {
    // high shelf of jars across back wall right of window
    c.fillStyle = '#1c130c'; c.fillRect(640, 168, 224, 9); c.fillRect(640, 252, 224, 9);
    var counts = [2, 0, 3, 1, 2];
    counts.forEach(function (m, i) { jar(c, 650 + i * 44, 112, 1, m, s.cracked > i + 1, i * 7 + 3); });
    [1, 4, 0, 2].forEach(function (m, i) { jar(c, 662 + i * 52, 196, 1, m, false, i * 11 + 5); });
  }

  // ---- mounts (the watchers) --------------------------------------------
  function eyeGlint(c, x, y, r, t, seed) {
    ell(c, x, y, r, r, '#0a0d0f');
    var gx = Math.sin(t * 0.7 + seed) * r * 0.35;
    ell(c, x + gx, y - r * 0.3, r * 0.46, r * 0.46, 'rgba(255,244,205,.98)');
    ell(c, x + gx, y - r * 0.3, r * 0.2, r * 0.2, '#ffffff');
  }
  function deer(c, s, t) {
    var x = 512, y = 146, turned = s.eyesClosed.deer;
    // plaque
    ell(c, x + 7, y + 42, 54, 68, 'rgba(0,0,0,.5)'); ell(c, x, y + 34, 52, 66, '#2a1c10'); ell(c, x, y + 34, 44, 58, '#3a2817');
    if (turned) { txt(c, 'TURNED', x, y + 30, 16, 'rgba(220,200,160,.8)', 'center', 400); return; }
    // antlers
    c.strokeStyle = '#d8c49c'; c.lineWidth = 6; c.lineCap = 'round';
    [-1, 1].forEach(function (d) {
      c.beginPath(); c.moveTo(x + d * 16, y - 18); c.quadraticCurveTo(x + d * 62, y - 58, x + d * 80, y - 84); c.stroke();
      c.lineWidth = 3.4;
      [[40, -44, 58, -78], [62, -66, 88, -84], [26, -30, 30, -66]].forEach(function (b) {
        c.beginPath(); c.moveTo(x + d * b[0], y + b[1]); c.lineTo(x + d * b[2], y + b[3]); c.stroke();
      }); c.lineWidth = 5;
    });
    // head
    poly(c, [[x - 26, y - 22], [x + 26, y - 22], [x + 17, y + 34], [x + 8, y + 66], [x - 8, y + 66], [x - 17, y + 34]], '#5d4226');
    poly(c, [[x - 26, y - 22], [x, y - 26], [x, y + 66], [x - 8, y + 66], [x - 17, y + 34]], '#6d4f2e');
    poly(c, [[x - 26, y - 14], [x - 52, y - 30], [x - 44, y + 2], [x - 24, y + 6]], '#6b4e2e'); // ears
    poly(c, [[x + 26, y - 14], [x + 52, y - 30], [x + 44, y + 2], [x + 24, y + 6]], '#6b4e2e');
    ell(c, x, y + 60, 11, 8, '#2c1d12'); ell(c, x - 4, y + 58, 2.6, 2, '#0d0906'); ell(c, x + 4, y + 58, 2.6, 2, '#0d0906');
    poly(c, [[x - 17, y + 10], [x, y + 20], [x, y + 58], [x - 8, y + 66]], 'rgba(60,38,18,.35)');
    eyeGlint(c, x - 15, y + 2, 7.4, t, 1); eyeGlint(c, x + 15, y + 2, 7.4, t, 2);
  }
  function fox(c, s, t) {
    var x = 196, y = 356, turned = s.eyesClosed.fox;
    ell(c, x + 7, y + 8, 60, 76, 'rgba(0,0,0,.5)'); ell(c, x, y, 58, 74, '#2a1c10'); ell(c, x, y, 50, 66, '#3a2817');
    if (turned) { txt(c, 'TURNED', x, y, 16, 'rgba(220,200,160,.8)', 'center', 400); tag(c, x + 34, y + 58, 4, s.found.foxTag); return; }
    poly(c, [[x - 34, y - 26], [x - 44, y - 66], [x - 8, y - 40]], '#653218'); // ears
    poly(c, [[x + 34, y - 26], [x + 44, y - 66], [x + 8, y - 40]], '#653218');
    poly(c, [[x - 36, y - 30], [x + 36, y - 30], [x + 20, y + 26], [x, y + 58], [x - 20, y + 26]], '#743a1a');
    poly(c, [[x - 20, y + 26], [x + 20, y + 26], [x, y + 58]], '#a89068');
    ell(c, x, y + 50, 7, 5.5, '#17100b');
    c.strokeStyle = 'rgba(90,40,14,.55)'; c.lineWidth = 2;
    [-24, -12, 12, 24].forEach(function (d) { c.beginPath(); c.moveTo(x + d, y - 24); c.quadraticCurveTo(x + d * 0.8, y + 2, x + d * 0.45, y + 24); c.stroke(); });
    eyeGlint(c, x - 16, y - 6, 7, t, 3); eyeGlint(c, x + 16, y - 6, 7, t, 4);
    c.strokeStyle = 'rgba(60,30,12,.7)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x, y + 54); c.lineTo(x, y + 62); c.stroke();
    tag(c, x + 34, y + 58, 4, s.found.foxTag);
  }
  function tag(c, x, y, dots, seen) {
    c.save(); c.translate(x, y); c.rotate(0.16);
    c.fillStyle = seen ? '#e6d7ae' : '#c9b98d'; rr(c, -17, -11, 34, 22, 3); c.fill();
    c.strokeStyle = '#7a6438'; c.lineWidth = 1.2; rr(c, -17, -11, 34, 22, 3); c.stroke();
    ell(c, -12, 0, 2.4, 2.4, '#5a4826');
    for (var i = 0; i < dots; i++) ell(c, -4 + i * 7 - (dots - 4) * 3.5, 0, 2.3, 2.3, '#241a0e');
    c.restore();
  }
  function owl(c, s, t) {
    var x = 700, y = 356, turned = s.eyesClosed.owl;
    // perch stand
    c.fillStyle = '#241708'; c.fillRect(x - 4, y + 52, 8, 74); ell(c, x, y + 130, 40, 9, '#1c1208');
    c.strokeStyle = '#4a3418'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 52, y + 54); c.lineTo(x + 52, y + 46); c.stroke();
    if (turned) {
      ell(c, x, y, 40, 54, '#5d4a30'); txt(c, 'TURNED', x, y, 16, 'rgba(230,215,180,.85)', 'center', 400);
      if (s.found.owlTag) tag(c, x + 40, y + 44, 2, true);
      return;
    }
    ell(c, x, y + 8, 42, 56, '#3d2e1a');                       // body
    ell(c, x, y + 22, 30, 40, '#665231');                      // breast
    c.strokeStyle = 'rgba(50,38,20,.55)'; c.lineWidth = 2;     // feather scallops
    for (var r = 0; r < 4; r++) for (var i = -2; i <= 2; i++) {
      c.beginPath(); c.arc(x + i * 13, y + 6 + r * 14, 7, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    }
    poly(c, [[x - 34, y - 34], [x - 40, y - 62], [x - 12, y - 44]], '#5d4a30'); // ear tufts
    poly(c, [[x + 34, y - 34], [x + 40, y - 62], [x + 12, y - 44]], '#5d4a30');
    ell(c, x - 16, y - 26, 17, 19, '#97835f'); ell(c, x + 16, y - 26, 17, 19, '#97835f'); // face discs
    eyeGlint(c, x - 16, y - 27, 9.2, t, 5); eyeGlint(c, x + 16, y - 27, 9.2, t, 6);
    poly(c, [[x - 5, y - 14], [x + 5, y - 14], [x, y - 4]], '#2c2114'); // beak
    // seam down the breast; opens once searched
    c.strokeStyle = s.found.owlTag ? '#1d1409' : 'rgba(35,25,14,.8)'; c.lineWidth = 2.4;
    c.setLineDash(s.found.owlTag ? [] : [5, 4]);
    c.beginPath(); c.moveTo(x, y - 2); c.lineTo(x + (s.found.owlTag ? 7 : 0), y + 52); c.stroke(); c.setLineDash([]);
    if (s.found.owlTag) tag(c, x + 40, y + 44, 2, true);
    // talons
    c.strokeStyle = '#c9a86a'; c.lineWidth = 3;
    [-14, 14].forEach(function (d) { c.beginPath(); c.moveTo(x + d, y + 58); c.lineTo(x + d - 6, y + 66); c.moveTo(x + d, y + 58); c.lineTo(x + d + 6, y + 66); c.stroke(); });
  }
  function heron(c, s, t) {
    var x = 806, y = 420;
    ell(c, x, y + 66, 34, 8, '#160f08');
    c.strokeStyle = '#3d4a52'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 6, y + 64); c.lineTo(x - 4, y + 6); c.moveTo(x + 8, y + 64); c.lineTo(x + 6, y + 6); c.stroke();
    ell(c, x, y - 16, 30, 42, '#3f4f58');                       // body
    c.strokeStyle = 'rgba(190,220,225,.5)'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y - 16, 30, -2.4, -0.7); c.stroke(); // moon rim
    poly(c, [[x - 28, y - 40], [x + 6, y - 52], [x + 22, y + 8], [x - 6, y + 22]], '#2f3e46'); // folded wing
    c.strokeStyle = '#3f4f58'; c.lineWidth = 11; c.lineCap = 'round'; // S neck
    c.beginPath(); c.moveTo(x + 14, y - 44); c.quadraticCurveTo(x + 40, y - 78, x + 22, y - 112); c.stroke();
    ell(c, x + 24, y - 116, 13, 10, '#4d5f69');
    poly(c, [[x + 34, y - 120], [x + 78, y - 108], [x + 34, y - 108]], '#c9a24a'); // dagger beak
    eyeGlint(c, x + 26, y - 118, 3.6, t, 7);
    tag(c, x - 30, y + 34, 9, s.found.heronTag);
  }

  // ---- cabinet (lock 1: three dials are a place) ------------------------
  function cabinet(c, s, t) {
    var x = 424, y = 252, w = 198, h = 216;
    c.fillStyle = 'rgba(0,0,0,.45)'; ell(c, x + w / 2, y + h + 12, w / 2 + 16, 14, 'rgba(0,0,0,.45)');
    c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, x + 10, y + 12, w, h, 8); c.fill();
    c.fillStyle = grad(c, x, y, x + w, y, [[0, '#2c1c0d'], [0.5, '#43301a'], [1, '#1f1308']]);
    rr(c, x, y, w, h, 8); c.fill();
    c.strokeStyle = '#7d5628'; c.lineWidth = 3; rr(c, x, y, w, h, 8); c.stroke();
    c.fillStyle = 'rgba(255,205,140,.16)'; c.fillRect(x + 6, y + 3, w - 12, 4);
    grain(c, x + 6, y + 150, w - 12, 60, 8, 'rgba(0,0,0,.22)'); grain(c, x + 6, y + 28, w - 12, 116, 5, 'rgba(255,200,130,.05)');
    if (s.cabinetOpen) { c.fillStyle = 'rgba(24,52,28,.94)'; rr(c, x + w / 2 - 82, y - 16, 164, 30, 8); c.fill(); c.strokeStyle = '#8fd07e'; c.lineWidth = 1.8; rr(c, x + w / 2 - 82, y - 16, 164, 30, 8); c.stroke(); ell(c, x + w / 2 - 66, y - 1, 5, 5, '#8fd07e'); txt(c, 'CABINET OPEN', x + w / 2 + 8, y, 16, '#d8f2cf', 'center', 800, 1); }
    // brass eye medallion on the pediment — the room's mark, no label
    ell(c, x + w / 2, y + 19, 30, 13, '#17100a'); ell(c, x + w / 2, y + 19, 26, 10.5, '#8a6a34');
    ell(c, x + w / 2, y + 19, 9, 9, '#0d0a06'); ell(c, x + w / 2 + 3, y + 16, 3, 3, 'rgba(255,240,200,.95)');
    c.strokeStyle = 'rgba(201,162,90,.65)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 18, y + 19); c.lineTo(x + w / 2 - 38, y + 19); c.moveTo(x + w / 2 + 38, y + 19); c.lineTo(x + w - 18, y + 19); c.stroke();
    // glass doors
    [x + 12, x + w / 2 + 3].forEach(function (dx) {
      c.fillStyle = s.cabinetOpen ? '#0d1512' : 'rgba(120,165,160,.20)';
      rr(c, dx, y + 34, w / 2 - 18, 112, 5); c.fill();
      c.strokeStyle = '#6d4a22'; c.lineWidth = 2.4; rr(c, dx, y + 34, w / 2 - 18, 112, 5); c.stroke();
    });
    if (s.cabinetOpen) {
      c.save(); c.globalCompositeOperation = 'lighter'; ell(c, x + w / 2, y + 92, 132, 76, 'rgba(255,190,100,.20)'); c.restore();
      // the four counted jars, moths visible, brass key gone/taken
      [3, 1, 4, 2].forEach(function (m, i) { jar(c, x + 22 + i * 44, y + 60, 0.94, m, false, i * 13 + 2); });
      // doors swung open
      poly(c, [[x + 12, y + 34], [x - 30, y + 54], [x - 30, y + 168], [x + 12, y + 146]], 'rgba(110,155,150,.28)');
      poly(c, [[x + w - 12, y + 34], [x + w + 30, y + 54], [x + w + 30, y + 168], [x + w - 12, y + 146]], 'rgba(110,155,150,.28)');
    } else {
      // murk shapes behind glass + glare
      for (var i = 0; i < 4; i++) jar(c, x + 22 + i * 44, y + 60, 0.94, 0, false, i * 5);
      poly(c, [[x + 26, y + 146], [x + 80, y + 34], [x + 114, y + 34], [x + 60, y + 146]], 'rgba(200,230,225,.13)');
      poly(c, [[x + 122, y + 146], [x + 162, y + 34], [x + 180, y + 34], [x + 140, y + 146]], 'rgba(200,230,225,.08)');
      c.strokeStyle = 'rgba(10,8,5,.55)'; c.lineWidth = 3;
      [0.25, 0.5, 0.75].forEach(function (f) { c.beginPath(); c.moveTo(x + 12 + (w - 24) * f, y + 34); c.lineTo(x + 12 + (w - 24) * f, y + 146); c.stroke(); });
    }
    // three brass dials + commit lever
    s.dials.forEach(function (d, i) {
      var cx = x + 40 + i * 50, cy = y + 178;
      ell(c, cx, cy, 25, 25, '#1c1208'); ell(c, cx, cy, 21.5, 21.5, grad(c, cx - 20, cy - 20, cx + 20, cy + 20, [[0, '#e3c078'], [0.55, '#a87f36'], [1, '#6d5220']]));
      for (var k = 0; k < 10; k++) { var a = k / 10 * Math.PI * 2 - Math.PI / 2; ell(c, cx + Math.cos(a) * 14.5, cy + Math.sin(a) * 14.5, 1.5, 1.5, 'rgba(40,26,8,.8)'); }
      txt(c, String(d), cx, cy + 1, 25, '#241708', 'center', 800);
      txt(c, ['FOX', 'OWL', 'HERON'][i], cx, cy + 31, 11, 'rgba(217,184,120,.9)', 'center', 700, 2);
    });
    // lever
    var lx = x + w - 20, ly = y + 178;
    c.strokeStyle = '#8a6a34'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(lx, ly + 18); c.lineTo(lx + (s.cabinetOpen ? 14 : -4), ly - 22); c.stroke();
    ell(c, lx + (s.cabinetOpen ? 14 : -4), ly - 26, 9, 9, s.cabinetOpen ? '#7fae7a' : '#b8433a');
  }

  // ---- workbench ---------------------------------------------------------
  function bench(c, s, t) {
    var x = 52, y = 428;
    c.fillStyle = 'rgba(0,0,0,.4)'; ell(c, x + 130, y + 104, 150, 13, 'rgba(0,0,0,.4)');
    c.fillStyle = grad(c, x, y, x, y + 90, [[0, '#4a3018'], [1, '#2c1c0e']]);
    poly(c, [[x, y], [x + 268, y - 14], [x + 286, y + 16], [x + 14, y + 30]], '#453015'); // top
    c.fillRect(x + 16, y + 28, 252, 58); grain(c, x + 18, y + 30, 248, 54, 8, 'rgba(0,0,0,.3)');
    c.strokeStyle = '#6d4a22'; c.lineWidth = 2; c.strokeRect(x + 30, y + 40, 104, 36); c.strokeRect(x + 146, y + 40, 104, 36);
    ell(c, x + 82, y + 58, 5, 5, '#c9a24a'); ell(c, x + 198, y + 58, 5, 5, '#c9a24a');
    // tools: awls, scalpel, dish of glass eyes, half-stuffed stoat
    c.strokeStyle = '#b9c4c6'; c.lineWidth = 3; c.lineCap = 'round';
    [[70, 6, 118, -4], [84, 14, 132, 4]].forEach(function (l) { c.beginPath(); c.moveTo(x + l[0], y + l[1]); c.lineTo(x + l[2], y + l[3]); c.stroke(); });
    ell(c, x + 212, y + 4, 26, 8, '#1e2e33'); // eye dish
    for (var i = 0; i < 5; i++) { var ex = x + 196 + (i % 3) * 14, ey = y + Math.floor(i / 3) * 7; ell(c, ex, ey, 3.6, 3.6, '#9a8c6e'); ell(c, ex, ey, 1.5, 1.5, '#10161a'); }
    ell(c, x + 120, y - 8, 42, 15, '#5d452a'); // stoat body
    ell(c, x + 162, y - 14, 14, 11, '#8a6a42'); poly(c, [[x + 168, y - 22], [x + 176, y - 34], [x + 180, y - 20]], '#8a6a42');
    eyeGlint(c, x + 166, y - 15, 3, t, 8);
    c.strokeStyle = 'rgba(30,20,10,.8)'; c.setLineDash([4, 3]); c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 92, y - 16); c.quadraticCurveTo(x + 122, y - 24, x + 150, y - 16); c.stroke(); c.setLineDash([]);
    if (!s.items.includes('needle')) { // bone needle glints until taken
      var gl = 0.55 + 0.45 * Math.sin(t * 3);
      c.strokeStyle = 'rgba(245,238,215,' + gl + ')'; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(x + 52, y + 18); c.quadraticCurveTo(x + 78, y + 8, x + 104, y + 16); c.stroke();
      ell(c, x + 104, y + 16, 3, 3, 'rgba(245,238,215,' + gl + ')');
    }
  }

  // ---- floor hatch + keypad post (lock 2) --------------------------------
  function hatch(c, s, t) {
    var x = 438, y = 540;
    poly(c, [[x, y], [x + 196, y], [x + 232, y + 58], [x - 36, y + 58]], '#14100c');
    if (s.hatchOpen) {
      poly(c, [[x + 8, y + 4], [x + 188, y + 4], [x + 218, y + 54], [x - 22, y + 54]], grad(c, 0, y, 0, y + 58, [[0, '#0a2e3a'], [1, '#1d5a6e']]));
      c.save(); c.globalCompositeOperation = 'lighter'; ell(c, x + 98, y + 34, 150, 30, 'rgba(120,210,225,.28)'); c.restore();
      // cold shapes + hanging key glint
      c.strokeStyle = 'rgba(160,200,205,.5)'; c.lineWidth = 3;
      [40, 90, 140].forEach(function (d) { c.beginPath(); c.moveTo(x + d, y + 6); c.lineTo(x + d + 6, y + 34); c.stroke(); ell(c, x + d + 6, y + 40, 9, 13, 'rgba(170,205,210,.28)'); });
      if (!s.items.includes('doorKey')) { ell(c, x + 150, y + 26, 6, 6, 'none'); c.strokeStyle = '#e3c078'; c.lineWidth = 3; c.beginPath(); c.arc(x + 150, y + 24, 6, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x + 150, y + 30); c.lineTo(x + 150, y + 44); c.moveTo(x + 150, y + 40); c.lineTo(x + 158, y + 40); c.stroke(); }
      // lid thrown back
      poly(c, [[x, y], [x + 196, y], [x + 210, y - 44], [x + 14, y - 44]], '#2c2114');
      c.strokeStyle = '#6d4a22'; c.lineWidth = 2.4; poly(c, [[x, y], [x + 196, y], [x + 210, y - 44], [x + 14, y - 44]]); c.stroke();
      c.fillStyle = 'rgba(24,52,28,.94)'; rr(c, x - 92, y - 74, 160, 28, 8); c.fill(); c.strokeStyle = '#8fd07e'; c.lineWidth = 1.8; rr(c, x - 92, y - 74, 160, 28, 8); c.stroke(); ell(c, x - 76, y - 60, 5, 5, '#8fd07e'); txt(c, 'HATCH OPEN', x - 4, y - 59, 16, '#d8f2cf', 'center', 800, 1);
    } else {
      poly(c, [[x + 8, y + 4], [x + 188, y + 4], [x + 218, y + 54], [x - 22, y + 54]], grad(c, 0, y, 0, y + 58, [[0, '#3a2a16'], [1, '#241708']]));
      c.strokeStyle = '#6d4a22'; c.lineWidth = 2.4;
      [0.33, 0.66].forEach(function (f) { c.beginPath(); c.moveTo(x + 8 + 180 * f, y + 4); c.lineTo(x - 22 + 240 * f, y + 54); c.stroke(); });
      c.strokeStyle = 'rgba(190,225,230,.5)'; c.lineWidth = 2;
      poly(c, [[x + 8, y + 4], [x + 188, y + 4], [x + 218, y + 54], [x - 22, y + 54]]); c.stroke(); // frost rim
      ell(c, x + 60, y - 4, 52, 9, 'rgba(185,220,225,.13)'); ell(c, x + 140, y - 10, 64, 11, 'rgba(185,220,225,.10)'); // cold breath
      ell(c, x + 98, y + 30, 13, 9, '#17100a'); ell(c, x + 98, y + 30, 7, 4.6, '#c9a24a'); // ring handle
    }
    // keypad post beside hatch
    var kx = 650, ky = 436;
    c.fillStyle = 'rgba(0,0,0,.45)'; ell(c, kx + 36, ky + 150, 44, 9, 'rgba(0,0,0,.45)');
    c.fillStyle = '#1c130c'; c.fillRect(kx + 26, ky + 100, 12, 52);
    c.fillStyle = grad(c, kx, ky, kx + 64, ky, [[0, '#453218'], [1, '#241708']]); rr(c, kx, ky, 64, 104, 8); c.fill();
    c.strokeStyle = '#a87f36'; c.lineWidth = 2.4; rr(c, kx, ky, 64, 104, 8); c.stroke();
    c.fillStyle = s.hatchOpen ? '#274d2a' : '#0c1a1c'; rr(c, kx + 7, ky + 7, 50, 22, 4); c.fill();
    txt(c, s.hatchOpen ? 'OPEN' : (s.pin.length ? s.pin.map(function () { return '●'; }).join(' ') : '· · · ·'), kx + 32, ky + 19, 15, s.hatchOpen ? '#bfe6b8' : '#9fd8d2', 'center', 800);
    for (var r = 0; r < 3; r++) for (var col = 0; col < 3; col++) {
      var n = r * 3 + col + 1, bx = kx + 15 + col * 18, by = ky + 44 + r * 19;
      ell(c, bx, by + 1, 8.4, 8.4, '#120d08'); ell(c, bx, by, 7.6, 7.6, grad(c, bx - 7, by - 7, bx + 7, by + 7, [[0, '#e3c078'], [1, '#8a6a34']]));
      txt(c, String(n), bx, by + 1, 12, '#241708', 'center', 800);
    }
  }

  // ---- door (lock 3) ------------------------------------------------------
  function door(c, s, t) {
    var x = 866, y = 118, w = 142, h = 386;
    ell(c, x + w / 2, y + h + 16, w / 2 + 22, 13, 'rgba(0,0,0,.5)');
    if (s.escaped) { // dawn beyond
      c.fillStyle = grad(c, x, y, x, y + h, [[0, '#f6d9a0'], [0.6, '#e8a866'], [1, '#b06a3a']]); c.fillRect(x, y, w, h);
      ell(c, x + w / 2, y + 120, 30, 30, '#fff3d0');
      poly(c, [[x, y + h], [x + w, y + h], [x + w + 60, 640], [x - 130, 640]], 'rgba(246,205,140,.35)');
    }
    c.fillStyle = '#170f08'; c.fillRect(x - 10, y - 12, w + 20, 14);
    var swing = s.escaped ? -46 : 0;
    c.save(); c.translate(x, 0); c.transform(1, 0, swing / 900, 1, swing * 0.4, 0); c.translate(-x, 0);
    c.fillStyle = grad(c, x, y, x + w, y, [[0, '#2b1c0d'], [0.5, '#402c15'], [1, '#211407']]);
    c.fillRect(x, y, w, h);
    grain(c, x + 4, y + 6, w - 8, h - 12, 16, 'rgba(0,0,0,.18)');
    c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 2.4;
    [0.22, 0.5, 0.78].forEach(function (f) { c.beginPath(); c.moveTo(x + w * f, y); c.lineTo(x + w * f, y + h); c.stroke(); });
    [y + 34, y + 168, y + 302].forEach(function (py) { c.strokeStyle = '#6d4a22'; c.lineWidth = 2.6; c.strokeRect(x + 16, py, w - 32, 104); });
    // three bolts, opening with progress
    var bolts = [s.cabinetOpen, s.hatchOpen, s.escaped];
    bolts.forEach(function (open, i) {
      var by = y + 74 + i * 134;
      c.fillStyle = '#14100c'; rr(c, x - 6, by - 11, 58, 22, 5); c.fill();
      c.fillStyle = open ? '#7fae7a' : '#9aa4a6'; rr(c, x - 2 + (open ? -18 : 8), by - 7, 40, 14, 4); c.fill();
      if (open) { c.fillStyle = 'rgba(24,52,28,.92)'; rr(c, x + 56, by - 13, 76, 26, 7); c.fill(); c.strokeStyle = '#8fd07e'; c.lineWidth = 1.6; rr(c, x + 56, by - 13, 76, 26, 7); c.stroke(); ell(c, x + 68, by, 4.5, 4.5, '#8fd07e'); }
      txt(c, open ? 'OPEN' : 'LOCK ' + (i + 1), x + (open ? 100 : 96), by, open ? 15 : 13.5, open ? '#d8f2cf' : '#e8c9a0', 'center', 800, 1);
    });
    if (!s.escaped) { c.save(); c.globalCompositeOperation = 'lighter';
      c.fillStyle = 'rgba(190,220,225,.30)'; c.fillRect(x + 4, y + h - 5, w - 8, 4); // cold light under the door
      ell(c, x + w / 2, y + h + 4, w / 2, 7, 'rgba(170,205,215,.16)'); c.restore(); }
    ell(c, x + 24, y + 208, 11, 11, '#c9a24a'); ell(c, x + 24, y + 208, 5, 5, '#241708'); // knob
    if (s.items.includes('doorKey') && !s.escaped) {
      c.strokeStyle = '#e3c078'; c.lineWidth = 3.4; c.beginPath(); c.arc(x + 24, y + 232, 6, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(x + 24, y + 238); c.lineTo(x + 24, y + 254); c.moveTo(x + 24, y + 250); c.lineTo(x + 32, y + 250); c.stroke();
    }
    c.restore();
    if (s.escaped) txt(c, 'DAWN — OUT', x + w / 2, y - 26, 15, '#ffe2ae', 'center', 800, 2);
    if (s.found.rule && !s.escaped) txt(c, '“nothing leaves watched”', x + w / 2, y + h + 22, 13.5, 'rgba(230,225,205,.9)', 'center', 400);
  }

  // ---- apprentice with lantern -------------------------------------------
  function apprentice(c, s, t) {
    var pose = s.pose || (s.escaped ? 'door' : s.stage >= 3 ? 'owl' : s.stage >= 2 ? 'lever' : 'search');
    var x = pose === 'door' ? 792 : pose === 'owl' ? 588 : pose === 'lever' ? 344 : 318, base = 612, bob = Math.sin(t * 1.6) * 2.2;
    c.save(); c.translate(x, base); c.scale(1.54, 1.54); c.translate(-x, -base);
    var reach = s.stage >= 4 ? 0.4 : 1; // arm raised searching early, lowered late
    poly(c, [[x - 26, base + 2], [x + 34, base + 2], [x + 210, base + 16], [x + 60, base + 20]], 'rgba(0,0,0,.42)'); // long lantern shadow
    c.fillStyle = 'rgba(0,0,0,.55)'; ell(c, x, base + 8, 62, 12, 'rgba(0,0,0,.55)');
    // coat (long, dark green-brown), legs, boots
    poly(c, [[x - 30, base], [x - 22, base - 150 + bob], [x + 24, base - 150 + bob], [x + 38, base]], grad(c, x - 30, 0, x + 38, 0, [[0, '#101a10'], [0.55, '#1e2c1c'], [1, '#0c140d']]));
    poly(c, [[x - 30, base], [x - 4, base], [x - 6, base - 92], [x - 24, base - 92]], '#141c12');
    c.fillStyle = '#0d0a07'; c.fillRect(x - 34, base - 4, 30, 9); c.fillRect(x + 6, base - 4, 32, 9);
    // apron front
    poly(c, [[x - 16, base - 138 + bob], [x + 18, base - 138 + bob], [x + 24, base - 30], [x - 20, base - 30]], grad(c, x - 20, 0, x + 24, 0, [[0, 'rgba(62,52,36,.97)'], [0.65, 'rgba(102,86,60,.97)'], [1, 'rgba(140,116,80,.97)']]));
    c.strokeStyle = 'rgba(255,190,110,.75)'; c.lineWidth = 3; c.lineCap = 'round'; // lantern rim-light on coat edge
    c.beginPath(); c.moveTo(x + 24, base - 148 + bob); c.quadraticCurveTo(x + 34, base - 80, x + 37, base - 6); c.stroke();
    c.strokeStyle = 'rgba(160,205,200,.35)'; c.lineWidth = 2.4; // moon rim on the dark side
    c.beginPath(); c.moveTo(x - 22, base - 146 + bob); c.quadraticCurveTo(x - 29, base - 80, x - 29, base - 8); c.stroke();
    c.strokeStyle = 'rgba(90,70,40,.7)'; c.lineWidth = 2; c.strokeRect(x - 10, base - 84, 26, 30); // pocket
    // torso + head in profile, looking right toward the mounts
    ell(c, x + 2, base - 176 + bob, 21, 25, '#b98f66');
    poly(c, [[x - 20, base - 182 + bob], [x - 16, base - 206 + bob], [x + 16, base - 208 + bob], [x + 24, base - 186 + bob], [x + 10, base - 192 + bob], [x - 8, base - 190 + bob]], '#3a2a1a'); // hair
    poly(c, [[x - 22, base - 196 + bob], [x + 20, base - 200 + bob], [x + 30, base - 190 + bob], [x - 14, base - 188 + bob]], '#2e3a2a'); // flat cap
    poly(c, [[x - 20, base - 200 + bob], [x + 1, base - 202 + bob], [x + 1, base - 152 + bob], [x - 18, base - 154 + bob]], 'rgba(20,14,10,.38)'); // face half in shadow
    ell(c, x + 22, base - 172 + bob, 5, 7, '#c9a37c'); // nose profile
    ell(c, x + 12, base - 178 + bob, 2.8, 3.4, '#17110b');
    c.strokeStyle = '#5a3d22'; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 6, base - 186 + bob); c.lineTo(x + 17, base - 184 + bob); c.stroke(); // determined brow
    ell(c, x + 4, base - 166 + bob, 7, 5, 'rgba(190,120,80,.35)'); // lantern-warmed cheek
    c.strokeStyle = '#8a5f3d'; c.lineWidth = 2.4; c.beginPath(); c.arc(x + 14, base - 162 + bob, 6, 0.2, 1.7); c.stroke(); // mouth, uneasy
    poly(c, [[x - 22, base - 196 + bob], [x + 26, base - 192 + bob], [x + 22, base - 180 + bob], [x - 16, base - 184 + bob]], 'rgba(12,10,8,.42)'); // cap brim shadow over eyes
    // scarf
    poly(c, [[x - 18, base - 152 + bob], [x + 20, base - 152 + bob], [x + 14, base - 134 + bob], [x - 12, base - 134 + bob]], '#5e211e');
    poly(c, [[x - 14, base - 140 + bob], [x - 2, base - 138 + bob], [x - 8, base - 104 + bob], [x - 20, base - 108 + bob]], '#4c1a18'); // scarf tail
    // left arm holds lantern out; right arm reaches/searches
    var sway = Math.sin(t * 2.1) * 4;
    var lx = x + 46, ly = base - 118 + bob + sway * 0.4;
    c.strokeStyle = '#2c3d28'; c.lineWidth = 15; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + 14, base - 140 + bob); c.quadraticCurveTo(x + 38, base - 128 + bob, lx - 4, ly - 26); c.stroke();
    ell(c, lx - 4, ly - 26, 8, 8, '#b98f66');
    // acting arm: hand lands ON the thing being worked — lever, owl, door key
    var hand = { search: [x - 84, base - 152], lever: [x + 82, base - 128], owl: [x + 74, base - 172], door: [x + 66, base - 188] }[pose];
    var rx = hand[0], ry = hand[1] + Math.sin(t * 1.3) * 2;
    c.strokeStyle = '#24331f'; c.lineWidth = 14;
    c.beginPath(); c.moveTo(x - 14, base - 138 + bob);
    c.quadraticCurveTo((x - 14 + rx) / 2, Math.min(base - 116 + bob, ry - 18), rx, ry); c.stroke();
    ell(c, rx, ry, 8.5, 8.5, '#b98f66');
    if (pose === 'lever') { c.strokeStyle = 'rgba(255,214,140,.9)'; c.lineWidth = 3; c.beginPath(); c.arc(rx + 4, ry + 2, 15, -2.4, 0.9); c.stroke(); } // hand turning the dial
    if (s.items.includes('needle') && !s.found.owlTag) { // needle in searching hand
      c.strokeStyle = '#f5eed7'; c.lineWidth = 3; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 20, ry - 12); c.stroke();
    }
    // lantern + glow
    var flick = 0.9 + 0.1 * Math.sin(t * 9) + 0.05 * Math.sin(t * 23);
    c.save(); c.globalCompositeOperation = 'lighter';
    ell(c, lx + 30, base + 6, 170, 17, 'rgba(255,170,80,.14)');
    var g = c.createRadialGradient(lx, ly, 6, lx, ly, 330 * flick);
    g.addColorStop(0, 'rgba(255,196,96,.46)'); g.addColorStop(0.4, 'rgba(255,166,66,.18)'); g.addColorStop(1, 'rgba(255,150,50,0)');
    c.fillStyle = g; c.beginPath(); c.arc(lx, ly, 330 * flick, 0, 7); c.fill(); c.restore();
    c.strokeStyle = '#17110b'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx - 4, ly - 26); c.lineTo(lx, ly - 16); c.stroke();
    c.fillStyle = '#1a1208'; rr(c, lx - 18, ly - 19, 36, 47, 5); c.fill();
    c.fillStyle = grad(c, lx, ly - 12, lx, ly + 20, [[0, '#ffe9b0'], [1, '#f59a3c']]); rr(c, lx - 12, ly - 13, 24, 36, 4); c.fill();
    ell(c, lx, ly + 4, 5.5, 10 * flick, '#fff6da');
    c.fillStyle = '#120d07'; c.fillRect(lx - 20, ly - 24, 40, 7); c.fillRect(lx - 20, ly + 26, 40, 7);
    // moths around lantern
    for (var m = 0; m < 4; m++) {
      var a = t * (1.4 + m * 0.23) + m * 1.7, mr = 24 + 9 * Math.sin(t * 0.9 + m * 2);
      var mx = lx + Math.cos(a) * mr, my = ly + Math.sin(a * 1.3) * mr * 0.55;
      var flap = Math.abs(Math.sin(t * 14 + m * 3));
      ell(c, mx - 3, my, 3.4, 1.4 + flap * 2, 'rgba(210,196,165,.55)');
      ell(c, mx + 3, my, 3.4, 1.4 + flap * 2, 'rgba(210,196,165,.55)');
      ell(c, mx, my, 1.6, 3.4, '#8a7648');
    }
    c.restore();
  }

  function portrait(c, t) {
    var x = 66, y = 196;
    c.fillStyle = '#2a1c10'; rr(c, x - 46, y - 74, 92, 148, 6); c.fill();
    c.strokeStyle = '#c9a24a'; c.lineWidth = 3; rr(c, x - 46, y - 74, 92, 148, 6); c.stroke();
    c.fillStyle = grad(c, x, y - 68, x, y + 68, [[0, '#24383a'], [1, '#101d1f']]); rr(c, x - 38, y - 66, 76, 132, 4); c.fill();
    ell(c, x, y - 26, 21, 27, '#a8845e');
    poly(c, [[x - 21, y - 38], [x - 14, y - 58], [x + 14, y - 58], [x + 21, y - 38], [x + 8, y - 46], [x - 8, y - 46]], '#a89f8e'); // white hair
    poly(c, [[x - 13, y - 8], [x + 13, y - 8], [x + 7, y + 22], [x - 7, y + 22]], '#b3aa98'); // beard
    eyeGlint(c, x - 8, y - 28, 3.2, t, 11); eyeGlint(c, x + 8, y - 28, 3.2, t, 12);
    c.strokeStyle = '#5a4632'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(x - 14, y - 36); c.lineTo(x - 3, y - 33); c.moveTo(x + 14, y - 36); c.lineTo(x + 3, y - 33); c.stroke();
    poly(c, [[x - 30, y + 66], [x - 20, y + 18], [x + 20, y + 18], [x + 30, y + 66]], '#1c2426'); // coat
  }

  // ---- ledger: discoveries recorded in-room, worked not stated ---------
  function ledger(c, s) {
    // R11: notebook, not a panel — smaller, room art reads first; the
    // bottom strip is the chain state: three lock pips, checked as locks
    // fall, dots for clues found. No answers, only what you have worked out.
    var x = 318, y = 84, w = 134, h = 142;
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.021); c.translate(-x - w / 2, -y - h / 2);
    c.fillStyle = 'rgba(0,0,0,.5)'; rr(c, x + 5, y + 7, w, h, 6); c.fill();
    c.fillStyle = '#3a2817'; rr(c, x, y, w, h, 6); c.fill();
    c.fillStyle = grad(c, x, y, x, y + h, [[0, '#d8c69c'], [0.6, '#bfa87c'], [1, '#9d865c']]);
    rr(c, x + 6, y + 11, w - 12, h - 18, 4); c.fill();
    ell(c, x + w / 2, y + 8, 9, 6, '#8a6a34'); // clip
    txt(c, 'LEDGER', x + w / 2, y + 25, 15, '#4a3418', 'center', 800, 3);
    c.strokeStyle = 'rgba(122,100,56,.5)'; c.lineWidth = 1.1;
    [40, 60, 80].forEach(function (ly) { c.beginPath(); c.moveTo(x + 12, y + ly); c.lineTo(x + w - 12, y + ly); c.stroke(); });
    function dotsRow(label, n, row, known) {
      var ry = y + 51 + row * 20;
      txt(c, label, x + 13, ry, 12.5, '#4a3418', 'left', 800, 1);
      if (!known) { txt(c, '?', x + w - 20, ry, 16, '#8a3a2a', 'center', 800); return; }
      for (var d = 0; d < n; d++) ell(c, x + 62 + d * 6.6, ry, 3.1, 3.1, '#1c1206');
    }
    dotsRow('FOX', 4, 0, s.found.foxTag);
    dotsRow('OWL', 2, 1, s.found.owlTag);
    dotsRow('HERON', 9, 2, s.found.heronTag);
    if (s.found.jar1) {
      txt(c, 'JARS', x + 13, y + 105, 12.5, '#4a3418', 'left', 800, 1);
      [3, 1, 4, 2].forEach(function (m, j) {
        for (var d = 0; d < m; d++) ell(c, x + 64 + j * 17 + (d % 2) * 6, y + 101 + Math.floor(d / 2) * 7, 2.5, 2.5, '#5a6b3a');
      });
    } else txt(c, 'JARS  ?', x + 13, y + 105, 12.5, 'rgba(74,52,24,.7)', 'left', 800, 1);
    // chain strip: lock 1 dials -> lock 2 keypad -> lock 3 door
    var locks = [s.cabinetOpen, s.hatchOpen, s.escaped];
    var started = [s.found.foxTag || s.found.heronTag, s.found.jar1, s.items.includes('doorKey')];
    c.strokeStyle = 'rgba(74,52,24,.65)'; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(x + 34, y + h - 15); c.lineTo(x + w - 34, y + h - 15); c.stroke();
    locks.forEach(function (open, i) {
      var px = x + 34 + i * (w - 68) / 2, py = y + h - 15;
      ell(c, px, py, 12, 12, open ? '#2e5a2a' : started[i] ? '#8a6a34' : '#4a3a22');
      c.strokeStyle = open ? '#8fd07e' : '#d8c69c'; c.lineWidth = 2;
      c.beginPath(); c.arc(px, py, 12, 0, 7); c.stroke();
      txt(c, open ? '\u2713' : String(i + 1), px, py + 1, 14, '#f6e7c2', 'center', 800);
    });
    c.restore();
  }
  function hintTag(c, s, ui, t) {
    // Gated hint, shown not given: a sealed tag hanging by the ledger.
    // It only opens after a real stall — the tag says so, in-world.
    var x = 318, y = 234, w = 100, h = 40;
    c.strokeStyle = 'rgba(201,162,90,.7)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x + w / 2, y - 14); c.lineTo(x + w / 2, y); c.stroke();
    ell(c, x + w / 2, y - 15, 3.4, 3.4, '#c9a24a');
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(0.03); c.translate(-x - w / 2, -y - h / 2);
    c.fillStyle = ui.hint ? 'rgba(20,46,32,.96)' : 'rgba(22,16,10,.94)'; rr(c, x, y, w, h, 7); c.fill();
    c.strokeStyle = ui.hint ? '#8fd07e' : '#a87f36'; c.lineWidth = 1.8; rr(c, x, y, w, h, 7); c.stroke();
    if (ui.hint) {
      txt(c, 'HINT READY', x + w / 2, y + 14, 13.5, '#d8f2cf', 'center', 800, 1);
      txt(c, 'press H', x + w / 2, y + 30, 11, '#bfe6b8', 'center', 700, 1);
    } else {
      // little padlock glyph: shackle + body, no emoji
      c.strokeStyle = '#e3c078'; c.lineWidth = 2.2;
      c.beginPath(); c.arc(x + 17, y + 17, 5, Math.PI, 0); c.stroke();
      c.fillStyle = '#c9a24a'; rr(c, x + 10, y + 17, 14, 11, 2); c.fill();
      ell(c, x + 17, y + 22, 2, 2, '#241708');
      txt(c, 'HINT SEALED', x + 27, y + 14, 11.5, '#f0dfba', 'left', 800, 0.5);
      txt(c, 'opens if stuck', x + 28, y + 30, 10.5, 'rgba(240,223,186,.75)', 'left', 400, 0);
    }
    c.restore();
  }
  function itemIcon(c, id, x, y) {
    c.lineCap = 'round';
    if (id === 'needle') {
      c.strokeStyle = '#f5eed7'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(x - 11, y + 6); c.lineTo(x + 8, y - 6); c.stroke();
      ell(c, x + 6, y - 4, 3, 2, '#f5eed7'); ell(c, x + 6, y - 4, 1.2, 0.9, '#4a3418');
    } else if (id === 'awl') {
      c.strokeStyle = '#b9c4c6'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(x - 12, y + 8); c.lineTo(x + 13, y - 8); c.stroke();
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 14, y + 10); c.lineTo(x - 4, y + 3); c.stroke();
    } else if (id === 'chalk') {
      c.fillStyle = '#f2eee2'; rr(c, x - 13, y - 4, 26, 8, 3); c.fill();
      c.fillStyle = 'rgba(255,255,255,.7)'; ell(c, x + 15, y + 5, 4, 2.4, 'rgba(255,255,255,.55)');
    } else { // brass / door key
      c.strokeStyle = id === 'doorKey' ? '#e3c078' : '#c9a24a'; c.lineWidth = 3.4;
      c.beginPath(); c.arc(x - 8, y, 6.5, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(x - 2, y); c.lineTo(x + 14, y); c.moveTo(x + 9, y); c.lineTo(x + 9, y + 7); c.moveTo(x + 14, y); c.lineTo(x + 14, y + 8); c.stroke();
    }
  }
  // ---- HUD (small) ---------------------------------------------------------
  function hud(c, s, ui) {
    // title block top-left over side wall; the parlour rule stated up front
    txt(c, 'THE GLASS-EYE ROOM', 22, 27, 25.5, '#f6e7c2', 'left', 800, 1);
    txt(c, 'EVERY EYE WATCHES.', 24, 60, 21, '#ffb45e', 'left', 800, 1);
    c.fillStyle = 'rgba(201,162,90,.75)'; c.fillRect(24, 76, 238, 2);
    // counts centre-top + lock status strip (clean state feedback)
    c.fillStyle = 'rgba(6,10,11,.9)'; rr(c, 362, 6, 308, 46, 9); c.fill();
    c.strokeStyle = '#ffb45e'; c.lineWidth = 2.2; rr(c, 362, 6, 308, 46, 9); c.stroke();
    [['3', 'LOCKS', 414], ['14', 'CLUES', 516], ['4', 'ENDINGS', 618]].forEach(function (seg) {
      txt(c, seg[0], seg[2], 20, 28, '#ffb45e', 'center', 800, 0);
      txt(c, seg[1], seg[2], 42, 11, '#f6e7c2', 'center', 800, 2);
    });
    c.strokeStyle = 'rgba(255,180,94,.4)'; c.lineWidth = 1.2;
    [465, 567].forEach(function (dx) { c.beginPath(); c.moveTo(dx, 14); c.lineTo(dx, 44); c.stroke(); });
    // jar-loss pips + clue count
    for (var i = 0; i < 3; i++) jar(c, 812 + i * 30, 8, 0.66, 0, i < s.cracked, i * 3);
    txt(c, s.cracked >= 3 ? 'FLOODED' : s.cracked ? s.cracked + ' CRACKED' : '', 714, 35, 13, s.cracked ? '#f0a49a' : 'rgba(225,215,190,.92)', 'left', 800, 1);
    // sound + pause (visible controls)
    // sound/pause live as small footer icons (see footer) — top bar stays clean
    // hint-after-stall chip: a long stall, counted in minutes
    var dawn = Math.max(0, 3600 - Math.floor(ui.now / 1000));
    var dawnTxt = Math.floor(dawn / 60) + ':' + ('0' + (dawn % 60)).slice(-2);
    c.fillStyle = 'rgba(8,14,15,.72)'; rr(c, 26, 96, 132, 28, 8); c.fill();
    c.strokeStyle = 'rgba(150,190,185,.5)'; c.lineWidth = 1.2; rr(c, 26, 96, 132, 28, 8); c.stroke();
    txt(c, 'DAWN IN ' + dawnTxt, 92, 111, 13, '#ffd9a0', 'center', 800, 1);
    // hint state lives on the sealed tag by the ledger (hintTag), not HUD chrome
    // priced dilemma card (in-world tag, bottom-left) — decision + loss
    var card = dilemmaCard(s);
    if (card) {
      c.fillStyle = 'rgba(16,11,6,.94)'; rr(c, 18, 510, 258, 62, 9); c.fill(); c.fillStyle = '#b8433a'; c.fillRect(18, 510, 6, 62);
      c.strokeStyle = '#c9a24a'; c.lineWidth = 1.8; rr(c, 18, 510, 258, 62, 9); c.stroke();
      txt(c, card[0], 34, 530, 14.5, '#f0dfba', 'left', 800, 1);
      txt(c, card[1], 34, 555, 14.5, card[2] || '#f0a49a', 'left', 800, 1);
    }
    // ONE clean footer: found-object slots | log line | wrong-code rule
    c.fillStyle = 'rgba(7,12,13,.92)'; rr(c, 14, 584, 996, 46, 9); c.fill();
    c.strokeStyle = 'rgba(201,162,90,.55)'; c.lineWidth = 1.4; rr(c, 14, 584, 996, 46, 9); c.stroke();
    var slots = [['needle', 'NEEDLE'], ['awl', 'AWL'], ['brassKey', 'BRASS'], ['chalk', 'CHALK'], ['doorKey', 'DOOR KEY']];
    slots.forEach(function (sl, i) {
      var sx = 22 + i * 80, have = s.items.includes(sl[0]);
      c.fillStyle = have ? 'rgba(90,70,34,.85)' : 'rgba(255,255,255,.05)';
      rr(c, sx, 591, 74, 32, 7); c.fill();
      c.strokeStyle = have ? '#c9a24a' : 'rgba(225,215,190,.22)'; c.lineWidth = 1.3;
      rr(c, sx, 591, 74, 32, 7); c.stroke();
      if (have) itemIcon(c, sl[0], sx + 15, 607);
      else txt(c, '—', sx + 15, 607, 14, 'rgba(225,215,190,.3)', 'center', 700);
      txt(c, sl[1], sx + 54, 608, 8.5, have ? '#f0dfba' : 'rgba(225,215,190,.38)', 'center', 800, 0);
    });
    var logTxt = ui.hintText || s.log;
    var logCol = ui.hintText ? '#bfe6d8' : '#efe6cf';
    if (logTxt.length <= 46) txt(c, logTxt, 648, 608, 14, logCol, 'center', 400, 0);
    else { // two centred lines in the footer gap, clear of WRONG CODE
      var words = logTxt.split(' '), line1 = '', line2 = '';
      words.forEach(function (wd) { if ((line1 + ' ' + wd).trim().length <= 44 && !line2) line1 = (line1 + ' ' + wd).trim(); else line2 = (line2 + ' ' + wd).trim(); });
      txt(c, line1, 648, 599, 12.5, logCol, 'center', 400, 0);
      txt(c, line2, 648, 617, 12.5, logCol, 'center', 400, 0);
    }
    txt(c, 'WRONG CODE \u22121 JAR', 862, 608, 12.5, '#f0a49a', 'center', 800, 0);
    [['♪', ui.sound ? 'ON' : 'OFF', 934], ['❚❚', ui.paused ? 'GO' : 'HOLD', 976]].forEach(function (b) {
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, b[2], 592, 34, 30, 7); c.fill();
      c.strokeStyle = 'rgba(201,162,90,.55)'; c.lineWidth = 1.2; rr(c, b[2], 592, 34, 30, 7); c.stroke();
      txt(c, b[0], b[2] + 17, 603, 13, '#f0dfba', 'center', 800);
      txt(c, b[1], b[2] + 17, 617, 7.5, 'rgba(225,215,190,.85)', 'center', 700);
    });
    var ribbon = null;
    if (s.hatchOpen && !s.escaped) ribbon = (s.eyesClosed.fox && s.eyesClosed.owl && s.eyesClosed.deer) ? '2 OF 3 OPEN — UNWATCHED' : s.items.includes('doorKey') ? '2 OF 3 OPEN — TURN THE WATCHERS' : '2 OF 3 OPEN — COLD STORE';
    else if (s.cabinetOpen && !s.escaped) ribbon = '1 OF 3 OPEN — CABINET';
    if (ribbon && !s.flooded) {
      c.fillStyle = 'rgba(10,20,14,.94)'; rr(c, 362, 56, 308, 34, 9); c.fill();
      c.strokeStyle = '#8fd07e'; c.lineWidth = 2.2; rr(c, 362, 56, 308, 34, 9); c.stroke();
      ell(c, 386, 73, 6, 6, '#8fd07e');
      txt(c, ribbon, 524, 74, 17, '#d8f2cf', 'center', 800, 1);
    }
    if (s.escaped) banner(c, 'OUT BEFORE THE COUNT', 'ENDING ' + root.GlassEye.ending(s) + ' OF 4 — GRADE ' + root.GlassEye.grade(s) + ' · ' + s.clues + '/14 clues · ' + s.cracked + ' jars · ' + s.steps + ' steps — R again');
    if (s.flooded) banner(c, 'THE ROOM FLOODS', 'ENDING 4 OF 4 · three jars cracked · clues ' + s.clues + '/14 · ' + s.steps + ' steps — R to try again');
    if (ui.paused) banner(c, 'PAUSED', 'The mounts wait. Press P to resume.');
  }
  function dilemmaCard(s) {
    // Priced choices only: the price is stated, the method is not.
    if (s.escaped || s.flooded) return null;
    if (!s.found.owlTag) return ['THE SEAM: PATIENCE — FREE', 'TEAR IT — \u22121 SPECIMEN'];
    if (!s.cabinetOpen) return ['READ FIRST — FREE', 'GUESS — \u22121 JAR'];
    if (!s.hatchOpen) return ['COUNT FIRST — FREE', 'FORCE IT — \u22121 JAR'];
    if (!s.items.includes('doorKey')) return ['GO DOWN — FREE', 'WHAT IS CHALKED THERE?'];
    return (s.eyesClosed.fox && s.eyesClosed.owl && s.eyesClosed.deer)
      ? ['THE KEY — FREE', 'DAWN IS COMING']
      : ['UNDERSTAND FIRST — FREE', 'RUSH IT — \u22121 JAR'];
  }
  function banner(c, big, small) {
    c.fillStyle = 'rgba(6,10,11,.66)'; rr(c, 262, 96, 500, 74, 12); c.fill(); c.strokeStyle = 'rgba(201,162,90,.6)'; c.lineWidth = 1.6; rr(c, 262, 96, 500, 74, 12); c.stroke();
    txt(c, big, 512, 122, 31, '#f0dfba', 'center', 800, 2);
    txt(c, small, 512, 152, 13.5, '#e8e2d2', 'center', 400);
  }
  function vignette(c) {
    var g = c.createRadialGradient(512, 320, 270, 512, 320, 700);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.68, 'rgba(0,0,0,.34)'); g.addColorStop(1, 'rgba(0,0,0,.82)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function draw(c, s, ui, t) {
    room(c, t); portrait(c, t); ledger(c, s); hintTag(c, s, ui, t); shelves(c, s); deer(c, s, t); fox(c, s, t); cabinet(c, s, t);
    owl(c, s, t); heron(c, s, t); bench(c, s, t); hatch(c, s, t); door(c, s, t);
    apprentice(c, s, t);
    c.fillStyle = grad(c, 0, 0, 0, H, [[0, 'rgba(6,22,24,.26)'], [0.45, 'rgba(6,22,24,.05)'], [1, 'rgba(4,10,12,.30)']]);
    c.fillRect(0, 0, W, H); // one teal-shadow grade over the whole room
    speckle(c, 0, 0, W, H, 260); vignette(c); hud(c, s, ui);
  }
  // Clickable places in the room (also the hotspot count we claim: 20).
  var HOTSPOTS = [
    { id: 'bench', x: 52, y: 400, w: 290, h: 120, label: 'search the workbench' },
    { id: 'foxTag', x: 128, y: 272, w: 140, h: 160, label: 'read the fox tag' },
    { id: 'fox', x: 128, y: 272, w: 140, h: 160, label: 'turn the fox', eyes: 'fox', when: function (s) { return s.items.includes('doorKey'); } },
    { id: 'owlSeam', x: 644, y: 282, w: 116, h: 150, label: 'the owl seam' },
    { id: 'owl', x: 644, y: 282, w: 116, h: 150, label: 'turn the owl', eyes: 'owl', when: function (s) { return s.items.includes('doorKey'); } },
    { id: 'heronTag', x: 758, y: 296, w: 130, h: 196, label: 'read the heron tag' },
    { id: 'deer', x: 430, y: 26, w: 170, h: 190, label: 'turn the deer', eyes: 'deer', when: function (s) { return s.items.includes('doorKey'); } },
    { id: 'dial0', x: 440, y: 404, w: 48, h: 54, label: 'turn dial 1', dial: 0 },
    { id: 'dial1', x: 490, y: 404, w: 48, h: 54, label: 'turn dial 2', dial: 1 },
    { id: 'dial2', x: 540, y: 404, w: 48, h: 54, label: 'turn dial 3', dial: 2 },
    { id: 'cabinetTry', x: 584, y: 396, w: 44, h: 72, label: 'pull the cabinet lever' },
    { id: 'jars', x: 436, y: 282, w: 174, h: 118, label: 'look at the jars' },
    { id: 'hatch', x: 402, y: 492, w: 268, h: 112, label: 'the cold-store hatch' },
    { id: 'keypad', x: 646, y: 432, w: 72, h: 122, label: 'hatch keypad' },
    { id: 'door', x: 878, y: 106, w: 132, h: 410, label: 'the only door' },
    { id: 'window', x: 190, y: 90, w: 132, h: 210, label: 'the moon window' },
    { id: 'shelves', x: 636, y: 104, w: 232, h: 160, label: 'shelf jars' },
    { id: 'ledger', x: 322, y: 90, w: 126, h: 128, label: 'read the ledger' },
    { id: 'portrait', x: 20, y: 122, w: 92, h: 148, label: 'Corvane portrait' },
    { id: 'hintTag', x: 330, y: 214, w: 104, h: 56, label: 'the sealed hint' },
    { id: 'apprentice', x: 250, y: 380, w: 180, h: 240, label: 'you, and the lantern' },
  ];
  root.GlassEyeScene = { draw: draw, HOTSPOTS: HOTSPOTS, W: W, H: H };
})(window);
