// Slow, looping scenes. Each one belongs to a single page; none is used twice.
// Which page gets which title scene is set in HERO_SCENES in tools/build.py.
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

  // Where a title scene sits: right of the text on wide screens, under it on phones
  function spot(W, H) { return W > 880 ? [W / 2 + Math.min(W, 1160) * 0.335, H * 0.47, Math.min(H * 0.39, 128)] : [W / 2, H - 138, 74]; }
  var VIOLET = "190,165,255", ROSE = "255,150,170", WHITE = "255,255,255";

  // ---------- Bangladesh page ----------
  function rivers() {
    return function (c, W, H, t) {
      for (var i = 0; i < 26; i++) {
        var f = function (x) { return H * (0.02 + i / 25 * 0.96) + Math.sin(x * 0.0055 + t * 0.32 + i * 0.2) * 26 + Math.sin(x * 0.013 - t * 0.24 + i * 0.42) * 9; };
        c.strokeStyle = "rgba(" + (i % 7 === 3 ? GOLD : i % 2 ? MINT : SKY) + "," + (0.16 + 0.3 * (0.5 + 0.5 * Math.sin(t * 0.5 + i * 0.6))) + ")"; c.lineWidth = i % 7 === 3 ? 1.9 : 1.2;
        c.beginPath(); for (var x = 0; x <= W + 14; x += 14) c.lineTo(x, f(x)); c.stroke();
        if (i % 3 === 0) { var bx = ((t * (22 + 14 * noise(i)) + noise(i + 5) * W) % (W + 60)) - 30; glow(c, bx, f(bx), 13, GOLD, 0.7); dot(c, bx, f(bx), 2.2, WHITE, 0.95); }
      }
    };
  }
  // Higher studies: a paper plane weaves between five flag balloons
  function balloons(redraw) {
    var B = [["us", 0.13, 0.4, 1], ["eu", 0.33, 0.63, 0.82], ["ca", 0.52, 0.33, 0.95], ["au", 0.71, 0.62, 0.86], ["nz", 0.88, 0.37, 0.92]].map(function (b) { var im = new Image(); im.onload = redraw; im.src = base + "flags/" + b[0] + ".svg"; return { im: im, x: b[1], y: b[2], s: b[3] }; });
    function way(t, W, H) { return [W * (0.5 + 0.42 * Math.sin(t * 0.36)), H * (0.5 + 0.3 * Math.sin(t * 0.72 + 0.6))]; }
    return function (c, W, H, t) {
      var u = H / 230, i;
      for (i = 0; i < 9; i++) { var x = ((noise(i) * W * 1.4 + t * (3 + 4 * noise(i + 9))) % (W * 1.4)) - W * 0.2, y = H * (0.1 + 0.85 * noise(i + 20)); c.fillStyle = "rgba(255,255,255,.1)"; [0, 1, 2].forEach(function (k) { c.beginPath(); c.ellipse(x + k * 18 * u, y - (k === 1 ? 6 : 0) * u, 22 * u, 10 * u, 0, 0, TAU); c.fill(); }); }
      for (i = 60; i > 0; i--) { var q = way(t - i * 0.055, W, H); dot(c, q[0], q[1], 1.9 * u * (1 - i / 62), GOLD, 0.75 * (1 - i / 60)); }
      B.forEach(function (b, n) {
        var r = 25 * u * b.s, x = W * b.x + Math.sin(t * 0.35 + n) * 5 * u, y = H * b.y + Math.sin(t * 0.6 + n * 1.7) * 8 * u;
        c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x - r * 0.62, y + r * 0.82); c.lineTo(x - r * 0.2, y + r * 1.5); c.moveTo(x + r * 0.62, y + r * 0.82); c.lineTo(x + r * 0.2, y + r * 1.5); c.stroke();
        c.fillStyle = "#c98a3a"; rounded(c, x - r * 0.24, y + r * 1.48, r * 0.48, r * 0.34, 2); c.fill();
        c.fillStyle = "#fdf8ea"; c.beginPath(); c.arc(x, y, r * 1.08, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x - r * 0.72, y + r * 0.78); c.lineTo(x, y + r * 1.3); c.lineTo(x + r * 0.72, y + r * 0.78); c.fill();
        if (b.im.complete && b.im.naturalWidth) { c.save(); c.beginPath(); c.arc(x, y, r * 0.98, 0, TAU); c.clip(); c.drawImage(b.im, x - r, y - r, r * 2, r * 2); c.restore(); }
        var g = c.createRadialGradient(x - r * 0.4, y - r * 0.45, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,.4)"); g.addColorStop(0.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(5,15,40,.35)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      });
      var p = way(t, W, H), o = way(t - 0.08, W, H), a = Math.atan2(p[1] - o[1], p[0] - o[0]), s = 15 * u;
      c.save(); c.translate(p[0], p[1]); c.rotate(a); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s, -s * 0.7); c.lineTo(-s * 0.55, 0); c.closePath(); c.fill(); c.fillStyle = "#c9d8f2"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s, s * 0.7); c.lineTo(-s * 0.55, 0); c.closePath(); c.fill(); c.restore();
    };
  }

  // ---------- International page ----------
  function galaxy() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2] * 1.75, i; c.save(); c.translate(p[0], p[1]); c.rotate(-0.32);
      glow(c, 0, 0, R * 0.55, VIOLET, 0.75); glow(c, 0, 0, R * 0.2, WHITE, 0.75);
      for (i = 0; i < 820; i++) {
        var n = noise(i), r = Math.pow(n, 0.62), a = (i % 3) * TAU / 3 + r * 4.6 + t * TAU / 70 + (noise(i + 900) - 0.5) * (0.85 - 0.35 * r), tw = 0.55 + 0.45 * Math.sin(t * 1.1 + i);
        dot(c, Math.cos(a) * r * R, Math.sin(a) * r * R * 0.5, 0.6 + 1.5 * noise(i + 300) * (1.2 - r), i % 11 === 0 ? GOLD : i % 3 === 0 ? VIOLET : i % 3 === 1 ? SKY : WHITE, (0.95 - 0.7 * r) * tw);
      } c.restore();
    };
  }
  // Thesis: chapters drop into place one above another
  function blocks() {
    var col = [["#f0b429", "#c48a10", "#a87304"], ["#ef8f5a", "#c9683a", "#a94f25"], ["#e8697d", "#bd4459", "#9b3045"], ["#b07be0", "#8652bb", "#6a3b9b"], ["#6a8df0", "#4567cb", "#3050a8"], ["#45b5dd", "#258db3", "#177293"], ["#3fcf9a", "#1fa273", "#11815a"]];
    return function (c, W, H, t) {
      var u = H / 270, cx = W / 2, base0 = H * 0.86, f = t / 15 % 1, w = 78 * u, d = 34 * u, h = 17 * u, i, out = f > 0.9 ? (f - 0.9) / 0.1 : 0;
      glow(c, cx, base0 - 70 * u, 170 * u, ROSE, 0.26);
      for (i = 0; i < 5; i++) { c.strokeStyle = "rgba(255,255,255," + (0.13 - i * 0.02) + ")"; c.lineWidth = 1; var k = 1.15 + i * 0.28 + 0.05 * Math.sin(t * 0.7 + i); c.beginPath(); c.moveTo(cx, base0 - d * k); c.lineTo(cx + w * k, base0); c.lineTo(cx, base0 + d * k); c.lineTo(cx - w * k, base0); c.closePath(); c.stroke(); }
      for (i = 0; i < 7; i++) {
        var p = Math.max(0, Math.min(1, (f - i * 0.1) / 0.12)); if (!p) continue;
        var fall = Math.pow(1 - p, 2), y = base0 - i * (h + 5 * u) - fall * 120 * u - out * out * (60 + i * 22) * u + Math.sin(t * 0.9 + i * 0.5) * 1.3 * u, s = 1 - i * 0.035;
        c.globalAlpha = Math.min(1, p * 2.5) * (1 - out); var a = w * s, b = d * s;
        c.fillStyle = col[i][1]; c.beginPath(); c.moveTo(cx - a, y); c.lineTo(cx, y + b); c.lineTo(cx, y + b - h); c.lineTo(cx - a, y - h); c.closePath(); c.fill();
        c.fillStyle = col[i][2]; c.beginPath(); c.moveTo(cx + a, y); c.lineTo(cx, y + b); c.lineTo(cx, y + b - h); c.lineTo(cx + a, y - h); c.closePath(); c.fill();
        c.fillStyle = col[i][0]; c.beginPath(); c.moveTo(cx, y - h - b); c.lineTo(cx + a, y - h); c.lineTo(cx, y - h + b); c.lineTo(cx - a, y - h); c.closePath(); c.fill();
        c.save(); c.transform(1, b / a, -1, b / a, cx, y - h); c.fillStyle = "rgba(255,255,255,.95)"; c.font = "800 " + 25 * u + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(i + 1), 0, 0); c.restore(); c.globalAlpha = 1;
      }
    };
  }
  // Research: a lens glides over scattered data and the pattern shows through it
  function lens() {
    return function (c, W, H, t) {
      var u = H / 270, L = 58 * u, lx = W * (0.5 + 0.3 * Math.sin(t * 0.33)), ly = H * (0.48 + 0.18 * Math.sin(t * 0.52 + 1)), g = 15 * u, x, y;
      function curve(x) { return H * (0.5 + 0.2 * Math.sin(x / W * 9 + 0.6) - 0.1 * (x / W - 0.5)); }
      for (y = g / 2; y < H; y += g) for (x = g / 2; x < W; x += g) {
        var jx = x + (noise(x * 3 + y) - 0.5) * g * 0.8, jy = y + (noise(x + y * 7) - 0.5) * g * 0.8, dx = jx - lx, dy = jy - ly, q = Math.hypot(dx, dy); if (q < L) continue;
        dot(c, jx, jy, 1.25 * u, SKY, 0.2 + 0.22 * Math.sin(t + x * 0.03 + y * 0.05));
      }
      c.save(); c.beginPath(); c.arc(lx, ly, L, 0, TAU); c.fillStyle = "#fdf8ea"; c.fill(); c.clip();
      c.strokeStyle = "rgba(25,176,125,.35)"; c.lineWidth = 7 * u; c.beginPath(); for (x = lx - L; x <= lx + L; x += 4) c.lineTo(x, ly + (curve(lx + (x - lx) * 0.75) - ly) * 1.15); c.stroke();
      for (x = -9; x <= 9; x++) { var px = lx + x * 6.4 * u, n = noise(Math.round(px / (6 * u))); dot(c, px, ly + (curve(lx + (px - lx) * 0.75) - ly) * 1.15 + (n - 0.5) * 13 * u, 3.1 * u, "19,36,77", 0.9); }
      c.restore(); c.strokeStyle = "rgb(" + GOLD + ")"; c.lineWidth = 5.5 * u; c.beginPath(); c.arc(lx, ly, L, 0, TAU); c.stroke();
      c.lineWidth = 12 * u; c.lineCap = "round"; c.strokeStyle = "#c98f0a"; c.beginPath(); c.moveTo(lx + L * 0.77, ly + L * 0.77); c.lineTo(lx + L * 1.32, ly + L * 1.32); c.stroke();
      c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 3 * u; c.beginPath(); c.arc(lx, ly, L * 0.82, Math.PI * 1.08, Math.PI * 1.36); c.stroke();
    };
  }

  // ---------- Questions page background ----------
  function bubbles() {
    return function (c, W, H, t) {
      for (var i = 0; i < 40; i++) {
        var n = noise(i), r = 5 + 21 * n * n, p = (noise(i + 50) + t * (0.012 + 0.014 * (1 - n))) % 1, x = W * noise(i + 100) + Math.sin(t * 0.5 + i) * 14, y = H + r - p * (H + 2 * r), a = Math.sin(p * Math.PI);
        c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = "rgba(" + (i % 4 ? MINT : GOLD) + "," + 0.09 * a + ")"; c.fill(); c.strokeStyle = "rgba(" + (i % 4 ? MINT : GOLD) + "," + 0.42 * a + ")"; c.lineWidth = 1.2; c.stroke();
        c.beginPath(); c.arc(x, y, r * 0.7, Math.PI * 1.1, Math.PI * 1.4); c.strokeStyle = "rgba(255,255,255," + 0.6 * a + ")"; c.stroke();
      }
    };
  }

  // ---------- About page ----------
  // Behind the logo: seeds of a sunflower, with light passing through them
  function sunflower() {
    return function (c, W, H, t) {
      var S = Math.min(W, H) / 2, cx = W / 2, cy = H / 2, r0 = S * 0.5; glow(c, cx, cy, S, GOLD, 0.32);
      for (var i = 0; i < 330; i++) {
        var r = r0 + (S * 0.96 - r0) * Math.sqrt(i / 330), a = i * 2.399963 + t * 0.045, w = 0.5 + 0.5 * Math.sin(r / S * 13 - t * 0.95 + Math.sin(a * 3) * 0.5);
        dot(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r, (0.9 + 3 * w) * S / 170, w > 0.62 ? GOLD : MINT, 0.22 + 0.78 * w);
      }
    };
  }
  function scale() {
    return function (c, W, H, t) {
      var u = H / 170, cx = W / 2, top = H * 0.24, a = 0.26 * Math.sin(t * 0.75) * Math.exp(-((t % 12) / 5)), L = 62 * u; glow(c, cx, H / 2, 95 * u, GOLD, 0.3);
      c.lineCap = "round"; c.strokeStyle = "#fdf8ea"; c.lineWidth = 5 * u; c.beginPath(); c.moveTo(cx, top); c.lineTo(cx, H * 0.84); c.moveTo(cx - 25 * u, H * 0.85); c.lineTo(cx + 25 * u, H * 0.85); c.stroke();
      var A = [cx - Math.cos(a) * L, top - Math.sin(a) * L], B = [cx + Math.cos(a) * L, top + Math.sin(a) * L]; c.strokeStyle = "rgb(" + GOLD + ")"; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); dot(c, cx, top, 6 * u, WHITE, 1);
      [A, B].forEach(function (p, k) {
        var y = p[1] + 48 * u; c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 1.3 * u; c.beginPath(); c.moveTo(p[0] - 23 * u, y); c.lineTo(p[0], p[1]); c.lineTo(p[0] + 23 * u, y); c.stroke();
        c.fillStyle = k ? "rgb(" + MINT + ")" : "rgb(" + SKY + ")"; c.beginPath(); c.arc(p[0], y, 25 * u, 0, Math.PI); c.closePath(); c.fill(); dot(c, p[0], y - 9 * u, 9 * u, k ? GOLD : WHITE, 1);
      });
    };
  }
  function tree() {
    return function (c, W, H, t) {
      var u = H / 170, g = Math.min(1, 0.35 + (t % 24) / 13), n = 0; glow(c, W / 2, H * 0.42, 100 * u, MINT, 0.32);
      (function branch(x, y, a, l, d) {
        var k = Math.max(0, Math.min(1, g * 8.4 - (7 - d))); if (!k) return; a += Math.sin(t * 0.7 + d * 0.8 + x * 0.01) * 0.028 * (8 - d) * 0.55;
        var X = x + Math.cos(a) * l * k, Y = y + Math.sin(a) * l * k; c.strokeStyle = d > 4 ? "#d9a35f" : "rgba(" + MINT + ",.9)"; c.lineWidth = d * 0.95 * u; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); n++;
        if (d === 1) return dot(c, X, Y, (2.2 + 1.2 * Math.sin(t * 1.4 + n)) * u, n % 5 === 0 ? GOLD : MINT, 0.95);
        branch(X, Y, a - 0.42, l * 0.77, d - 1); branch(X, Y, a + 0.38, l * 0.77, d - 1);
      })(W / 2, H * 0.97, -Math.PI / 2, 36 * u, 7);
    };
  }
  function blueprint() {
    return function (c, W, H, t) {
      var u = H / 170, i, cx = W / 2, cy = H / 2, g = 13 * u, f = Math.min(1, (t / 13 % 1) * 1.3); c.strokeStyle = "rgba(170,205,255,.13)"; c.lineWidth = 1; c.beginPath();
      for (i = cx % g; i < W; i += g) { c.moveTo(i, 0); c.lineTo(i, H); } for (i = cy % g; i < H; i += g) { c.moveTo(0, i); c.lineTo(W, i); } c.stroke();
      var P = [[-62, 38], [62, 38], [62, -14], [0, -54], [-62, -14], [-62, 38], [-16, 38], [-16, 4], [16, 4], [16, 38]].map(function (p) { return [cx + p[0] * u, cy + p[1] * u]; }), len = [], T = 0;
      for (i = 1; i < P.length; i++) { var l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); len.push(l); T += l; }
      var left = T * f, tip = P[0]; c.strokeStyle = "#fff"; c.lineWidth = 2.8 * u; c.lineJoin = c.lineCap = "round"; c.beginPath(); c.moveTo(P[0][0], P[0][1]);
      for (i = 0; i < len.length && left > 0; i++) { var k = Math.min(1, left / len[i]); tip = [P[i][0] + (P[i + 1][0] - P[i][0]) * k, P[i][1] + (P[i + 1][1] - P[i][1]) * k]; c.lineTo(tip[0], tip[1]); left -= len[i]; } c.stroke();
      c.strokeStyle = "rgba(" + GOLD + ",.85)"; c.lineWidth = 1.3 * u; c.setLineDash([5 * u, 4 * u]); c.lineDashOffset = -t * 7; c.beginPath(); c.moveTo(cx - 62 * u, cy + 54 * u); c.lineTo(cx + 62 * u, cy + 54 * u); c.moveTo(cx + 80 * u, cy - 54 * u); c.lineTo(cx + 80 * u, cy + 38 * u); c.stroke(); c.setLineDash([]);
      if (f < 1) { glow(c, tip[0], tip[1], 17 * u, GOLD, 0.95); c.save(); c.translate(tip[0], tip[1]); c.rotate(-0.7); c.fillStyle = "#f0b429"; c.fillRect(5 * u, -3.5 * u, 26 * u, 7 * u); c.fillStyle = "#fdf8ea"; c.beginPath(); c.moveTo(0, 0); c.lineTo(6 * u, -3.5 * u); c.lineTo(6 * u, 3.5 * u); c.fill(); c.restore(); }
    };
  }

  // ---------- One title scene for each remaining page ----------
  // Contact: an envelope inside a ring of sound
  function voice() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2], i, u = R / 125; glow(c, p[0], p[1], R * 1.4, SKY, 0.34); c.lineCap = "round";
      for (i = 0; i < 84; i++) { var a = i / 84 * TAU, v = 0.5 + 0.25 * Math.sin(a * 5 + t * 1.1) + 0.25 * Math.sin(a * 8 - t * 0.8), r = R * 0.72, l = (6 + 36 * v * v) * u; c.strokeStyle = "rgba(" + (v > 0.7 ? GOLD : MINT) + "," + (0.35 + 0.65 * v) + ")"; c.lineWidth = 3.4 * u; c.beginPath(); c.moveTo(p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r); c.lineTo(p[0] + Math.cos(a) * (r + l), p[1] + Math.sin(a) * (r + l)); c.stroke(); }
      var w = 88 * u, h = 58 * u, x = p[0] - w / 2, y = p[1] - h / 2 + 9 * u, o = 0.5 - 0.5 * Math.cos(t * 0.7);
      c.fillStyle = "#d8c89f"; c.beginPath(); c.moveTo(x, y); c.lineTo(p[0], y - 34 * u * (2 * o - 1)); c.lineTo(x + w, y); c.fill(); c.fillStyle = "#fff"; rounded(c, x + 8 * u, y + 6 * u - 34 * u * o, w - 16 * u, h * 0.8, 3 * u); c.fill();
      c.fillStyle = "#19b07d"; for (i = 0; i < 3; i++) c.fillRect(x + 17 * u, y + (14 + i * 8) * u - 34 * u * o, (i === 2 ? 28 : 52) * u, 3 * u);
      c.fillStyle = "#fdf8ea"; c.beginPath(); c.moveTo(x, y); c.lineTo(p[0], y + h * 0.56); c.lineTo(x + w, y); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fill(); c.strokeStyle = "#cdbb8c"; c.lineWidth = 1.5 * u; c.stroke();
    };
  }
  // Booking: a clock sweeps out fifteen minutes
  function clock15() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2] * 0.94, i, f = (t / 13) % 1, m = Math.min(1, f / 0.78), fade = f > 0.92 ? (1 - f) / 0.08 : 1, A = -Math.PI / 2; glow(c, p[0], p[1], R * 1.5, GOLD, 0.3);
      c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.fillStyle = "rgba(8,20,50,.72)"; c.fill(); c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = R * 0.04; c.stroke();
      c.globalAlpha = fade; c.beginPath(); c.moveTo(p[0], p[1]); c.arc(p[0], p[1], R * 0.84, A, A + m * TAU / 4); c.closePath(); c.fillStyle = "rgba(" + GOLD + ",.88)"; c.fill(); c.globalAlpha = 1;
      for (i = 0; i < 60; i++) { var a = A + i / 60 * TAU, big = i % 5 === 0, on = i <= m * 15; c.strokeStyle = on ? "rgb(" + GOLD + ")" : "rgba(255,255,255," + (big ? 0.85 : 0.35) + ")"; c.lineWidth = R * (big ? 0.032 : 0.015); c.beginPath(); c.moveTo(p[0] + Math.cos(a) * R * 0.92, p[1] + Math.sin(a) * R * 0.92); c.lineTo(p[0] + Math.cos(a) * R * (big ? 0.8 : 0.86), p[1] + Math.sin(a) * R * (big ? 0.8 : 0.86)); c.stroke(); }
      function hand(a, l, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l); c.stroke(); }
      hand(A + 0.62 * TAU, R * 0.45, R * 0.06, "#fff"); hand(A + m * TAU / 4, R * 0.74, R * 0.045, "#fff"); hand(A + t * TAU / 20, R * 0.8, R * 0.014, "rgb(" + MINT + ")"); dot(c, p[0], p[1], R * 0.065, GOLD, 1);
      c.fillStyle = "#fff"; c.font = "800 " + R * 0.3 + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(1) + digit(5), p[0], p[1] + R * 0.42);
    };
  }
  // Thesis: seven pendulums, one for each stage, drift in and out of step
  function pendulums() {
    var col = ["#f0b429", "#f59f5e", "#ef7f86", "#c79bf2", "#8fb0ff", "#66cbe8", "#66e3b4"];
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2], y = p[1] - R * 1.02, i, k; glow(c, p[0], p[1], R * 1.5, VIOLET, 0.22); c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.moveTo(p[0] - R * 0.35, y); c.lineTo(p[0] + R * 0.35, y); c.stroke();
      for (i = 6; i >= 0; i--) {
        var L = R * (0.62 + i * 0.205), w = TAU * (15 - i) / 84, a = 0.72 * Math.cos(w * t), x0 = p[0], r = R * 0.088;
        for (k = 1; k < 9; k++) { var b = 0.72 * Math.cos(w * (t - k * 0.09)); dot(c, x0 + Math.sin(b) * L, y + Math.cos(b) * L, r * (1 - k * 0.07), i % 2 ? SKY : GOLD, 0.13 * (1 - k / 9)); }
        var X = x0 + Math.sin(a) * L, Y = y + Math.cos(a) * L; c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0, y); c.lineTo(X, Y); c.stroke();
        c.fillStyle = col[i]; c.beginPath(); c.arc(X, Y, r, 0, TAU); c.fill(); c.fillStyle = "#13244d"; c.font = "800 " + r * 1.1 + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(i + 1), X, Y + 0.5);
      }
    };
  }
  // International thesis: a ball climbs a staircase of seven steps that never ends
  function stairs() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2], q = t / 1.9, n = Math.floor(q), f = q - n, e = f * f * (3 - 2 * f), s = R * 0.42, h = R * 0.24, d = R * 0.15, k; glow(c, p[0], p[1], R * 1.5, ROSE, 0.26);
      for (k = 7; k >= -1; k--) {
        var o = k - 3 - e, x = p[0] + o * s - s / 2, y = p[1] + R * 0.34 - o * h, al = Math.max(0, Math.min(1, 3.7 - Math.abs(o) * 1.12)); if (!al) continue; c.globalAlpha = al; var hue = ((n + k) % 7 + 7) % 7;
        c.fillStyle = "hsl(" + (225 + hue * 18) + ",58%,34%)"; c.fillRect(x, y, s, R * 0.62); c.fillStyle = "hsl(" + (225 + hue * 18) + ",78%,72%)"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + d, y - d * 0.7); c.lineTo(x + s + d, y - d * 0.7); c.lineTo(x + s, y); c.closePath(); c.fill();
        c.fillStyle = "rgba(255,255,255,.92)"; c.font = "800 " + R * 0.19 + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(hue + 1), x + s / 2, y + R * 0.2);
      }
      c.globalAlpha = 1; var by = p[1] + R * 0.34 - R * 0.17 - Math.sin(f * Math.PI) * R * 0.44; glow(c, p[0] + d / 2, by, R * 0.42, GOLD, 0.65); dot(c, p[0] + d / 2, by, R * 0.115, GOLD, 1); dot(c, p[0] + d / 2 - R * 0.035, by - R * 0.04, R * 0.03, WHITE, 0.9);
    };
  }
  // Research paper: one unbroken line keeps redrawing a rosette
  function rosette() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2] * 1.08, N = 1500, k, i, d = 0.62 + 0.24 * Math.sin(t * 0.17), b = 0.4 + 0.0004 * Math.sin(t * 0.1), head = (t / 16) % 1; glow(c, p[0], p[1], R * 1.3, MINT, 0.26);
      function at(v) { var a = v * TAU * 2, x = (1 - b) * Math.cos(a) + d * Math.cos((1 - b) / b * a), y = (1 - b) * Math.sin(a) - d * Math.sin((1 - b) / b * a), z = t * 0.05, m = R / (0.6 + d); return [p[0] + (x * Math.cos(z) - y * Math.sin(z)) * m, p[1] + (x * Math.sin(z) + y * Math.cos(z)) * m]; }
      for (var layer = 0; layer < 5; layer++) { c.save(); c.translate(p[0], p[1]); c.rotate(layer * TAU / 25); c.scale(1 - layer * 0.09, 1 - layer * 0.09); c.translate(-p[0], -p[1]); c.strokeStyle = "rgba(" + [GOLD, MINT, SKY, MINT, GOLD][layer] + "," + (0.62 - layer * 0.08) + ")"; c.lineWidth = 1.3; c.beginPath(); for (i = 0; i <= 260; i++) { k = at(i / 260); c.lineTo(k[0], k[1]); } c.stroke(); c.restore(); }
      for (i = 0; i < 40; i++) { k = at((head - i * 0.0016 + 1) % 1); dot(c, k[0], k[1], 4.2 * (1 - i / 42), WHITE, 0.9 * (1 - i / 40)); } glow(c, at(head)[0], at(head)[1], 20, GOLD, 0.8);
    };
  }
  // International research: pages turn inward without end
  function tunnel() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2] * 1.12, N = 24; glow(c, p[0], p[1], R * 1.4, VIOLET, 0.34);
      for (var i = 0; i < N; i++) { var k = ((i / N - t / 42) % 1 + 1) % 1, s = R * (0.04 + 1.12 * Math.pow(k, 1.25)), a = k * 3.1 + t * 0.07; c.save(); c.translate(p[0], p[1]); c.rotate(a); c.strokeStyle = "rgba(" + (i % 4 === 0 ? GOLD : i % 2 ? VIOLET : SKY) + "," + Math.min(1, k * 5) * Math.min(1, (1 - k) * 5) * 0.95 + ")"; c.lineWidth = 0.8 + 2 * k; rounded(c, -s * 0.72, -s, s * 1.44, s * 2, s * 0.09); c.stroke(); c.restore(); }
      glow(c, p[0], p[1], R * 0.24, WHITE, 0.9);
    };
  }
  // Higher studies: an open road runs to the sunrise
  function road() {
    return function (c, W, H, t) {
      var p = spot(W, H), wide = W > 880, vx = p[0], vy = p[1] - p[2] * (wide ? 0.05 : 0.35), R = p[2], i, k, sx = R * 0.62, bottom = H; glow(c, vx, vy, R * 1.9, GOLD, 0.5);
      for (i = 0; i < 28; i++) { var a = Math.PI + (i + 0.5) / 28 * Math.PI, l = R * (0.95 + 0.26 * Math.sin(t * 0.8 + i * 1.3)); c.strokeStyle = "rgba(" + GOLD + ",.42)"; c.lineWidth = 2; c.beginPath(); c.moveTo(vx + Math.cos(a) * sx * 1.14, vy + Math.sin(a) * sx * 1.14); c.lineTo(vx + Math.cos(a) * l, vy + Math.sin(a) * l); c.stroke(); }
      var g = c.createLinearGradient(0, vy - sx, 0, vy); g.addColorStop(0, "#ffe08a"); g.addColorStop(1, "#f08a4b"); c.fillStyle = g; c.beginPath(); c.arc(vx, vy, sx, Math.PI, TAU); c.fill();
      var ext = wide ? W * 0.4 : W, gr = c.createLinearGradient(vx - ext, 0, vx + ext * 0.6, 0); gr.addColorStop(0, "rgba(10,52,64,0)"); gr.addColorStop(0.72, "rgba(12,74,78,.95)"); gr.addColorStop(1, "rgba(12,74,78,.95)"); c.fillStyle = gr; c.fillRect(vx - ext, vy, ext * 2, bottom - vy);
      function X(q, z) { return vx + q * (8 + z * R * 1.05); } var D = bottom - vy;
      c.fillStyle = "#101c3d"; c.beginPath(); c.moveTo(X(-1, 0), vy); c.lineTo(X(1, 0), vy); c.lineTo(X(1, 1), bottom); c.lineTo(X(-1, 1), bottom); c.fill();
      for (i = 0; i < 9; i++) { k = (i / 9 + t / 16) % 1; var z = k * k, z2 = Math.pow(k + 0.045, 2); c.fillStyle = "rgba(" + GOLD + "," + Math.min(1, k * 4) + ")"; c.beginPath(); c.moveTo(X(-0.045, z), vy + z * D); c.lineTo(X(0.045, z), vy + z * D); c.lineTo(X(0.045, z2), vy + z2 * D); c.lineTo(X(-0.045, z2), vy + z2 * D); c.fill();
        [-1.22, 1.22].forEach(function (q) { var x = X(q, z), y = vy + z * D, s = 3 + z * R * 0.4; c.strokeStyle = "rgba(255,255,255," + Math.min(0.85, k * 3) + ")"; c.lineWidth = 0.8 + z * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s); c.stroke(); dot(c, x, y - s, 1 + z * 6, MINT, Math.min(1, k * 3)); }); }
    };
  }
  // Services: one stream of light divides into two paths
  function fork() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2]; function at(v, s) { var x = p[0] - R * 1.55 + v * R * 2.35, q = Math.max(0, (v - 0.38) / 0.62); return [x, p[1] + s * R * 0.72 * q * q * (3 - 2 * q) + Math.sin(v * 9 - t * 0.7) * R * 0.05]; }
      [-1, 1].forEach(function (s) { c.strokeStyle = "rgba(" + (s < 0 ? MINT : GOLD) + ",.28)"; c.lineWidth = 11; c.lineCap = "round"; c.beginPath(); for (var i = 0; i <= 50; i++) { var q = at(i / 50, s); c.lineTo(q[0], q[1]); } c.stroke(); var e = at(1, s); glow(c, e[0], e[1], R * 0.6, s < 0 ? MINT : GOLD, 0.7); dot(c, e[0], e[1], R * 0.13, s < 0 ? MINT : GOLD, 1); });
      for (var i = 0; i < 70; i++) { var v = (noise(i) + t / 11) % 1, s = i % 2 ? 1 : -1, q = at(v, s); dot(c, q[0], q[1] + (noise(i + 80) - 0.5) * 16, 1.4 + 1.8 * noise(i + 30), s < 0 ? MINT : GOLD, Math.sin(v * Math.PI)); }
    };
  }

  var KIND = { thesis: thesis, research: research, wave: wave, guides: guides, funded: funded, mistakes: mistakes, timeline: timeline, words: words, ask: ask, talk: talk, rivers: rivers, balloons: balloons, galaxy: galaxy, blocks: blocks, lens: lens, bubbles: bubbles, sunflower: sunflower, scale: scale, tree: tree, blueprint: blueprint, voice: voice, clock15: clock15, pendulums: pendulums, stairs: stairs, rosette: rosette, tunnel: tunnel, road: road, fork: fork };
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
    var area = cv.closest(".package-card, .guide, .faq-help, .value-card, .page-hero");
    area.addEventListener("mouseenter", function () { target = 0; }); area.addEventListener("mouseleave", function () { target = 1; });
    area.addEventListener("focusin", function () { target = 0; }); area.addEventListener("focusout", function () { target = 1; });
    document.addEventListener("visibilitychange", run); window.addEventListener("resize", size);
    if (still.addEventListener) still.addEventListener("change", run);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(cv);
    size(); run();
  });
})();
