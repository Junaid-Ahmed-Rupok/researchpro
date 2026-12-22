// Slow, looping scenes on the service pages.
// thesis: lines of text spiral up from an open book. research: ideas flow through a turning web into one paper.
// guides, funded, mistakes, timeline, words: the free resources page.
// ask, talk: the questions page.
// abroad: light travels from Dhaka to each destination. wave: a drifting sea of points behind the page title.
(function () {
  var TAU = Math.PI * 2, RAD = Math.PI / 180;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var base = (document.currentScript && document.currentScript.src || "").replace(/scenes\.js.*$/, "");
  var GOLD = "255,205,86", MINT = "127,240,200", SKY = "120,190,255";
  function noise(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function glow(c, x, y, r, rgb, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(" + rgb + "," + a + ")"); g.addColorStop(1, "rgba(" + rgb + ",0)");
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function dot(c, x, y, r, rgb, a) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = "rgba(" + rgb + "," + a + ")"; c.fill(); }

  // ---------- Thesis: a double spiral of text lines over an open book ----------
  function thesis() {
    var N = 120;
    return function (c, W, H, t) {
      var cx = W / 2, by = H * 0.84, u = H / 200, i, k, breath = 0.5 + 0.5 * Math.sin(t * TAU / 8);
      glow(c, cx, by - 22 * u, 120 * u, GOLD, 0.26 + 0.12 * breath);
      var items = [];
      for (i = 0; i < N; i++) {
        var p = (i / N + t / 26) % 1, side = i % 2 ? Math.PI : 0;
        var a = p * TAU * 1.9 + side + t * 0.12, rad = (16 + 74 * Math.pow(p, 0.8)) * u;
        items.push([cx + Math.cos(a) * rad, by - 16 * u - p * H * 0.82 + Math.sin(a) * 9 * u, Math.sin(a), p, i]);
      }
      items.sort(function (m, n) { return m[2] - n[2]; });
      c.lineCap = "round";
      items.forEach(function (q) {
        var near = 0.5 + 0.5 * q[2], fade = Math.min(1, q[3] * 7) * Math.min(1, (1 - q[3]) * 3);
        var len = (7 + 15 * noise(q[4])) * u * (0.55 + 0.45 * near);
        c.strokeStyle = "rgba(" + (q[4] % 5 === 0 ? GOLD : q[4] % 2 ? MINT : SKY) + "," + (0.18 + 0.78 * near) * fade + ")";
        c.lineWidth = (1.2 + 1.7 * near) * u;
        c.beginPath(); c.moveTo(q[0] - len / 2, q[1]); c.lineTo(q[0] + len / 2, q[1]); c.stroke();
      });
      // Open book
      [-1, 1].forEach(function (s) {
        for (k = 3; k >= 0; k--) {
          c.beginPath(); c.moveTo(cx, by + k * 2.4 * u);
          c.quadraticCurveTo(cx + s * 24 * u, by - 17 * u + k * 2.4 * u, cx + s * 62 * u, by - 7 * u + k * 2.4 * u);
          c.lineTo(cx + s * 62 * u, by + 7 * u + k * 2.4 * u);
          c.quadraticCurveTo(cx + s * 24 * u, by - 3 * u + k * 2.4 * u, cx, by + 14 * u + k * 2.4 * u); c.closePath();
          c.fillStyle = k ? "rgba(190,208,236," + (0.75 - k * 0.14) + ")" : "#fdf8ea"; c.fill();
        }
        c.strokeStyle = "rgba(19,36,77,.32)"; c.lineWidth = 1.1 * u;
        for (k = 0; k < 2; k++) {
          c.beginPath(); c.moveTo(cx + s * 9 * u, by + (1.5 + k * 4) * u - 3 * u);
          c.quadraticCurveTo(cx + s * 27 * u, by - (11.5 - k * 4) * u, cx + s * 54 * u, by - (4.5 - k * 4) * u); c.stroke();
        }
      });
    };
  }

  // ---------- Research: pulses run along a turning web into the paper at its centre ----------
  function research() {
    var N = 64, P = [], E = [], i, j;
    for (i = 0; i < N; i++) {
      var y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996, s = i % 3 === 0 ? 0.56 : 1;
      P.push([Math.cos(a) * r * s, y * s, Math.sin(a) * r * s, s]);
    }
    function d(m, n) { return Math.hypot(P[m][0] - P[n][0], P[m][1] - P[n][1], P[m][2] - P[n][2]); }
    for (i = 0; i < N; i++) {
      var near = []; for (j = 0; j < N; j++) if (j !== i) near.push(j);
      near.sort(function (m, n) { return d(i, m) - d(i, n); });
      near.slice(0, 3).forEach(function (n) { if (i < n || near.indexOf(i) < 0) E.push([i, n]); });
      if (P[i][3] < 1) E.push([i, -1]);
    }
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, R = H * 0.41, sx = 1.32, a = t * TAU / 44, tilt = 0.42, breath = 0.5 + 0.5 * Math.sin(t * TAU / 8);
      var Q = P.map(function (p) {
        var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a);
        var y = p[1] * Math.cos(tilt) - z * Math.sin(tilt); z = p[1] * Math.sin(tilt) + z * Math.cos(tilt);
        return [cx + x * R * sx, cy + y * R, z];
      });
      var mid = [cx, cy, 0];
      glow(c, cx, cy, R * 1.5, MINT, 0.2 + 0.1 * breath);
      E.forEach(function (e, n) {
        var m = Q[e[0]], k = e[1] < 0 ? mid : Q[e[1]], z = (m[2] + k[2]) / 4 + 0.5, inward = e[1] < 0;
        c.strokeStyle = "rgba(" + (inward ? GOLD : MINT) + "," + (0.07 + 0.3 * z) + ")"; c.lineWidth = 1;
        c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(k[0], k[1]); c.stroke();
        var f = (t / (inward ? 5 : 9) + noise(n)) % 1;
        if (inward || n % 3 === 0) dot(c, m[0] + (k[0] - m[0]) * f, m[1] + (k[1] - m[1]) * f, inward ? 2.1 : 1.5, inward ? GOLD : "255,255,255", Math.sin(f * Math.PI) * (0.35 + 0.6 * z));
      });
      Q.forEach(function (q, n) { var z = q[2] / 2 + 0.5; dot(c, q[0], q[1], 1.4 + 2.4 * z, n % 3 ? MINT : SKY, 0.25 + 0.75 * z); });
      // The paper
      var u = H / 200, w = 32 * u, h = 42 * u;
      for (var k = 0; k < 2; k++) {
        var g = (t / 6 + k / 2) % 1; c.beginPath(); c.arc(cx, cy, (24 + 44 * g) * u, 0, TAU);
        c.strokeStyle = "rgba(" + GOLD + "," + 0.55 * (1 - g) + ")"; c.lineWidth = 1.3; c.stroke();
      }
      glow(c, cx, cy, 44 * u, GOLD, 0.5);
      c.fillStyle = "#fdf8ea"; c.fillRect(cx - w / 2, cy - h / 2, w, h);
      c.fillStyle = "#13244d"; c.fillRect(cx - w * 0.34, cy - h * 0.38, w * 0.68, 2.6 * u);
      c.fillStyle = "rgba(19,36,77,.38)";
      for (var l = 0; l < 6; l++) { c.fillRect(cx - w * 0.36, cy - h * 0.2 + l * 4.4 * u, w * 0.31, 1.5 * u); c.fillRect(cx + w * 0.05, cy - h * 0.2 + l * 4.4 * u, w * 0.31, 1.5 * u); }
    };
  }

  // ---------- Higher studies: arcs of light from Dhaka ----------
  function abroad(redraw) {
    var L = window.RP_LAND || [], FROM = [90.4, 23.8];
    var TO = [["us", -95, 39], ["eu", 10, 50], ["ca", -106, 57], ["au", 146, -30], ["nz", 173, -41]].map(function (d) {
      var im = new Image(); im.onload = redraw; im.src = base + "flags/" + d[0] + ".svg"; return { im: im, v: vec(d[1], d[2]) };
    });
    var O = vec(FROM[0], FROM[1]);
    function vec(lon, lat) { var b = lat * RAD, c = Math.cos(b); return [c * Math.sin(lon * RAD), Math.sin(b), c * Math.cos(lon * RAD)]; }
    var land = []; for (var i = 0; i < L.length; i += 2) land.push(vec(L[i], L[i + 1]));
    TO.forEach(function (d) {
      var w = Math.acos(O[0] * d.v[0] + O[1] * d.v[1] + O[2] * d.v[2]); d.path = [];
      for (var k = 0; k <= 48; k++) {
        var f = k / 48, m = Math.sin((1 - f) * w) / Math.sin(w), n = Math.sin(f * w) / Math.sin(w), h = 1 + 0.13 * w * Math.sin(f * Math.PI);
        d.path.push([(O[0] * m + d.v[0] * n) * h, (O[1] * m + d.v[1] * n) * h, (O[2] * m + d.v[2] * n) * h]);
      }
    });
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, R = H * 0.36, spin = t * TAU / 54 - 3.1, tilt = 0.36, breath = 0.5 + 0.5 * Math.sin(t * TAU / 8);
      var cs = Math.cos(spin), sn = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt);
      function pr(v) { var x = v[0] * cs + v[2] * sn, z = v[2] * cs - v[0] * sn; return [cx + x * R, cy - (v[1] * ct - z * st) * R, v[1] * st + z * ct, x * x + (v[1] * ct - z * st) * (v[1] * ct - z * st)]; }
      glow(c, cx, cy, R * (1.55 + 0.15 * breath), "64,214,168", 0.5);
      var g = c.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.1, cx, cy, R);
      g.addColorStop(0, "#1f5f86"); g.addColorStop(0.6, "#133763"); g.addColorStop(1, "#0a1a3a");
      c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(120,235,200,.5)"; c.lineWidth = 1; c.stroke();
      var s = Math.max(1.3, R / 42);
      land.forEach(function (v) { var q = pr(v); if (q[2] > 0.05) { c.fillStyle = "rgba(" + MINT + "," + (0.15 + 0.75 * q[2]) + ")"; c.fillRect(q[0] - s / 2, q[1] - s / 2, s, s); } });
      TO.forEach(function (d, n) {
        var pts = d.path.map(pr), head = ((t / 7 + n * 0.2) % 1) * 1.35;
        for (var k = 1; k < pts.length; k++) {
          var q = pts[k]; if (q[2] < 0 && q[3] < 1) continue;
          var gap = head - k / 48, lit = gap >= 0 && gap < 0.34 ? 1 - gap / 0.34 : 0;
          c.strokeStyle = "rgba(" + GOLD + "," + (0.22 + 0.78 * lit) + ")"; c.lineWidth = 1 + 1.9 * lit;
          c.beginPath(); c.moveTo(pts[k - 1][0], pts[k - 1][1]); c.lineTo(q[0], q[1]); c.stroke();
        }
        var e = pr(d.v); if (e[2] < 0.02) return;
        var hit = Math.max(0, 1 - Math.abs(head - 1.06) / 0.2), r = (0.085 + 0.045 * e[2] + 0.035 * hit) * R * 1.25;
        if (hit) glow(c, e[0], e[1], r * 3, GOLD, 0.7 * hit);
        c.save(); c.globalAlpha = Math.min(1, e[2] * 5); c.beginPath(); c.arc(e[0], e[1], r, 0, TAU); c.fillStyle = "#fff"; c.fill();
        if (d.im.complete && d.im.naturalWidth) { c.beginPath(); c.arc(e[0], e[1], r - 1.2, 0, TAU); c.clip(); c.drawImage(d.im, e[0] - r, e[1] - r, r * 2, r * 2); }
        c.restore();
      });
      var h = pr(O);
      if (h[2] > 0.05) { var w = (t % 4) / 4; c.beginPath(); c.arc(h[0], h[1], 3 + 15 * w, 0, TAU); c.strokeStyle = "rgba(" + GOLD + "," + (1 - w) + ")"; c.lineWidth = 1.4; c.stroke(); dot(c, h[0], h[1], 3.4, GOLD, 1); }
    };
  }

  // ---------- Title background: a drifting sea of points ----------
  function wave() {
    return function (c, W, H, t) {
      var cols = W < 600 ? 34 : 64, rows = 24;
      for (var j = 0; j < rows; j++) {
        var z = 1 - j / rows, sc = 1 / (0.35 + z * 1.5), y0 = H * (0.16 + 0.3 * sc);
        for (var i = 0; i < cols; i++) {
          var x = (i / (cols - 1) - 0.5) * 2.1;
          var h = Math.sin(x * 3.1 + t * 0.42 + z * 3) * 0.5 + Math.sin(z * 7 - t * 0.55 + x * 1.4) * 0.5;
          var px = W / 2 + x * W * 0.36 * sc, py = y0 - h * H * 0.1 * sc;
          if (px < -4 || px > W + 4) continue;
          var s = 1.3 + sc * 1.35, k = 0.5 + 0.5 * h;
          c.fillStyle = "rgba(" + (k > 0.74 ? GOLD : MINT) + "," + (0.16 + 0.84 * k) * Math.min(1, 0.25 + sc * 0.7) + ")";
          c.fillRect(px - s / 2, py - s / 2, s, s);
        }
      }
    };
  }

  // ---------- Resources page ----------
  function cap(c, x, y, s, sway) {
    c.save(); c.translate(x, y);
    c.fillStyle = "#1d3a78"; c.beginPath(); c.moveTo(-0.52 * s, 0.05 * s); c.lineTo(-0.52 * s, 0.36 * s); c.quadraticCurveTo(0, 0.66 * s, 0.52 * s, 0.36 * s); c.lineTo(0.52 * s, 0.05 * s); c.closePath(); c.fill();
    var g = c.createLinearGradient(-s, -0.4 * s, s, 0.4 * s); g.addColorStop(0, "#4b7fd0"); g.addColorStop(1, "#213f86");
    c.fillStyle = g; c.beginPath(); c.moveTo(0, -0.42 * s); c.lineTo(s, 0); c.lineTo(0, 0.42 * s); c.lineTo(-s, 0); c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,255,255,.45)"; c.lineWidth = Math.max(1, s * 0.02); c.stroke();
    c.strokeStyle = "rgb(" + GOLD + ")"; c.lineWidth = Math.max(1.5, s * 0.045); c.lineCap = "round";
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0.8 * s, 0.08 * s); c.quadraticCurveTo((0.82 + sway * 0.05) * s, 0.3 * s, (0.8 + sway * 0.12) * s, 0.52 * s); c.stroke();
    dot(c, (0.8 + sway * 0.12) * s, 0.56 * s, s * 0.075, GOLD, 1); c.restore();
  }
  function rounded(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function digit(n) { return document.documentElement.lang === "bn" ? "০১২৩৪৫৬৭৮৯".charAt(n) : String(n); }

  // Title: four guides turning in a slow ring
  function guides() {
    var tint = ["#19b07d", "#e85d75", "#3b78b8", "#f0b429"];
    return function (c, W, H, t) {
      var cx = W / 2, cy = H * 0.5, u = H / 200, list = [];
      glow(c, cx, cy, 105 * u, MINT, 0.26 + 0.1 * Math.sin(t * TAU / 8));
      c.strokeStyle = "rgba(" + GOLD + ",.35)"; c.lineWidth = 1; c.beginPath(); c.ellipse(cx, cy + 40 * u, 92 * u, 20 * u, 0, 0, TAU); c.stroke();
      for (var i = 0; i < 4; i++) { var a = t * TAU / 26 + i * TAU / 4; list.push([Math.sin(a), Math.cos(a), i]); }
      list.sort(function (m, n) { return m[1] - n[1]; });
      list.forEach(function (q) {
        var k = 0.72 + 0.28 * (q[1] + 1) / 2, w = 58 * u * k * (0.5 + 0.5 * Math.abs(q[1])), h = 80 * u * k;
        var x = cx + q[0] * 78 * u - w / 2, y = cy - h / 2 + q[1] * 12 * u + Math.sin(t * 0.8 + q[2]) * 3 * u;
        c.globalAlpha = 0.45 + 0.55 * (q[1] + 1) / 2;
        c.fillStyle = "#fdf8ea"; rounded(c, x, y, w, h, 5 * u); c.fill();
        c.fillStyle = tint[q[2]]; rounded(c, x, y, w, h * 0.34, 5 * u); c.fill(); c.fillRect(x, y + h * 0.2, w, h * 0.14);
        c.save(); c.translate(x + w / 2, y + h * 0.18); c.scale(w / (58 * u * k), 1); c.fillStyle = "#fff"; c.font = "800 " + 19 * u * k + "px Inter, 'Noto Sans Bengali', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(q[2] + 1), 0, 0); c.restore();
        c.fillStyle = "rgba(19,36,77,.3)"; for (var l = 0; l < 4; l++) c.fillRect(x + w * 0.14, y + h * (0.46 + l * 0.12), w * (l === 3 ? 0.42 : 0.72), 2.6 * u * k);
        c.globalAlpha = 1;
      });
    };
  }
  // Guide 1: coins rise around a graduation cap
  function funded() {
    var N = 16;
    return function (c, W, H, t) {
      var cx = W / 2, u = H / 200, y0 = H * 0.5 + Math.sin(t * TAU / 7) * 5 * u, list = [], breath = 0.5 + 0.5 * Math.sin(t * TAU / 8);
      glow(c, cx, y0, 135 * u, GOLD, 0.24 + 0.12 * breath);
      for (var i = 0; i < N; i++) { var p = (i / N + t / 24) % 1, a = p * TAU * 2 + i * 0.4; list.push([Math.cos(a), Math.sin(a), p, i]); }
      function coin(q) {
        var near = 0.5 + 0.5 * q[1], r = (6.5 + 6.5 * near) * u, turn = Math.cos(t * 1.1 + q[3] * 1.7), w = Math.max(0.16, Math.abs(turn));
        c.globalAlpha = Math.min(1, q[2] * 6) * Math.min(1, (1 - q[2]) * 5) * (0.4 + 0.6 * near);
        c.save(); c.translate(cx + q[0] * (104 + 22 * Math.sin(q[2] * Math.PI)) * u, H * (1.02 - q[2] * 1.04) + q[1] * 13 * u); c.scale(w, 1);
        c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = "#f0b429"; c.fill(); c.beginPath(); c.arc(0, 0, r * 0.8, 0, TAU); c.fillStyle = "#ffd76a"; c.fill();
        c.fillStyle = "#8a5d00"; c.font = "800 " + r * 1.25 + "px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", 0, r * 0.06); c.restore(); c.globalAlpha = 1;
      }
      list.filter(function (q) { return q[1] < 0; }).forEach(coin);
      cap(c, cx, y0 - 6 * u, 62 * u, Math.sin(t * 0.9));
      list.filter(function (q) { return q[1] >= 0; }).forEach(coin);
    };
  }
  // Guide 2: a band of light passes over a draft and each crossed line comes right
  function mistakes() {
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, u = H / 200, w = 122 * u, h = 158 * u, x = cx - w / 2, y = cy - h / 2, f = (t / 11) % 1, scan = Math.min(1, f / 0.6), i, k;
      for (k = 0; k < 4; k++) { var g = (t / 12 + k / 4) % 1; c.beginPath(); c.arc(cx, cy, (70 + 120 * g) * u, 0, TAU); c.strokeStyle = "rgba(255,150,170," + 0.32 * (1 - g) + ")"; c.lineWidth = 1.2; c.stroke(); }
      glow(c, cx, cy, 130 * u, "255,140,165", 0.24);
      c.fillStyle = "#fdf8ea"; rounded(c, x, y, w, h, 7 * u); c.fill();
      c.fillStyle = "#13244d"; c.fillRect(x + 14 * u, y + 13 * u, w * 0.5, 5 * u);
      for (i = 0; i < 5; i++) {
        var ly = y + (38 + i * 24) * u, here = (ly - y) / h, fix = Math.max(0, Math.min(1, (scan - here) * 12)) * (f > 0.92 ? Math.max(0, 1 - (f - 0.92) / 0.08) : 1);
        c.strokeStyle = fix > 0.5 ? "#19b07d" : "#e85d75"; c.lineWidth = 3.4 * u; c.lineCap = "round"; c.beginPath();
        for (k = 0; k <= 26; k++) { var lx = x + 36 * u + k / 26 * w * (0.56 + 0.06 * (i % 3 - 1)); c.lineTo(lx, ly + Math.sin(k * 1.25 + t * 1.6 + i) * 3.2 * u * (1 - fix)); } c.stroke();
        c.lineWidth = 2.8 * u; c.lineJoin = "round"; c.beginPath(); var mx = x + 20 * u, s = 4.4 * u;
        if (fix > 0.5) { c.moveTo(mx - s, ly); c.lineTo(mx - s * 0.2, ly + s * 0.8); c.lineTo(mx + s * 1.1, ly - s * 0.9); }
        else { c.moveTo(mx - s * 0.8, ly - s * 0.8); c.lineTo(mx + s * 0.8, ly + s * 0.8); c.moveTo(mx + s * 0.8, ly - s * 0.8); c.lineTo(mx - s * 0.8, ly + s * 0.8); }
        c.stroke();
      }
      if (f < 0.62) {
        var sy = y + scan * h, b = c.createLinearGradient(0, sy - 26 * u, 0, sy + 3 * u); b.addColorStop(0, "rgba(" + GOLD + ",0)"); b.addColorStop(1, "rgba(" + GOLD + ",.6)");
        c.fillStyle = b; c.fillRect(x - 12 * u, sy - 26 * u, w + 24 * u, 28 * u); c.fillStyle = "rgba(" + GOLD + ",.95)"; c.fillRect(x - 12 * u, sy, w + 24 * u, 1.8 * u);
      }
    };
  }
  // Guide 3: light climbs a winding path to the cap; the matching step lights up in the list
  function timeline() {
    var steps = [].slice.call(document.querySelectorAll(".timeline li")), on = -1;
    return function (c, W, H, t) {
      var tall = H > W, len = tall ? H : W, amp = (tall ? W : H) * 0.2, i, u = Math.min(W, H) / 230, f = Math.min(1, (t / 20 % 1) * 1.14);
      function at(p) { var a = len * (0.1 + 0.72 * p), b = Math.sin(p * Math.PI * 2.5) * amp * (1 - 0.45 * p); return tall ? [W / 2 + b, H - a] : [a, H * 0.52 + b]; }
      for (i = 0; i < 70; i++) dot(c, noise(i) * W, noise(i + 90) * H, 0.6 + 1.1 * noise(i + 40), "255,255,255", 0.12 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.9 + i)));
      var end = at(1), hat = tall ? [end[0], end[1] - H * 0.03] : [end[0] + W * 0.08, end[1]];
      glow(c, hat[0], hat[1], (60 + 30 * f) * u, GOLD, 0.2 + 0.5 * f * f);
      function line(from, to, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); for (var k = 0; k <= 80; k++) { var q = at(from + (to - from) * k / 80); c.lineTo(q[0], q[1]); } c.stroke(); }
      line(0, 1, "rgba(255,255,255,.16)", 5 * u); line(0, f, "rgba(" + MINT + ",.75)", 3.2 * u);
      for (i = 0; i < 26; i++) { var p = f - i * 0.006; if (p > 0) { var q = at(p); dot(c, q[0], q[1], (5.4 - i * 0.18) * u, GOLD, 0.5 * (1 - i / 26)); } }
      var now = 0;
      for (i = 0; i < 5; i++) {
        var pos = i * 0.225, n = at(pos), hit = f >= pos - 0.005, bloom = Math.max(0, 1 - Math.abs(f - pos) / 0.09); if (hit) now = i;
        if (bloom) glow(c, n[0], n[1], 40 * u, GOLD, 0.8 * bloom);
        c.beginPath(); c.arc(n[0], n[1], (12 + 3 * bloom) * u, 0, TAU); c.fillStyle = hit ? "#f0b429" : "#24407c"; c.fill(); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 1.8 * u; c.stroke();
        c.fillStyle = hit ? "#13244d" : "#fff"; c.font = "800 " + 13 * u + "px Inter, 'Noto Sans Bengali', sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(i + 1), n[0], n[1] + 0.6 * u);
      }
      cap(c, hat[0], hat[1] - 5 * u + Math.sin(t) * 2 * u, 27 * u, Math.sin(t * 0.9));
      if (now !== on && !still.matches) { on = now; steps.forEach(function (li, k) { li.classList.toggle("on", k === on); }); }
    };
  }
  // Guide 4: the page's own funding words turn on a sphere
  function words() {
    var W0 = [].slice.call(document.querySelectorAll(".glossary dt")).map(function (d) { return d.textContent.split("(")[0].trim(); }), all = W0.concat(W0), N = all.length;
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, R = Math.min(W * 0.34, H * 0.4), Ry = Math.min(H * 0.38, R * 1.5), a = t * TAU / 38, list = [], i, breath = 0.5 + 0.5 * Math.sin(t * TAU / 8);
      glow(c, cx, cy, R * 1.6, SKY, 0.2 + 0.1 * breath);
      for (i = 0; i < 220; i++) { var y = 1 - 2 * (i + 0.5) / 220, r = Math.sqrt(1 - y * y), b = i * 2.39996 + a, z = Math.cos(b) * r; dot(c, cx + Math.sin(b) * r * R * 1.08, cy + y * Ry * 1.08, 0.8 + 0.8 * (z + 1) / 2, MINT, 0.08 + 0.34 * (z + 1) / 2); }
      for (i = 0; i < N; i++) { var yy = 1 - 2 * (i + 0.5) / N, rr = Math.sqrt(1 - yy * yy), bb = i * 2.39996 + a; list.push([Math.sin(bb) * rr, yy, Math.cos(bb) * rr, i]); }
      list.sort(function (m, n) { return m[2] - n[2]; });
      c.textAlign = "center"; c.textBaseline = "middle";
      list.forEach(function (q) {
        var k = (q[2] + 1) / 2, fs = Math.max(9, R * (0.1 + 0.095 * k));
        c.font = "700 " + fs + "px Inter, 'Noto Sans Bengali', sans-serif"; c.fillStyle = "rgba(" + (q[3] % 3 === 0 ? GOLD : q[3] % 3 === 1 ? "255,255,255" : MINT) + "," + (0.07 + 0.93 * k * k) + ")";
        c.fillText(all[q[3]], cx + q[0] * R * 0.8, cy + q[1] * Ry);
      });
    };
  }

  // ---------- FAQ page ----------
  // Title: a question mark made of points swirls and settles into a tick, then back
  function ask() {
    var N = 460;
    function sample(draw) {
      var o = document.createElement("canvas"); o.width = o.height = 120; var x = o.getContext("2d"), pts = [], out = [], i, j;
      x.fillStyle = x.strokeStyle = "#fff"; draw(x); var d = x.getImageData(0, 0, 120, 120).data;
      for (j = 0; j < 120; j += 2) for (i = 0; i < 120; i += 2) if (d[(j * 120 + i) * 4 + 3] > 120) pts.push([(i - 60) / 60, (j - 60) / 60]);
      for (i = 0; i < N; i++) out.push(pts[Math.floor(i / N * pts.length)] || [0, 0]);
      return out.sort(function (m, n) { return Math.atan2(m[1], m[0]) - Math.atan2(n[1], n[0]); });
    }
    var A = sample(function (x) { x.lineWidth = 17; x.lineCap = "round"; x.beginPath(); x.arc(60, 38, 23, Math.PI * 1.02, Math.PI * 2.28); x.quadraticCurveTo(60, 64, 60, 80); x.stroke(); x.beginPath(); x.arc(60, 105, 10.5, 0, TAU); x.fill(); });
    var B = sample(function (x) { x.lineWidth = 19; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(18, 64); x.lineTo(47, 93); x.lineTo(102, 30); x.stroke(); });
    function ease(v) { return v * v * (3 - 2 * v); }
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, R = H * 0.33, f = (t / 14) % 1, m, i, breath = 0.5 + 0.5 * Math.sin(t * TAU / 8);
      m = f < 0.32 ? 0 : f < 0.5 ? ease((f - 0.32) / 0.18) : f < 0.82 ? 1 : 1 - ease((f - 0.82) / 0.18);
      var swirl = Math.sin(m * Math.PI), dir = f < 0.6 ? 1 : -1;
      glow(c, cx, cy, H * 0.5, m > 0.5 ? MINT : GOLD, 0.24 + 0.12 * breath);
      for (i = 0; i < 3; i++) {
        var a0 = t * (0.16 - i * 0.05) * (i % 2 ? -1 : 1); c.strokeStyle = "rgba(255,255,255," + (0.2 - i * 0.045) + ")"; c.lineWidth = 1;
        c.beginPath(); c.ellipse(cx, cy, H * (0.4 + i * 0.045), H * (0.4 + i * 0.045), 0, a0, a0 + TAU * 0.78); c.stroke();
        dot(c, cx + Math.cos(a0) * H * (0.4 + i * 0.045), cy + Math.sin(a0) * H * (0.4 + i * 0.045), 2.6, i % 2 ? MINT : GOLD, 0.95);
      }
      for (i = 0; i < N; i++) {
        var x = A[i][0] + (B[i][0] - A[i][0]) * m, y = A[i][1] + (B[i][1] - A[i][1]) * m, n = noise(i);
        var a = swirl * dir * (1.5 + 1.6 * n), k = 1 + swirl * (0.25 + 0.5 * n);
        var px = (x * Math.cos(a) - y * Math.sin(a)) * k + Math.sin(t * 0.9 + n * 40) * 0.014, py = (x * Math.sin(a) + y * Math.cos(a)) * k + Math.cos(t * 0.8 + n * 50) * 0.014;
        var mint = m > n; dot(c, cx + px * R, cy + py * R, (1.1 + 1.5 * n) * H / 250, mint ? MINT : GOLD, 0.55 + 0.45 * n);
      }
    };
  }
  // Side card: two people talking, with the reply being written
  function talk() {
    return function (c, W, H, t) {
      var u = H / 150, cx = W / 2, cy = H / 2, f = (t / 9) % 1, i;
      for (i = 0; i < 4; i++) { var g = (t / 11 + i / 4) % 1; c.beginPath(); c.arc(cx, cy, (28 + 110 * g) * u, 0, TAU); c.strokeStyle = "rgba(" + MINT + "," + 0.38 * (1 - g) + ")"; c.lineWidth = 1.2; c.stroke(); }
      function bubble(x, y, w, h, col, left) {
        c.fillStyle = col; rounded(c, x, y, w, h, 13 * u); c.fill(); c.beginPath();
        var tx = left ? x + 16 * u : x + w - 16 * u, s = left ? 1 : -1; c.moveTo(tx, y + h - 2 * u); c.lineTo(tx - s * 5 * u, y + h + 12 * u); c.lineTo(tx + s * 15 * u, y + h - 2 * u); c.closePath(); c.fill();
      }
      var y1 = cy - 50 * u + Math.sin(t * 0.8) * 3 * u, y2 = cy + 0 * u + Math.sin(t * 0.8 + 2) * 3 * u;
      bubble(cx - 74 * u, y1, 88 * u, 42 * u, "#fdf8ea", true);
      c.fillStyle = "#13244d"; c.font = "800 " + 25 * u + "px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", cx - 30 * u, y1 + 22 * u);
      bubble(cx - 16 * u, y2, 92 * u, 44 * u, "#19b07d", false);
      if (f < 0.36) for (i = 0; i < 3; i++) dot(c, cx + (14 + i * 16) * u, y2 + 22 * u - Math.max(0, Math.sin(t * 4 - i * 0.8)) * 5 * u, 4 * u, "255,255,255", 0.95);
      else { c.fillStyle = "rgba(255,255,255,.95)"; [62, 48, 56].forEach(function (w, k) { var g = Math.max(0, Math.min(1, (f - 0.36 - k * 0.12) / 0.12)); if (g) { rounded(c, cx - 1 * u, y2 + (10 + k * 10) * u, Math.max(4 * u, w * u * g), 4 * u, 2 * u); c.fill(); } }); }
    };
  }

  var KIND = { thesis: thesis, research: research, abroad: abroad, wave: wave, guides: guides, funded: funded, mistakes: mistakes, timeline: timeline, words: words, ask: ask, talk: talk };
  [].forEach.call(document.querySelectorAll("canvas[data-scene]"), function (cv, n) {
    var c = cv.getContext && cv.getContext("2d"); if (!c) return;
    var W = 0, H = 0, clock = 6 + n * 3, last = 0, speed = 1, target = 1, seen = true, raf = 0, paint;
    function render() { c.clearRect(0, 0, W, H); if (W && H) paint(c, W, H, clock); }
    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); render();
    }
    function tick(now) {
      raf = 0; var dt = Math.min((now - last) / 1000, 0.05); last = now;
      speed += (target - speed) * Math.min(1, dt * 3); clock += dt * speed; render(); run();
    }
    function run() { if (!raf && seen && !still.matches && !document.hidden) raf = requestAnimationFrame(tick); }
    paint = KIND[cv.getAttribute("data-scene")](function () { if (paint) render(); });
    // Comes to rest while someone points at or tabs into the card or title
    var area = cv.closest(".package-card, .guide, .faq-help, .page-hero");
    area.addEventListener("mouseenter", function () { target = 0; }); area.addEventListener("mouseleave", function () { target = 1; });
    area.addEventListener("focusin", function () { target = 0; }); area.addEventListener("focusout", function () { target = 1; });
    document.addEventListener("visibilitychange", run); window.addEventListener("resize", size);
    if (still.addEventListener) still.addEventListener("change", run);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(cv);
    size(); run();
  });
})();
