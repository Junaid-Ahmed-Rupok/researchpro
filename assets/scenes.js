// Slow, looping scenes. Each one belongs to a single page; none is used twice.
// Which page gets which title scene is set in HERO_SCENES in tools/build.py.
(function () {
  var TAU = Math.PI * 2, RAD = Math.PI / 180;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var base = (document.currentScript && document.currentScript.src || "").replace(/scenes\.js.*$/, "");
  // Colours for the dark page (night) and the light page (day). pal() picks one just before a picture is drawn.
  var NIGHT = { GOLD: "255,205,86", MINT: "150,214,180", SKY: "238,218,182", VIOLET: "222,164,112", ROSE: "236,146,116", WHITE: "255,255,255", INK: "255,255,255" };
  var LIGHT = { GOLD: "205,140,22", MINT: "40,142,102", SKY: "160,120,62", VIOLET: "196,108,48", ROSE: "212,98,68", WHITE: "134,90,28", INK: "78,58,30" };
  var GOLD, MINT, SKY, VIOLET, ROSE, WHITE, INK, MIX, day = false;
  function pal(d) { var p = d ? LIGHT : NIGHT; day = d; GOLD = p.GOLD; MINT = p.MINT; SKY = p.SKY; VIOLET = p.VIOLET; ROSE = p.ROSE; WHITE = p.WHITE; INK = p.INK; MIX = d ? "source-over" : "lighter"; }
  // These show night or a full landscape, so they keep their own colours on both pages
  var ALWAYS = ["river", "lighthouse", "observatory", "moons", "lanterns"];
  function dayNow(name) { return document.documentElement.getAttribute("data-theme") === "light" && ALWAYS.indexOf(name) < 0; }
  pal(false);
  // "Pause animations" button in the footer; the choice is remembered on this device
  var root = document.documentElement, calm = false;
  try { calm = localStorage.getItem("rp-calm") === "1"; } catch (e) {}
  root.classList.toggle("calm", calm);
  (function () {
    var foot = document.querySelector(".footer-bottom"); if (!foot || still.matches) return;
    var b = document.createElement("button"), bn = root.lang === "bn"; b.type = "button"; b.className = "calm-toggle";
    function label() { b.textContent = calm ? (bn ? "অ্যানিমেশন চালু করুন" : "Play animations") : (bn ? "অ্যানিমেশন থামান" : "Pause animations"); }
    b.addEventListener("click", function () { calm = !calm; root.classList.toggle("calm", calm); try { localStorage.setItem("rp-calm", calm ? "1" : "0"); } catch (e) {} label(); document.dispatchEvent(new Event("rp-calm")); });
    label(); foot.appendChild(b);
  })();
  function noise(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }
  function glow(c, x, y, r, rgb, a) {
    // On paper a glow is a pale wash of sunlight, never a dark stain
    if (day) { rgb = rgb === MINT ? "160,218,188" : rgb === ROSE ? "250,190,162" : "250,212,128"; a *= 0.6; }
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
          c.fillStyle = k ? "rgba(224,218,202," + (0.75 - k * 0.14) + ")" : "#fdf8ea"; c.fill();
        }
        c.strokeStyle = "rgba(59,47,37,.32)"; c.lineWidth = 1.1 * u;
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
        if (inward || n % 3 === 0) dot(c, m[0] + (k[0] - m[0]) * f, m[1] + (k[1] - m[1]) * f, inward ? 2.1 : 1.5, inward ? GOLD : WHITE, Math.sin(f * Math.PI) * (0.35 + 0.6 * z));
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
      c.fillStyle = "#3b2f25"; c.fillRect(cx - w * 0.34, cy - h * 0.38, w * 0.68, 2.6 * u);
      c.fillStyle = "rgba(59,47,37,.38)";
      for (var l = 0; l < 6; l++) { c.fillRect(cx - w * 0.36, cy - h * 0.2 + l * 4.4 * u, w * 0.31, 1.5 * u); c.fillRect(cx + w * 0.05, cy - h * 0.2 + l * 4.4 * u, w * 0.31, 1.5 * u); }
    };
  }

  function rounded(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function digit(n) { return document.documentElement.lang === "bn" ? "০১২৩৪৫৬৭৮৯".charAt(n) : String(n); }

  // ---------- Resources page ----------
  function smooth(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  // Title: northern lights
  function aurora() {
    function strip(rgb) { var o = document.createElement("canvas"); o.width = 1; o.height = 128; var x = o.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, "rgba(" + rgb + ",0)"); g.addColorStop(0.55, "rgba(" + rgb + ",.35)"); g.addColorStop(0.9, "rgba(" + rgb + ",.95)"); g.addColorStop(1, "rgba(" + rgb + ",0)"); x.fillStyle = g; x.fillRect(0, 0, 1, 128); return o; }
    var S = day ? [strip("240,190,96"), strip("240,170,110"), strip("104,196,150")] : [strip("232,172,113"), strip("235,182,130"), strip("70,235,175")];
    return function (c, W, H, t) {
      var i, k, x; for (i = 0; i < 90; i++) dot(c, noise(i) * W, noise(i + 200) * H * 0.85, 0.5 + 0.9 * noise(i + 50), WHITE, (day ? 0.05 : 0.25) + 0.5 * (0.5 + 0.5 * Math.sin(t + i * 2)));
      c.save(); c.globalCompositeOperation = MIX; var st = 5;
      for (k = 0; k < 3; k++) for (x = 0; x < W; x += st) {
        var q = x / 1200, base = H * (0.5 + k * 0.13) + Math.sin(q * 5 + t * 0.2 + k * 2) * H * 0.13 + Math.sin(q * 13 - t * 0.27 + k) * H * 0.045;
        var ray = 0.5 + 0.5 * Math.sin(q * 60 + Math.sin(q * 17 + t * 0.35) * 5 + t * 0.4 + k * 3), slow = 0.5 + 0.5 * Math.sin(q * 6 - t * 0.23 + k * 1.7), h = H * (0.34 + 0.3 * ray * slow + 0.14 * slow);
        c.globalAlpha = (0.13 + 0.42 * ray) * (0.25 + 0.75 * slow); c.drawImage(S[k], x, base - h, day ? st : st + 0.6, h);
      } c.restore();
    };
  }
  // Guide 1: a ribbon of gold silk, endlessly folding through itself
  function silk() {
    var M = 210, L = 9;
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, R = H * 0.158, ry = t * TAU / 40, rx = 0.55 + 0.25 * Math.sin(t * 0.13), seg = [], l, i; glow(c, cx, cy, H * 0.62, "255,190,80", 0.24);
      for (l = 0; l < L; l++) { var prev = null, off = (l / (L - 1) - 0.5) * 0.95;
        for (i = 0; i <= M; i++) {
          var a = i / M * TAU, r = 2 + Math.cos(3 * a), tw = 1.5 * a + t * 0.12, x = (r + off * Math.cos(tw)) * Math.cos(2 * a), y = (r + off * Math.cos(tw)) * Math.sin(2 * a), z = Math.sin(3 * a) + off * Math.sin(tw);
          var X = x * Math.cos(ry) + z * Math.sin(ry), Z = z * Math.cos(ry) - x * Math.sin(ry), Y = y * Math.cos(rx) - Z * Math.sin(rx); Z = y * Math.sin(rx) + Z * Math.cos(rx); var s = 1 + Z * 0.07, q = [cx + X * R * s * 1.25, cy + Y * R * s * 0.92, Z, a, l];
          if (prev) seg.push([prev, q]); prev = q;
        } }
      seg.sort(function (m, n) { return m[0][2] - n[0][2]; });
      seg.forEach(function (s) { var d = (s[0][2] + 3) / 6, sh = Math.pow(0.5 + 0.5 * Math.sin(s[0][3] * 3 - t * 0.8 + s[0][4] * 0.28), 3), v = day ? 38 + 14 * d + 20 * sh : 30 + 26 * d + 36 * sh; c.strokeStyle = "hsla(" + (34 + 12 * sh) + ",92%," + v + "%," + (0.28 + 0.7 * d) + ")"; c.lineWidth = (1.1 + 1.9 * d) * H / 240; c.beginPath(); c.moveTo(s[0][0], s[0][1]); c.lineTo(s[1][0], s[1][1]); c.stroke(); });
    };
  }
  // Guide 2: loose shards gather into one clear gem
  function gem() {
    var g = (1 + Math.sqrt(5)) / 2, V = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(unit);
    var F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]], T = [];
    function unit(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }
    function mid(a, b) { return unit([a[0] + b[0], a[1] + b[1], a[2] + b[2]]); }
    F.forEach(function (f) { var a = V[f[0]], b = V[f[1]], d = V[f[2]], x = mid(a, b), y = mid(b, d), z = mid(d, a); T.push([a, x, z], [b, y, x], [d, z, y], [x, y, z]); });
    function rot(v, a, b) { var x = v[0] * Math.cos(a) + v[2] * Math.sin(a), z = v[2] * Math.cos(a) - v[0] * Math.sin(a); return [x, v[1] * Math.cos(b) - z * Math.sin(b), v[1] * Math.sin(b) + z * Math.cos(b)]; }
    return function (c, W, H, t) {
      var cx = W / 2, cy = H / 2, R = H * 0.34, f = (t / 17) % 1, e = f < 0.42 ? 1 - smooth(f / 0.42) : f < 0.82 ? 0 : smooth((f - 0.82) / 0.18), out = [];
      glow(c, cx, cy, R * (2.1 - 0.4 * e), "226,150,90", 0.24 + 0.3 * (1 - e));
      T.forEach(function (tr, i) {
        var m = unit([tr[0][0] + tr[1][0] + tr[2][0], tr[0][1] + tr[1][1] + tr[2][1], tr[0][2] + tr[1][2] + tr[2][2]]), n = noise(i), push = e * (0.35 + 1.25 * n), spin = e * (n - 0.5) * 5;
        var p = tr.map(function (v) { var d = [v[0] - m[0], v[1] - m[1], v[2] - m[2]]; d = rot(d, spin, spin * 0.7); return rot([m[0] * (1 + push) + d[0], m[1] * (1 + push) + d[1], m[2] * (1 + push) + d[2]], t * TAU / 46, 0.42); });
        var a = p[0], b = p[1], d = p[2], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], nr = unit([u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]);
        out.push([(a[2] + b[2] + d[2]) / 3, p, nr, i]);
      });
      out.sort(function (m, n) { return m[0] - n[0]; });
      out.forEach(function (o) {
        var l = Math.max(0, o[2][0] * -0.45 - o[2][1] * 0.6 + o[2][2] * 0.65), hue = 8 + 34 * (0.5 + 0.5 * Math.sin(o[3] * 1.3 + t * 0.3)), sp = Math.pow(l, 9);
        c.beginPath(); o[1].forEach(function (v) { var s = 1 + v[2] * 0.12; c.lineTo(cx + v[0] * R * s * (1 + 0.35 * e), cy + v[1] * R * s); }); c.closePath();
        c.fillStyle = "hsla(" + hue + ",78%," + (day ? 40 + 34 * l + 20 * sp : 22 + 42 * l + 34 * sp) + "%," + (o[0] < 0 ? 0.35 : 0.88) + ")"; c.fill(); c.strokeStyle = "rgba(248,243,232," + (0.16 + 0.42 * Math.max(0, o[0])) + ")"; c.lineWidth = 0.9; c.stroke();
      });
    };
  }
  // Guide 3: five moons fill with light, one for each step in the list
  function moons() {
    var steps = [].slice.call(document.querySelectorAll(".timeline li")), on = -1;
    return function (c, W, H, t) {
      var tall = H > W, u = tall ? Math.min(W / 300, H / 560) : H / 230, f = (t / 22 % 1) * 5.6, i, now = Math.min(4, Math.floor(f));
      for (i = 0; i < 110; i++) dot(c, noise(i) * W, noise(i + 90) * H, 0.5 + noise(i + 40), WHITE, 0.15 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.8 + i * 1.7)));
      var P = [0, 1, 2, 3, 4].map(function (k) { var v = (k + 0.5) / 5, b = Math.sin(v * Math.PI) ; return tall ? [W * (0.33 + 0.3 * b), H * (0.05 + 0.9 * v), (27 + k * 5) * u] : [W * (0.03 + 0.94 * v), H * (0.62 - 0.22 * b), (19 + k * 3.4) * u]; });
      c.strokeStyle = "rgba(239,229,206,.2)"; c.lineWidth = 1; c.setLineDash([2, 7]); c.lineDashOffset = -t * 5; c.beginPath(); P.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.stroke(); c.setLineDash([]);
      P.forEach(function (p, k) {
        var lit = smooth(f - k), full = (k + 1) / 5, r = p[2], ph = lit * full; if (lit) glow(c, p[0], p[1], r * (1.9 + 0.9 * ph), "242,235,218", (0.2 + 0.45 * full) * lit * (0.88 + 0.12 * Math.sin(t * 0.9 + k)));
        c.save(); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.fillStyle = "#43372d"; c.fill(); c.clip();
        if (ph > 0) {
          var g = c.createRadialGradient(p[0] + r * 0.35, p[1] - r * 0.3, r * 0.1, p[0], p[1], r * 1.15); g.addColorStop(0, "#fffdf3"); g.addColorStop(0.6, "#f3e8c8"); g.addColorStop(1, "#c9b98f"); c.fillStyle = g;
          c.beginPath(); c.arc(p[0], p[1], r, -Math.PI / 2, Math.PI / 2); var x = 1 - 2 * ph; c.ellipse(p[0], p[1], Math.abs(x) * r, r, 0, Math.PI / 2, -Math.PI / 2, x > 0); c.closePath(); c.fill(); c.clip();
          for (var q = 0; q < 7; q++) { c.beginPath(); c.arc(p[0] + (noise(q + k * 9) - 0.5) * r * 1.5, p[1] + (noise(q + 40 + k * 9) - 0.5) * r * 1.5, r * (0.07 + 0.15 * noise(q + 70)), 0, TAU); c.fillStyle = "rgba(150,130,90,.2)"; c.fill(); }
        } c.restore(); c.beginPath(); c.arc(p[0], p[1], r, 0, TAU); c.strokeStyle = "rgba(244,237,221," + (0.22 + 0.3 * lit) + ")"; c.lineWidth = 1; c.stroke();
      });
      if (now !== on && !still.matches) { on = now; steps.forEach(function (li, k) { li.classList.toggle("on", k === on); }); }
    };
  }
  // Guide 4: six lanterns over still water; the matching word lights up beside them
  function lanterns() {
    var terms = [].slice.call(document.querySelectorAll(".glossary .term")), on = -1;
    return function (c, W, H, t) {
      var tall = H > W, u = tall ? W / 340 : H / 260, sea = H * 0.76, now = Math.floor(t / 3.6) % 6, i;
      var L = (tall ? [[0.27, 0.17, 1], [0.7, 0.12, 0.82], [0.5, 0.33, 1.12], [0.22, 0.47, 0.8], [0.78, 0.44, 0.94], [0.48, 0.61, 0.76]] : [[0.12, 0.3, 0.9], [0.29, 0.5, 0.72], [0.43, 0.26, 1], [0.6, 0.48, 0.78], [0.74, 0.24, 0.92], [0.89, 0.46, 0.76]]);
      for (i = 0; i < 60; i++) dot(c, noise(i + 5) * W, noise(i + 300) * sea * 0.9, 0.5 + 0.7 * noise(i), WHITE, 0.15 + 0.35 * (0.5 + 0.5 * Math.sin(t + i)));
      var g = c.createLinearGradient(0, sea, 0, H); g.addColorStop(0, "#4f4338"); g.addColorStop(1, "#1f1914"); c.fillStyle = g; c.fillRect(0, sea, W, H - sea);
      L.forEach(function (l, k) {
        var s = 30 * u * l[2], x = W * l[0] + Math.sin(t * 0.33 + k * 1.9) * 9 * u, y = H * l[1] + Math.sin(t * 0.5 + k * 2.3) * 6 * u, b = k === now ? smooth(Math.sin((t / 3.6 % 1) * Math.PI) * 1.5) : 0, a = Math.sin(t * 0.4 + k) * 0.06;
        for (var q = 0; q < 9; q++) { var ry = sea + 5 * u + q * (H - sea) / 9.5; c.fillStyle = "rgba(255,170,80," + (0.32 + 0.4 * b) * (1 - q / 9) * l[2] + ")"; c.beginPath(); c.ellipse(x + Math.sin(t * 1.3 + q * 1.1 + k) * (2 + q) * u, ry, s * (0.52 - q * 0.02) * (0.75 + 0.25 * Math.sin(t + q * 2)), 1.5 * u, 0, 0, TAU); c.fill(); }
        glow(c, x, y, s * (2.5 + 1.5 * b), "255,160,70", 0.34 + 0.36 * b);
        c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-s * 0.5, -s * 0.72); c.quadraticCurveTo(0, -s * 0.98, s * 0.5, -s * 0.72); c.bezierCurveTo(s * 0.78, -s * 0.2, s * 0.62, s * 0.3, s * 0.4, s * 0.72); c.lineTo(-s * 0.4, s * 0.72); c.bezierCurveTo(-s * 0.62, s * 0.3, -s * 0.78, -s * 0.2, -s * 0.5, -s * 0.72); c.closePath();
        var f = c.createRadialGradient(0, s * 0.45, s * 0.05, 0, 0, s * 1.15); f.addColorStop(0, "#fff6cf"); f.addColorStop(0.35, "#ffcf6b"); f.addColorStop(0.75, "#f5893d"); f.addColorStop(1, "#c4522a"); c.fillStyle = f; c.fill();
        c.strokeStyle = "rgba(140,50,20,.28)"; c.lineWidth = 1; [-0.3, 0, 0.3].forEach(function (v) { c.beginPath(); c.moveTo(v * s * 0.9, -s * 0.8); c.quadraticCurveTo(v * s * 1.6, 0, v * s * 0.85, s * 0.72); c.stroke(); });
        c.strokeStyle = "rgba(110,45,20,.75)"; c.lineWidth = 1.8 * u; c.beginPath(); c.moveTo(-s * 0.4, s * 0.72); c.lineTo(s * 0.4, s * 0.72); c.stroke(); c.restore();
      });
      if (now !== on && !still.matches) { on = now; terms.forEach(function (d, k) { d.classList.toggle("on", k === on); }); }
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
        var a0 = t * (0.16 - i * 0.05) * (i % 2 ? -1 : 1); c.strokeStyle = "rgba(" + INK + "," + (0.2 - i * 0.045) + ")"; c.lineWidth = 1;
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
      c.fillStyle = "#3b2f25"; c.font = "800 " + 25 * u + "px Inter, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("?", cx - 30 * u, y1 + 22 * u);
      bubble(cx - 16 * u, y2, 92 * u, 44 * u, "#19b07d", false);
      if (f < 0.36) for (i = 0; i < 3; i++) dot(c, cx + (14 + i * 16) * u, y2 + 22 * u - Math.max(0, Math.sin(t * 4 - i * 0.8)) * 5 * u, 4 * u, "255,255,255", 0.95);
      else { c.fillStyle = "rgba(255,255,255,.95)"; [62, 48, 56].forEach(function (w, k) { var g = Math.max(0, Math.min(1, (f - 0.36 - k * 0.12) / 0.12)); if (g) { rounded(c, cx - 1 * u, y2 + (10 + k * 10) * u, Math.max(4 * u, w * u * g), 4 * u, 2 * u); c.fill(); } }); }
    };
  }

  // Where a title scene sits: right of the text on wide screens, under it on phones
  function spot(W, H) { return W > 880 ? [W / 2 + Math.min(W, 1160) * 0.3, H * 0.5, Math.min(H * 0.34, 178)] : [W / 2, H - 150, 88]; }

  // ---------- Home page ----------
  // Title: a ring of light that keeps turning inside out
  function vortex() {
    var K = 74, M = 40;
    return function (c, W, H, t) {
      var wide = W > 880, cx = wide ? W / 2 + Math.min(W, 1240) * 0.27 : W / 2, cy = wide ? H * 0.47 : H - 190, S = wide ? Math.min(H * 0.235, W * 0.128, 166) : 96, i, j;
      var rx = 0.62 + 0.2 * Math.sin(t * 0.16), rz = -0.42 + 0.12 * Math.sin(t * 0.11), cxr = Math.cos(rx), sxr = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz), breath = 0.5 + 0.5 * Math.sin(t * TAU / 9);
      glow(c, cx, cy, S * 2.1, "214,170,96", 0.13); glow(c, cx, cy, S * (0.95 + 0.15 * breath), "226,180,96", 0.2 + 0.1 * breath);
      c.save(); c.globalCompositeOperation = MIX; c.lineCap = "round";
      for (i = 0; i < K; i++) {
        var u0 = i / K * TAU + t * 0.05, px = 0, py = 0, has = false;
        for (j = 0; j <= M; j++) {
          var v = j / M * TAU, u = u0 + v * 0.55, r = 0.66 + 0.035 * Math.sin(u * 3 + t * 0.5), q = 1.04 + r * Math.cos(v), x = q * Math.cos(u), y = q * Math.sin(u), z = r * Math.sin(v);
          var Y = y * cxr - z * sxr, Z = y * sxr + z * cxr, s = 1 / (1 - Z * 0.17), X = (x * cz - Y * sz) * S * s + cx, YY = (x * sz + Y * cz) * S * s + cy;
          if (has) {
            var w = Math.pow(0.5 + 0.5 * Math.sin(v * 2 - t * 0.95 + u0 * 4), 3), d = (Z + 1.7) / 3.4, tone = Math.pow(0.5 - 0.5 * Math.cos(v), 0.9), hue = 27 + 17 * tone + 4 * Math.sin(u0 * 2 + t * 0.2);
            c.strokeStyle = "hsla(" + hue + "," + (day ? 78 : 44 + 30 * (1 - tone)) + "%," + (day ? 40 - 8 * tone + 8 * w : 44 + 20 * tone + 18 * w) + "%," + (day ? 0.2 + 0.8 * w : 0.09 + 0.66 * w) * (0.25 + 0.75 * d) + ")"; c.lineWidth = (0.6 + 1.7 * w * d) * S / 160;
            c.beginPath(); c.moveTo(px, py); c.lineTo(X, YY); c.stroke();
          } px = X; py = YY; has = true;
        }
      }
      for (i = 0; i < 90; i++) { var n = noise(i), a = noise(i + 40) * TAU + t * (0.05 + 0.1 * n), R = S * (1.75 + 1.15 * noise(i + 80)); dot(c, cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.62, 0.6 + 1.3 * n, i % 3 ? SKY : GOLD, 0.12 + 0.36 * (0.5 + 0.5 * Math.sin(t + i))); }
      c.restore();
    };
  }
  // Students in Bangladesh: a red sun on a green river, sailing boats and kash flowers
  function river() {
    var sails = [["#f6e7c8", "#d9b98a"], ["#e8693f", "#a83c22"], ["#f3b544", "#b87a1c"]];
    return function (c, W, H, t) {
      var hz = H * 0.6, cx = W * 0.5, R = H * 0.27, i, k, g = c.createLinearGradient(0, 0, 0, hz);
      g.addColorStop(0, "#043a35"); g.addColorStop(0.5, "#0f7a5c"); g.addColorStop(0.82, "#8fb56a"); g.addColorStop(1, "#ffd07a"); c.fillStyle = g; c.fillRect(0, 0, W, hz + 1);
      glow(c, cx, hz - R * 0.55, R * 3.1, "255,190,95", 0.62);
      for (i = 0; i < 7; i++) { var bx = ((noise(i) * 1.3 + t * (0.004 + 0.004 * noise(i + 3))) % 1.3 - 0.15) * W, by = hz * (0.12 + 0.62 * noise(i + 8)), bw = W * (0.12 + 0.16 * noise(i + 5)); c.fillStyle = "rgba(255,226,170,.13)"; for (k = 0; k < 3; k++) { c.beginPath(); c.ellipse(bx + (k - 1) * bw * 0.3, by + k * 3, bw * (0.6 - k * 0.1), H * 0.013, 0, 0, TAU); c.fill(); } }
      var s = c.createRadialGradient(cx - R * 0.2, hz - R * 0.8, R * 0.1, cx, hz - R * 0.55, R); s.addColorStop(0, "#ff7a5c"); s.addColorStop(1, "#e31f3c"); c.fillStyle = s; c.save(); c.beginPath(); c.rect(0, 0, W, hz); c.clip(); c.beginPath(); c.arc(cx, hz - R * 0.55, R, 0, TAU); c.fill(); c.restore();
      // Birds crossing the sun
      var fx = ((t / 34) % 1) * W * 1.3 - W * 0.15; c.strokeStyle = "rgba(23,22,22,.8)"; c.lineWidth = Math.max(1.2, H / 190); c.lineCap = "round";
      for (i = 0; i < 9; i++) { var q = Math.ceil(i / 2) * (i % 2 ? 1 : -1), x = fx - Math.abs(q) * H * 0.052, y = H * 0.2 + q * H * 0.026 + Math.sin(t * 0.6) * 4, w = H * 0.019, f = Math.sin(t * 3.2 + i * 0.7) * w * 0.65; c.beginPath(); c.moveTo(x - w, y - f); c.quadraticCurveTo(x - w * 0.35, y - f * 0.6 - 1, x, y); c.quadraticCurveTo(x + w * 0.35, y - f * 0.6 - 1, x + w, y - f); c.stroke(); }
      // Far bank with palms
      [["#1c6b50", 0.05, 3], ["#0b4637", 0.032, 17]].forEach(function (b, n) { c.fillStyle = b[0]; c.beginPath(); c.moveTo(0, hz + 1); for (x = 0; x <= W + 8; x += 8) { var gap = Math.min(1, Math.abs(x - cx) / (W * (n ? 0.36 : 0.26))); c.lineTo(x, hz - H * b[1] * (0.35 + gap) * (1 + 0.5 * Math.sin(x * 0.031 + b[2]) + 0.28 * Math.sin(x * 0.11 + b[2]))); } c.lineTo(W + 8, hz + 1); c.fill(); });
      [[0.06, 0.25], [0.12, 0.18], [0.9, 0.27], [0.96, 0.2], [0.83, 0.16]].forEach(function (p, n) {
        var x0 = W * p[0], h = H * p[1], sw = Math.sin(t * 0.7 + n) * h * 0.03, tx = x0 + (n < 2 ? 1 : -1) * h * 0.13 + sw, ty = hz - h; c.strokeStyle = c.fillStyle = "#083a2e"; c.lineWidth = h * 0.045; c.beginPath(); c.moveTo(x0, hz); c.quadraticCurveTo(x0, hz - h * 0.6, tx, ty); c.stroke();
        for (k = 0; k < 9; k++) { var a = -Math.PI * (0.02 + k * 0.12), l = h * 0.38, ex = tx + Math.cos(a) * l + sw, ey = ty + Math.sin(a) * l * 0.55 + l * 0.34; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + Math.cos(a) * l * 0.6, ty + Math.sin(a) * l * 0.95, ex, ey); c.quadraticCurveTo(tx + Math.cos(a) * l * 0.5, ty + Math.sin(a) * l * 0.62, tx, ty); c.fill(); }
      });
      // Water and the sun's path on it
      g = c.createLinearGradient(0, hz, 0, H); g.addColorStop(0, "#d9a860"); g.addColorStop(0.12, "#3d8f68"); g.addColorStop(0.5, "#0b5a48"); g.addColorStop(1, "#03251f"); c.fillStyle = g; c.fillRect(0, hz, W, H - hz);
      for (i = 0; i < 26; i++) { var v = i / 26, yy = hz + 2 + v * v * (H - hz) * 0.98 + v * 8, ww = R * (0.95 - 0.35 * v) * (0.62 + 0.38 * Math.sin(t * 1.1 + i * 1.9)), ox = Math.sin(t * 0.8 + i * 1.3) * (3 + 12 * v); c.fillStyle = "rgba(" + (i % 3 ? "255,72,66" : "255,196,110") + "," + (0.72 - 0.45 * v) + ")"; c.beginPath(); c.ellipse(cx + ox, yy, ww, 1.1 + 2.5 * v, 0, 0, TAU); c.fill(); }
      for (i = 0; i < 60; i++) { v = noise(i + 60); yy = hz + 4 + v * v * (H - hz); x = ((noise(i) + t * 0.006 * (1 + v)) % 1) * W; c.fillStyle = "rgba(225,255,230," + (0.08 + 0.2 * (0.5 + 0.5 * Math.sin(t * 1.2 + i * 2))) + ")"; c.fillRect(x, yy, (8 + 34 * v), 1 + v); }
      // Boats, far to near
      [[0.33, 0.045, 0.42, -1, 0], [0.62, 0.13, 0.66, 1, 1], [0.12, 0.27, 1, 1, 2]].forEach(function (b, n) {
        var span = W * 1.36, x = ((b[0] * W + b[3] * t * (3.2 + 5 * b[2]) + W * 0.18) % span + span) % span - W * 0.18, y = hz + H * b[1] + Math.sin(t * 0.9 + n * 2) * 1.8 * b[2], u = H * 0.3 * b[2];
        function boat(dim) {
          c.fillStyle = sails[b[4]][0]; c.beginPath(); c.moveTo(-u * 0.08, -u * 1.08); c.bezierCurveTo(u * 0.62, -u * 1.0, u * (0.72 + 0.05 * Math.sin(t * 0.8 + n)), -u * 0.42, u * 0.36, -u * 0.16); c.lineTo(-u * 0.14, -u * 0.16); c.closePath(); c.fill();
          c.strokeStyle = sails[b[4]][1]; c.lineWidth = Math.max(1, u * 0.016); for (var z = 1; z < 5; z++) { c.beginPath(); c.moveTo(-u * 0.09, -u * (1.08 - z * 0.185)); c.quadraticCurveTo(u * 0.3, -u * (1.1 - z * 0.185), u * (0.54 - Math.abs(z - 2.4) * 0.035), -u * (0.98 - z * 0.17)); c.stroke(); }
          c.strokeStyle = "#3a2015"; c.lineWidth = u * 0.032; c.beginPath(); c.moveTo(-u * 0.1, 0); c.lineTo(-u * 0.07, -u * 1.16); c.stroke();
          c.fillStyle = "#2a1710"; c.beginPath(); c.moveTo(-u * 0.86, -u * 0.27); c.quadraticCurveTo(-u * 0.5, u * 0.0, 0, u * 0.01); c.quadraticCurveTo(u * 0.55, 0, u * 0.86, -u * 0.22); c.quadraticCurveTo(u * 0.6, u * 0.13, 0, u * 0.14); c.quadraticCurveTo(-u * 0.6, u * 0.13, -u * 0.86, -u * 0.27); c.fill();
          c.fillStyle = "#6d3f22"; c.beginPath(); c.moveTo(-u * 0.56, u * 0.0); c.quadraticCurveTo(-u * 0.36, -u * 0.33, -u * 0.14, u * 0.0); c.fill();
          if (!dim) { c.fillStyle = "#17100d"; c.beginPath(); c.arc(-u * 0.67, -u * 0.35, u * 0.045, 0, TAU); c.fill(); c.fillRect(-u * 0.705, -u * 0.31, u * 0.07, u * 0.2); c.strokeStyle = "#17100d"; c.lineWidth = u * 0.018; c.beginPath(); c.moveTo(-u * 0.64, -u * 0.25); c.lineTo(-u * (0.92 + 0.04 * Math.sin(t)), u * 0.17); c.stroke(); }
        }
        c.save(); c.translate(x, y + u * 0.13); c.scale(b[3], -0.55); c.globalAlpha = 0.26; boat(true); c.restore(); c.save(); c.translate(x, y); c.scale(b[3], 1); c.rotate(Math.sin(t * 0.7 + n) * 0.018); boat(false); c.restore();
      });
      // Kash flowers in front
      for (i = 0; i < 26; i++) { var left = i % 2, n1 = noise(i + 11), x1 = left ? W * 0.17 * n1 : W - W * 0.17 * n1, h1 = H * (0.16 + 0.24 * noise(i + 31)) * (1 - 0.4 * n1), b1 = Math.sin(t * 0.8 + i * 0.6) * h1 * 0.09 + (left ? 1 : -1) * h1 * 0.2, X = x1 + b1, Y = H - h1; c.strokeStyle = "#0c3f2f"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x1, H + 2); c.quadraticCurveTo(x1, H - h1 * 0.5, X, Y); c.stroke(); for (k = 0; k < 9; k++) { var e = k / 9; c.strokeStyle = "rgba(255,250,235," + (0.85 - 0.45 * e) + ")"; c.lineWidth = 2.6 - 1.4 * e; c.beginPath(); c.moveTo(X - b1 * 0.3 * e, Y + h1 * 0.34 * e); c.lineTo(X - b1 * 0.3 * e + (k % 2 ? 1 : -1) * h1 * 0.075 * (1 - Math.abs(e - 0.5)), Y + h1 * (0.34 * e - 0.07)); c.stroke(); } }
    };
  }
  // Why us: a turning loss landscape; each light rolls down to the lowest point, as training does
  function landscape() {
    var G = 30, E = 1.5; function z(x, y) { return 0.3 * (x * x + y * y) + 0.2 * Math.sin(2.6 * x + 0.6) * Math.cos(2.3 * y) - 0.32 * Math.exp(-((x - 0.35) * (x - 0.35) + (y + 0.25) * (y + 0.25)) * 3); }
    var runs = [[-1.35, 1.2], [1.4, 1.25], [-1.25, -1.35], [1.38, -1.2], [-0.2, 1.42]].map(function (p) { var x = p[0], y = p[1], vx = 0, vy = 0, out = []; for (var i = 0; i < 260; i++) { out.push([x, y]); var h = 0.01, gx = (z(x + h, y) - z(x - h, y)) / (2 * h), gy = (z(x, y + h) - z(x, y - h)) / (2 * h); vx = vx * 0.955 - gx * 0.0019; vy = vy * 0.955 - gy * 0.0019; x += vx; y += vy; } return out; });
    return function (c, W, H, t) {
      var cx = W / 2, cy = H * 0.68, S = Math.min(W * 0.226, H * 0.31), a = t * TAU / 52, ca = Math.cos(a), sa = Math.sin(a), tl = 0.62 + 0.08 * Math.sin(t * 0.17), ct = Math.cos(tl), st = Math.sin(tl), cells = [], i, j;
      function pr(x, y, h) { var X = x * ca - y * sa, Y = x * sa + y * ca, s = 1 / (1 - Y * 0.13); return [cx + X * S * s, cy + (Y * st - (h - 0.28) * ct * 1.12) * S * s, Y]; }
      glow(c, cx, H * 0.55, H * 0.5, "214,170,96", 0.2);
      var P = []; for (i = 0; i <= G; i++) { P.push([]); for (j = 0; j <= G; j++) { var x = (i / G - 0.5) * 2 * E, y = (j / G - 0.5) * 2 * E, h = z(x, y); P[i].push([pr(x, y, h), h]); } }
      for (i = 0; i < G; i++) for (j = 0; j < G; j++) cells.push([P[i][j][0][2] + P[i + 1][j + 1][0][2], i, j]); cells.sort(function (m, n) { return m[0] - n[0]; });
      cells.forEach(function (q) {
        var A = P[q[1]][q[2]], B = P[q[1] + 1][q[2]], C = P[q[1] + 1][q[2] + 1], D = P[q[1]][q[2] + 1], h = (A[1] + C[1]) / 2, k = Math.max(0, Math.min(1, (h + 0.36) / 1.75)), band = Math.pow(0.5 + 0.5 * Math.sin(h * 17 - t * 1.1), 6), sl = (C[1] - A[1]) * 0.9;
        c.fillStyle = "hsl(" + (26 + 18 * k) + "," + (day ? 48 + 26 * k : 14 + 52 * k) + "%," + (day ? Math.min(88, 46 + 26 * k + 12 * band + sl * 12) : Math.max(11, 17 + 40 * k + 15 * band + sl * 12)) + "%)"; c.beginPath(); c.moveTo(A[0][0], A[0][1]); c.lineTo(B[0][0], B[0][1]); c.lineTo(C[0][0], C[0][1]); c.lineTo(D[0][0], D[0][1]); c.closePath(); c.fill(); c.strokeStyle = "rgba(255,255,255,.13)"; c.lineWidth = 0.6; c.stroke();
      });
      runs.forEach(function (r, n) { var hd = Math.floor(((t / 9 + n * 0.2) % 1) * 300); for (var b = 26; b >= 0; b--) { var id = Math.min(259, hd - b * 2); if (id < 0) continue; var o = r[id], e = pr(o[0], o[1], z(o[0], o[1]) + 0.045), fade = Math.min(1, (300 - hd) / 30); if (!b) glow(c, e[0], e[1], 17, GOLD, 0.95 * fade); dot(c, e[0], e[1], b ? 2.5 * (1 - b / 28) : 4.4, b ? (day ? "150,70,14" : GOLD) : "255,251,236", fade * (b ? 0.8 * (1 - b / 27) : 1)); } });
    };
  }
  // Last call: stars drift past
  function drift() {
    return function (c, W, H, t) {
      var cx = W * 0.72, cy = H * 0.45; c.lineCap = "round"; glow(c, cx, cy, H * 0.75, "214,170,96", 0.16);
      for (var i = 0; i < 260; i++) { var p = (noise(i) + t / 26) % 1, q = p * p, a = noise(i + 500) * TAU + t * 0.012, R = Math.hypot(W, H) * 0.72, r0 = q * R, r1 = Math.pow(Math.max(0, p - 0.022), 2) * R; c.strokeStyle = "rgba(" + (i % 3 ? SKY : GOLD) + "," + Math.min(1, p * 2.4) * 0.8 + ")"; c.lineWidth = 0.5 + 2 * q; c.beginPath(); c.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 * 0.8); c.lineTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * 0.8); c.stroke(); }
    };
  }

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
      for (i = 0; i < 9; i++) { var x = ((noise(i) * W * 1.4 + t * (3 + 4 * noise(i + 9))) % (W * 1.4)) - W * 0.2, y = H * (0.1 + 0.85 * noise(i + 20)); c.fillStyle = day ? "rgba(255,255,255,.75)" : "rgba(255,255,255,.1)"; [0, 1, 2].forEach(function (k) { c.beginPath(); c.ellipse(x + k * 18 * u, y - (k === 1 ? 6 : 0) * u, 22 * u, 10 * u, 0, 0, TAU); c.fill(); }); }
      for (i = 60; i > 0; i--) { var q = way(t - i * 0.055, W, H); dot(c, q[0], q[1], 1.9 * u * (1 - i / 62), GOLD, 0.75 * (1 - i / 60)); }
      B.forEach(function (b, n) {
        var r = 25 * u * b.s, x = W * b.x + Math.sin(t * 0.35 + n) * 5 * u, y = H * b.y + Math.sin(t * 0.6 + n * 1.7) * 8 * u;
        c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x - r * 0.62, y + r * 0.82); c.lineTo(x - r * 0.2, y + r * 1.5); c.moveTo(x + r * 0.62, y + r * 0.82); c.lineTo(x + r * 0.2, y + r * 1.5); c.stroke();
        c.fillStyle = "#c98a3a"; rounded(c, x - r * 0.24, y + r * 1.48, r * 0.48, r * 0.34, 2); c.fill();
        c.fillStyle = "#fdf8ea"; c.beginPath(); c.arc(x, y, r * 1.08, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x - r * 0.72, y + r * 0.78); c.lineTo(x, y + r * 1.3); c.lineTo(x + r * 0.72, y + r * 0.78); c.fill();
        if (b.im.complete && b.im.naturalWidth) { c.save(); c.beginPath(); c.arc(x, y, r * 0.98, 0, TAU); c.clip(); c.drawImage(b.im, x - r, y - r, r * 2, r * 2); c.restore(); }
        var g = c.createRadialGradient(x - r * 0.4, y - r * 0.45, 0, x, y, r); g.addColorStop(0, "rgba(255,255,255,.4)"); g.addColorStop(0.6, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(29,22,16,.35)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
      });
      var p = way(t, W, H), o = way(t - 0.08, W, H), a = Math.atan2(p[1] - o[1], p[0] - o[0]), s = 15 * u;
      c.save(); c.translate(p[0], p[1]); c.rotate(a); c.fillStyle = "#fff"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s, -s * 0.7); c.lineTo(-s * 0.55, 0); c.closePath(); c.fill(); c.fillStyle = "#e8e2d3"; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s, s * 0.7); c.lineTo(-s * 0.55, 0); c.closePath(); c.fill(); c.restore();
    };
  }

  // ---------- International page ----------
  // Title: five silk flags glide forward in turn
  function silkflags(redraw) {
    var tick = 0, fw = 400, fh = 300, pad = 40;
    var F = ["us", "eu", "ca", "au", "nz"].map(function (k) { var o = { img: null, cloth: document.createElement("canvas") }, im = new Image(); o.cloth.width = fw + pad * 2; o.cloth.height = fh + pad * 2; im.onload = function () { var r = document.createElement("canvas"); r.width = fw; r.height = fh; r.getContext("2d").drawImage(im, 0, 0, fw, fh); o.img = r; redraw(); }; im.src = base + "flags/wide/" + k + ".svg"; return o; });
    function wave(o, t, n) {
      var x = o.cloth.getContext("2d"), st = 5; x.clearRect(0, 0, o.cloth.width, o.cloth.height); if (!o.img) return;
      for (var i = 0; i < fw; i += st) {
        var p = i / fw, amp = 25 * Math.pow(p, 0.75), a = p * 8.2 - t * 2.1 + n, y = Math.sin(a) * amp + Math.sin(a * 0.53 + 1) * amp * 0.4, sl = Math.cos(a) * Math.pow(p, 0.5), X = pad + i, sh = 1 + 0.02 * Math.sin(a);
        x.drawImage(o.img, i, 0, st, fh, X, pad + y - (sh - 1) * fh / 2, st, fh * sh);
        x.fillStyle = sl > 0 ? "rgba(255,255,255," + 0.3 * sl * sl + ")" : "rgba(22,17,12," + 0.5 * sl * sl + ")"; x.fillRect(X, pad + y - (sh - 1) * fh / 2, st, fh * sh);
      }
    }
    return function (c, fullW, fullH, t) {
      var wide = fullW > 880, W = wide ? 600 : fullW, H = wide ? Math.min(fullH - 30, 400) : 250; c.save(); c.translate(wide ? fullW / 2 + Math.min(fullW, 1160) * 0.265 - W / 2 : 0, wide ? (fullH - 34 - H) / 2 : fullH - 296);
      glow(c, W / 2, H * 0.42, H * 0.75, "226,209,169", 0.35);
      tick++; var cx = W / 2, floor = H * 0.83, i, p = (t - 5) / 5, k = Math.floor(p), turn = k + smooth((p - k - 0.5) / 0.5), order = [];
      for (i = 0; i < 6; i++) { var bx = W * (i / 5), a = Math.sin(t * 0.22 + i * 1.7) * 0.42, L = H * 1.5; c.save(); c.translate(bx, -H * 0.12); c.rotate(a); var g = c.createLinearGradient(0, 0, 0, L); g.addColorStop(0, "rgba(" + (i % 2 ? "229,213,176" : "255,200,140") + (day ? ",.2)" : ",.3)")); g.addColorStop(1, "rgba(229,213,176,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(-4, 0); c.lineTo(4, 0); c.lineTo(H * 0.22, L); c.lineTo(-H * 0.22, L); c.fill(); c.restore(); }
      for (i = 0; i < 26; i++) { var n = noise(i), y = (noise(i + 30) - t * (0.008 + 0.012 * n) % 1 + 1) % 1; glow(c, W * noise(i + 60) + Math.sin(t * 0.4 + i) * 9, y * H, 2 + 7 * n, i % 3 ? "255,214,140" : "234,221,191", 0.5 * Math.sin(y * Math.PI)); }
      F.forEach(function (o, n) { var a = (n - turn) * TAU / 5; order.push([Math.cos(a), Math.sin(a), n, o]); }); order.sort(function (m, n) { return m[0] - n[0]; });
      order.forEach(function (q) {
        var d = (q[0] + 1) / 2, s = (0.36 + 0.64 * d * d) * H * 0.56 / fh, w = (fw + pad * 2) * s, h = (fh + pad * 2) * s, x = cx + q[1] * W * 0.31 - fw * s * 0.47, base2 = floor - (1 - d) * H * 0.13, top = base2 - H * (0.42 + 0.31 * d * d), o = q[3];
        if (d > 0.6 || (tick + q[2]) % 3 === 0 || !o.drawn) { wave(o, t, q[2] * 1.3); o.drawn = !!o.img; } if (d > 0.85) glow(c, x + fw * s * 0.47, top + fh * s * 0.5, fw * s * 0.95, "255,215,150", 0.42 * (d - 0.85) / 0.15);
        c.globalAlpha = Math.min(1, 0.3 + 1.5 * d); var pw = Math.max(2, 9 * s), pg = c.createLinearGradient(x - pw, 0, x + pw * 0.3, 0); pg.addColorStop(0, "#8a5d12"); pg.addColorStop(0.5, "#ffe9a8"); pg.addColorStop(1, "#a87419"); c.fillStyle = pg; c.fillRect(x - pw * 0.8, top - 10 * s, pw, base2 - top + 10 * s); dot(c, x - pw * 0.3, top - 16 * s, 10 * s, "255,214,110", 1);
        c.drawImage(o.cloth, x - pad * s, top - pad * s, w, h);
        c.save(); c.translate(0, base2 * 2); c.scale(1, -1); c.globalAlpha = 0.13 * d; c.drawImage(o.cloth, x - pad * s, top - pad * s, w, h); c.restore();
        c.globalAlpha = 0.62 * (1 - d); c.globalAlpha = 1;
      });
      c.restore();
    };
  }
  // Thesis: a lighthouse turns above the sea and shows a sailing ship the way
  function lighthouse() {
    return function (c, W, H, t) {
      var u = H / 270, hz = H * 0.62, lx = W * 0.74, ly = H * 0.255, i, k, x, g = c.createLinearGradient(0, 0, 0, hz), th = t * TAU / 9, cs = Math.cos(th), toward = Math.max(0, Math.sin(th));
      g.addColorStop(0, "#2d241c"); g.addColorStop(0.42, "#58493c"); g.addColorStop(0.74, "#c2517e"); g.addColorStop(1, "#ffb27a"); c.fillStyle = g; c.fillRect(0, 0, W, hz + 2);
      for (i = 0; i < 70; i++) { var sy = noise(i + 90) * hz * 0.62; dot(c, noise(i) * W, sy, (0.5 + 0.9 * noise(i + 33)) * u, WHITE, (0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 2))) * (1 - sy / hz)); }
      glow(c, W * 0.24, hz, 170 * u, "255,200,130", 0.55);
      for (i = 0; i < 9; i++) { var n = noise(i + 4), bx = ((noise(i) + t * (0.0022 + 0.003 * n)) % 1.3 - 0.15) * W, by = hz * (0.38 + 0.52 * noise(i + 20)), bw = (50 + 90 * n) * u; c.fillStyle = i % 2 ? "rgba(255,170,150,.2)" : "rgba(78,64,52,.3)"; for (k = 0; k < 4; k++) { c.beginPath(); c.ellipse(bx + (k - 1.5) * bw * 0.42, by - (k % 2) * 4 * u, bw * 0.44, (5 + 4 * n) * u, 0, 0, TAU); c.fill(); } }
      // The beam: two arms sweeping round
      c.save(); c.globalCompositeOperation = MIX;
      [1, -1].forEach(function (s) {
        var d = cs * s, L = W * 0.95 * d, near = Math.sin(th) * s, spread = (13 + 34 * Math.max(0, near) + 8 * Math.abs(d)) * u, dy = 24 * near * u; if (Math.abs(d) < 0.03) return;
        [[1, 0.2], [0.55, 0.26], [0.22, 0.34]].forEach(function (q) { var b = c.createLinearGradient(lx, 0, lx + L, 0); b.addColorStop(0, "rgba(255,240,190," + q[1] * (0.9 + 0.7 * Math.max(0, near)) + ")"); b.addColorStop(1, "rgba(255,240,190,0)"); c.fillStyle = b; c.beginPath(); c.moveTo(lx, ly - 2 * u); c.lineTo(lx + L, ly + dy - spread * q[0] * 1.5); c.lineTo(lx + L, ly + dy + spread * q[0] * 1.5); c.lineTo(lx, ly + 2 * u); c.fill(); });
      }); c.restore();
      g = c.createLinearGradient(0, hz, 0, H); g.addColorStop(0, "#e08a7c"); g.addColorStop(0.14, "#776048"); g.addColorStop(1, "#2b231c"); c.fillStyle = g; c.fillRect(0, hz, W, H - hz);
      for (i = 0; i < 34; i++) { var v = i / 34; c.fillStyle = "rgba(255,205,150," + 0.5 * (1 - v) * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 2.1)) + ")"; c.fillRect(W * 0.24 + Math.sin(i * 7.7) * (24 + 60 * v) * u - 16 * u, hz + 2 + v * v * (H - hz) * 0.8, (18 + 26 * v) * u, 1.3 * u); }
      function swell(n, x) { return hz + (H - hz) * (0.12 + n * 0.19) + Math.sin(x / (46 + n * 17) / u + t * (0.55 + n * 0.09) + n * 2) * (2 + n * 2.1) * u + Math.sin(x / (19 + n * 6) / u - t * 0.7 + n) * (0.8 + n * 0.8) * u; }
      var cols = ["#795f45", "#71563a", "#56483c", "#43382e", "#2f261f"];
      function sea(n) {
        c.fillStyle = cols[n]; c.beginPath(); c.moveTo(0, H); for (x = 0; x <= W + 6; x += 6) c.lineTo(x, swell(n, x)); c.lineTo(W, H); c.fill();
        c.strokeStyle = "rgba(255,215,205," + (0.5 - n * 0.06) + ")"; c.lineWidth = (0.8 + n * 0.25) * u; c.beginPath(); for (x = 0; x <= W + 6; x += 6) c.lineTo(x, swell(n, x)); c.stroke();
        var sx = lx + cs * W * 0.5, a = 0.35 * Math.abs(cs); [[sx, a], [lx - cs * W * 0.5, a]].forEach(function (q) { if (q[0] > -W * 0.3 && q[0] < W * 1.3) { c.fillStyle = "rgba(255,240,190," + q[1] * 0.35 + ")"; c.beginPath(); c.ellipse(q[0], swell(n, q[0]) + 6 * u, 70 * u, 3.2 * u, 0, 0, TAU); c.fill(); } });
      }
      sea(0);
      // Ship
      var X = W * (0.06 + 0.44 * (0.5 - 0.5 * Math.cos(t * TAU / 120 + 1.5))), Y = swell(1, X) + 1 * u, lit = 0.25 + 0.75 * Math.pow(Math.abs(cs), 2), S = 30 * u; c.save(); c.translate(X, Y); c.rotate(Math.sin(t * 0.8) * 0.045);
      glow(c, 6 * u, -S * 0.9, S * 1.7, "255,235,190", 0.3 * lit); c.strokeStyle = "#26201a"; c.lineWidth = 1.5 * u; [[-0.42, 1.55], [0.12, 1.85], [0.62, 1.4]].forEach(function (m) { c.beginPath(); c.moveTo(m[0] * S, 0); c.lineTo(m[0] * S, -m[1] * S); c.stroke(); for (k = 0; k < 3; k++) { var yy = -m[1] * S * (0.36 + k * 0.235), w = S * (0.3 - k * 0.055), hh = m[1] * S * 0.2; c.fillStyle = "rgb(" + Math.round(200 + 55 * lit) + "," + Math.round(165 + 75 * lit) + "," + Math.round(165 + 40 * lit) + ")"; c.beginPath(); c.moveTo(m[0] * S - w, yy); c.quadraticCurveTo(m[0] * S + w * 0.2, yy - 3 * u, m[0] * S + w, yy); c.quadraticCurveTo(m[0] * S + w * 1.5, yy - hh * 0.5, m[0] * S + w * 0.86, yy - hh); c.lineTo(m[0] * S - w * 0.86, yy - hh); c.quadraticCurveTo(m[0] * S - w * 0.4, yy - hh * 0.5, m[0] * S - w, yy); c.fill(); } });
      c.fillStyle = "#f6dcc0"; c.beginPath(); c.moveTo(0.68 * S, -1.2 * S); c.lineTo(1.32 * S, -0.22 * S); c.lineTo(0.74 * S, -0.3 * S); c.fill(); c.fillStyle = "#25201b"; c.beginPath(); c.moveTo(-0.92 * S, -0.36 * S); c.lineTo(-0.62 * S, -0.15 * S); c.lineTo(0.8 * S, -0.15 * S); c.lineTo(1.3 * S, -0.3 * S); c.quadraticCurveTo(1.0 * S, 0.22 * S, 0.7 * S, 0.26 * S); c.lineTo(-0.7 * S, 0.26 * S); c.quadraticCurveTo(-0.9 * S, 0.05 * S, -0.92 * S, -0.36 * S); c.fill(); for (k = 0; k < 6; k++) dot(c, (-0.55 + k * 0.23) * S, 0.02 * S, 1.3 * u, GOLD, 0.95); c.restore();
      sea(1); sea(2);
      // Cliff, cottage and tower
      c.fillStyle = "#2b241d"; c.beginPath(); c.moveTo(W * 0.53, H); c.lineTo(W * 0.575, H * 0.83); c.lineTo(W * 0.61, H * 0.79); c.lineTo(W * 0.64, H * 0.685); c.quadraticCurveTo(W * 0.72, H * 0.635, W * 0.82, H * 0.655); c.quadraticCurveTo(W * 0.93, H * 0.63, W + 4, H * 0.57); c.lineTo(W + 4, H); c.fill();
      c.fillStyle = "#483c32"; c.beginPath(); c.moveTo(W * 0.64, H * 0.685); c.quadraticCurveTo(W * 0.72, H * 0.635, W * 0.82, H * 0.655); c.quadraticCurveTo(W * 0.93, H * 0.63, W + 4, H * 0.57); c.lineTo(W + 4, H * 0.62); c.quadraticCurveTo(W * 0.88, H * 0.7, W * 0.76, H * 0.7); c.closePath(); c.fill();
      var bx2 = W * 0.86, bh = H * 0.645; c.fillStyle = "#4e433a"; c.fillRect(bx2, bh - 20 * u, 40 * u, 21 * u); c.fillStyle = "#8a3450"; c.beginPath(); c.moveTo(bx2 - 5 * u, bh - 19 * u); c.lineTo(bx2 + 8 * u, bh - 34 * u); c.lineTo(bx2 + 33 * u, bh - 34 * u); c.lineTo(bx2 + 45 * u, bh - 19 * u); c.fill(); [8, 25].forEach(function (q) { glow(c, bx2 + q * u + 3 * u, bh - 9 * u, 15 * u, GOLD, 0.7); c.fillStyle = "#ffe29a"; c.fillRect(bx2 + q * u, bh - 13 * u, 7 * u, 8 * u); });
      var tb = H * 0.665, tt = ly + 11 * u, w0 = 15 * u, w1 = 9 * u; for (k = 0; k < 6; k++) { var a0 = k / 6, a1 = (k + 1) / 6, y0 = tb + (tt - tb) * a0, y1 = tb + (tt - tb) * a1, h0 = w0 + (w1 - w0) * a0, h1 = w0 + (w1 - w0) * a1, gg = c.createLinearGradient(lx - w0, 0, lx + w0, 0), red = k % 2; gg.addColorStop(0, red ? "#ef5a55" : "#fff5ea"); gg.addColorStop(1, red ? "#7c1f3c" : "#bbad9f"); c.fillStyle = gg; c.beginPath(); c.moveTo(lx - h0, y0); c.lineTo(lx + h0, y0); c.lineTo(lx + h1, y1 - 0.5); c.lineTo(lx - h1, y1 - 0.5); c.fill(); }
      c.fillStyle = "#ffe29a"; [0.25, 0.58].forEach(function (q) { c.fillRect(lx - 2 * u, tb + (tt - tb) * q - 5 * u, 4 * u, 7 * u); });
      c.fillStyle = "#2d2721"; c.fillRect(lx - 14 * u, tt - 3 * u, 28 * u, 4 * u); c.fillStyle = "#ffeeb8"; c.fillRect(lx - 7 * u, ly - 7 * u, 14 * u, 16 * u); c.fillStyle = "#2d2721"; c.fillRect(lx - 0.8 * u, ly - 7 * u, 1.6 * u, 16 * u); c.beginPath(); c.moveTo(lx - 10 * u, ly - 6 * u); c.quadraticCurveTo(lx, ly - 25 * u, lx + 10 * u, ly - 6 * u); c.fill(); c.fillRect(lx - 0.7 * u, ly - 26 * u, 1.4 * u, 10 * u);
      glow(c, lx, ly, (44 + 100 * Math.pow(toward, 6)) * u, "255,240,190", 0.75 + 0.25 * toward); glow(c, lx, ly, 15 * u, WHITE, 0.95);
      sea(3); for (i = 0; i < 12; i++) { var f = (t * 0.35 + noise(i)) % 1; dot(c, W * (0.54 + 0.09 * noise(i + 7)), H * 0.87 - Math.sin(f * Math.PI) * 26 * u * noise(i + 3), 1.8 * u, WHITE, 0.55 * (1 - f)); } sea(4);
    };
  }
  // Research: a mountain observatory; the whole sky wheels round one star
  function observatory() {
    return function (c, W, H, t) {
      var u = H / 270, px = W * 0.64, py = H * 0.33, i, k, x, g = c.createLinearGradient(0, 0, 0, H * 0.85), turn = -t * 0.034;
      g.addColorStop(0, "#110d0a"); g.addColorStop(0.5, "#34281e"); g.addColorStop(0.8, "#5c4a3a"); g.addColorStop(1, "#e59a62"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.lineCap = "round"; var far = Math.hypot(W, H) * 0.78;
      for (i = 0; i < 230; i++) {
        var n = noise(i), r = 7 * u + Math.pow(noise(i + 210), 1.15) * far, a = noise(i + 420) * TAU + turn, len = 0.34 + 0.42 * noise(i + 630), hue = ["239,229,206", "255,255,255", "255,214,150", "150,235,235", "255,180,160"][i % 5], al = 0.25 + 0.65 * n;
        for (k = 0; k < 2; k++) { c.strokeStyle = "rgba(" + hue + "," + al * [0.35, 0.95][k] + ")"; c.lineWidth = (0.5 + 1.1 * n) * u * [0.75, 1][k]; c.beginPath(); c.arc(px, py, r, a + len * (1 - k) / 2, a + len * (2 - k) / 2); c.stroke(); }
        dot(c, px + Math.cos(a) * r, py + Math.sin(a) * r, (0.7 + 1.1 * n) * u, WHITE, al);
      }
      glow(c, px, py, (26 + 5 * Math.sin(t * 0.9)) * u, "244,237,221", 0.9); dot(c, px, py, 2.5 * u, WHITE, 1);
      var sh = (t / 9) % 1; if (sh < 0.13) { var q = sh / 0.13, s0 = noise(Math.floor(t / 9)) * 0.4, x0 = W * (0.05 + s0) + q * W * 0.3, y0 = H * 0.08 + q * H * 0.2, tr = c.createLinearGradient(x0, y0, x0 - 80 * u, y0 - 32 * u); tr.addColorStop(0, "rgba(255,255,255," + Math.sin(q * Math.PI) + ")"); tr.addColorStop(1, "rgba(255,255,255,0)"); c.strokeStyle = tr; c.lineWidth = 2 * u; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 - 80 * u, y0 - 32 * u); c.stroke(); }
      function ridge(base, amp, seed, col, step) { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (x = 0; x <= W + step; x += step) { var v = x / W * 6 + seed; c.lineTo(x, H * base - H * amp * (0.5 * Math.abs(Math.sin(v * 0.9)) + 0.32 * Math.abs(Math.sin(v * 2.1 + 1)) + 0.18 * Math.abs(Math.sin(v * 5.3)))); } c.lineTo(W, H); c.fill(); }
      ridge(0.85, 0.26, 1.2, "#6c5239", 7); c.fillStyle = "rgba(240,175,125,.15)"; c.fillRect(0, H * 0.72, W, H * 0.13); ridge(0.89, 0.2, 4.1, "#45392e", 6);
      for (i = 0; i < 5; i++) { c.fillStyle = "rgba(234,230,221,.085)"; c.beginPath(); c.ellipse(((noise(i) + t * 0.004 * (1 + i * 0.3)) % 1.3 - 0.15) * W, H * (0.77 + 0.022 * i), W * 0.24, 7 * u, 0, 0, TAU); c.fill(); }
      // Hill with the dome
      var ox = W * 0.27, oy = H * 0.7; c.fillStyle = "#261e17"; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H * 0.86); c.quadraticCurveTo(W * 0.12, H * 0.73, ox - 52 * u, oy + 1 * u); c.lineTo(ox + 60 * u, oy + 1 * u); c.quadraticCurveTo(W * 0.52, H * 0.78, W * 0.7, H * 0.87); c.lineTo(W, H * 0.9); c.lineTo(W, H); c.fill();
      var R = 37 * u, dy = oy - 28 * u, aim = Math.atan2(py - dy, px - ox); glow(c, ox + 10 * u, dy - 12 * u, 95 * u, "255,170,90", 0.42);
      c.save(); c.globalCompositeOperation = MIX; [[7, 0.1], [3.2, 0.2], [1, 0.6]].forEach(function (b) { var l = c.createLinearGradient(ox, dy, px, py); l.addColorStop(0, "rgba(255,205,120," + b[1] * (0.85 + 0.15 * Math.sin(t * 1.4)) + ")"); l.addColorStop(1, "rgba(255,225,170," + b[1] * 0.25 + ")"); c.strokeStyle = l; c.lineWidth = b[0] * u; c.beginPath(); c.moveTo(ox + Math.cos(aim) * R * 0.6, dy + Math.sin(aim) * R * 0.6); c.lineTo(px, py); c.stroke(); }); c.restore();
      var wall = c.createLinearGradient(ox - R, 0, ox + R, 0); wall.addColorStop(0, "#b7a695"); wall.addColorStop(0.45, "#f2f0ec"); wall.addColorStop(1, "#7b6854"); c.fillStyle = wall; c.fillRect(ox - R * 0.98, dy, R * 1.96, 30 * u); c.fillStyle = "#624e3b"; c.fillRect(ox - R * 1.06, dy - 2 * u, R * 2.12, 5 * u);
      var dm = c.createRadialGradient(ox - R * 0.35, dy - R * 0.6, R * 0.1, ox, dy, R * 1.1); dm.addColorStop(0, "#fff"); dm.addColorStop(0.55, "#dcd8cf"); dm.addColorStop(1, "#877460"); c.fillStyle = dm; c.beginPath(); c.arc(ox, dy, R, Math.PI, TAU); c.fill();
      c.save(); c.beginPath(); c.arc(ox, dy, R * 1.01, Math.PI, TAU); c.clip(); c.fillStyle = "#ff9d4d"; c.beginPath(); c.moveTo(ox, dy + 4 * u); c.arc(ox, dy, R * 1.05, aim - 0.2, aim + 0.2); c.closePath(); c.fill(); c.strokeStyle = "rgba(74,64,56,.35)"; c.lineWidth = 1 * u; for (k = 1; k < 5; k++) { c.beginPath(); c.ellipse(ox, dy, R * k / 5, R, 0, Math.PI, TAU); c.stroke(); } c.restore();
      c.save(); c.translate(ox, dy - 2 * u); c.rotate(aim); c.fillStyle = "#383029"; c.fillRect(R * 0.25, -4.5 * u, R * 0.98, 9 * u); c.fillStyle = "#ffcf7a"; c.fillRect(R * 1.17, -5.5 * u, 4 * u, 11 * u); c.restore();
      c.fillStyle = "#ffd98a"; c.fillRect(ox - 5 * u, dy + 11 * u, 10 * u, 19 * u); [-24, 18].forEach(function (q) { c.fillRect(ox + q * u, dy + 11 * u, 7 * u, 8 * u); });
      // Someone looking up
      var hx = W * 0.475, hy = H * 0.775; c.fillStyle = "#120e0b"; c.beginPath(); c.arc(hx, hy - 17 * u, 3 * u, 0, TAU); c.fill(); rounded(c, hx - 3 * u, hy - 14 * u, 6 * u, 15 * u, 2.4 * u); c.fill(); c.strokeStyle = "#120e0b"; c.lineWidth = 1.6 * u; c.beginPath(); c.moveTo(hx + 10 * u, hy + 3 * u); c.lineTo(hx + 13 * u, hy - 9 * u); c.lineTo(hx + 17 * u, hy + 3 * u); c.stroke(); c.lineWidth = 3.4 * u; c.beginPath(); c.moveTo(hx + 7 * u, hy - 6 * u); c.lineTo(hx + 21 * u, hy - 18 * u); c.stroke();
      for (i = 0; i < 46; i++) { var fx = noise(i + 12) * W, edge = Math.abs(fx / W - 0.5) * 2, fh = (16 + 40 * noise(i + 70)) * (0.35 + 0.85 * edge) * u, fy = H * (1.03 - 0.02 * noise(i)), sw = Math.sin(t * 0.6 + i) * 0.7 * u; c.fillStyle = i % 2 ? "#110d0a" : "#18130e"; for (k = 0; k < 4; k++) { var yy = fy - fh * k * 0.24, ww = fh * (0.27 - k * 0.055); c.beginPath(); c.moveTo(fx - ww, yy); c.lineTo(fx + sw * k * 0.4, yy - fh * 0.42); c.lineTo(fx + ww, yy); c.fill(); } }
    };
  }

  // ---------- Questions page background ----------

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
  // "How we work": three objects drawn with light from the upper left
  function brass(c, x, y, r) {
    var g = c.createConicGradient ? c.createConicGradient(-0.9, x, y) : c.createLinearGradient(x - r, y - r, x + r, y + r);
    [[0, "#8a5a1c"], [0.1, "#f6dc9a"], [0.2, "#c08a34"], [0.34, "#7a4d16"], [0.47, "#d9a94f"], [0.58, "#fff0c4"], [0.68, "#c28c38"], [0.84, "#6f4512"], [1, "#8a5a1c"]].forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g;
  }
  function shade(c, blur, dy, a) { c.shadowColor = "rgba(" + (day ? "96,62,16," : "0,0,0,") + a + ")"; c.shadowBlur = blur; c.shadowOffsetY = dy; }
  function noShade(c) { c.shadowColor = "transparent"; c.shadowBlur = c.shadowOffsetY = 0; }
  // Honest: the needle swings, then settles on true north
  function compass() {
    return function (c, W, H, t) {
      var u = H / 220, x = W / 2, y = H * 0.54, R = 88 * u, i, a, d = Math.min(window.devicePixelRatio || 1, 2);
      glow(c, x, y, R * 1.9, GOLD, 0.28);
      // Ring at the top, then the case
      c.lineWidth = 6 * u; c.strokeStyle = brass(c, x, y - R - 9 * u, 14 * u); c.beginPath(); c.arc(x, y - R - 7 * u, 11 * u, 0, TAU); c.stroke();
      shade(c, 26 * u * d, 12 * u * d, day ? 0.34 : 0.6); c.fillStyle = brass(c, x, y, R); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill(); noShade(c);
      c.strokeStyle = "rgba(255,246,214,.7)"; c.lineWidth = 1 * u; c.beginPath(); c.arc(x, y, R - 1 * u, Math.PI * 0.95, Math.PI * 1.75); c.stroke();
      c.fillStyle = "#3c2508"; c.beginPath(); c.arc(x, y, R * 0.885, 0, TAU); c.fill();
      c.save(); c.beginPath(); c.arc(x, y, R * 0.865, 0, TAU); c.clip();
      var f = c.createRadialGradient(x - R * 0.3, y - R * 0.35, R * 0.1, x, y, R * 0.9);
      if (day) { f.addColorStop(0, "#fffdf5"); f.addColorStop(0.7, "#f8edd2"); f.addColorStop(1, "#dcc394"); } else { f.addColorStop(0, "#1f5a4b"); f.addColorStop(0.65, "#103a32"); f.addColorStop(1, "#071d19"); }
      c.fillStyle = f; c.fillRect(x - R, y - R, R * 2, R * 2);
      var ink = day ? "96,62,18" : "244,214,146";
      for (i = 0; i < 72; i++) { a = i / 72 * TAU; var big = i % 18 === 0 ? 0 : i % 6 === 0 ? 0.085 : 0.045; if (!big) continue; c.strokeStyle = "rgba(" + ink + "," + (i % 6 ? 0.5 : 0.9) + ")"; c.lineWidth = (i % 6 ? 0.8 : 1.5) * u; c.beginPath(); c.moveTo(x + Math.cos(a) * R * 0.82, y + Math.sin(a) * R * 0.82); c.lineTo(x + Math.cos(a) * R * (0.82 - big), y + Math.sin(a) * R * (0.82 - big)); c.stroke(); }
      c.strokeStyle = "rgba(" + ink + ",.35)"; c.lineWidth = 0.8 * u; [0.56, 0.3].forEach(function (k) { c.beginPath(); c.arc(x, y, R * k, 0, TAU); c.stroke(); });
      // Eight-pointed rose, each point half in light and half in shade
      for (i = 0; i < 8; i++) { var ord = [1, 3, 5, 7, 0, 2, 4, 6][i], main = ord % 2 === 0, L = R * (main ? 0.55 : 0.38), w = R * (main ? 0.105 : 0.08); a = ord * TAU / 8;
        [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a + s * TAU / 8) * w * 1.4, y + Math.sin(a + s * TAU / 8) * w * 1.4); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.closePath(); c.fillStyle = s < 0 ? (day ? "#c99a4a" : "#e2b866") : (day ? "#7d5118" : "#8a6226"); if (!main) c.fillStyle = s < 0 ? (day ? "#8fc3a8" : "#5fae8e") : (day ? "#3c8465" : "#2a6f59"); c.fill(); }); }
      c.fillStyle = "rgb(" + ink + ")"; c.font = "600 " + 17 * u + "px Newsreader,Georgia,serif"; c.textAlign = "center"; c.textBaseline = "middle";
      [["N", 0, -1], ["E", 1, 0], ["S", 0, 1], ["W", -1, 0]].forEach(function (l) { c.fillText(l[0], x + l[1] * R * 0.715, y + l[2] * R * 0.715 + 1 * u); });
      // Needle
      var q = t % 13, n = 0.62 * Math.exp(-q / 2.6) * Math.cos(q * 2.3) + 0.012 * Math.sin(t * 1.7), N = R * 0.64, b = R * 0.075;
      [1, 0].forEach(function (sh) {
        c.save(); c.translate(x + sh * 3 * u, y + sh * 5 * u); c.rotate(n); if (sh) c.globalAlpha = day ? 0.22 : 0.4;
        [[-1, "#f0644a", "#a82c1c"], [1, day ? "#ffffff" : "#fdf6e3", day ? "#b9ab90" : "#b7a888"]].forEach(function (p) { [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(0, p[0] * N); c.lineTo(s * b, 0); c.lineTo(0, 0); c.closePath(); c.fillStyle = sh ? "#120a02" : s < 0 ? p[1] : p[2]; c.fill(); }); });
        c.restore();
      });
      c.fillStyle = brass(c, x, y, 7 * u); c.beginPath(); c.arc(x, y, 7 * u, 0, TAU); c.fill(); c.fillStyle = "#4a2c08"; c.beginPath(); c.arc(x, y, 2.2 * u, 0, TAU); c.fill();
      // Glass
      var gl = c.createLinearGradient(x - R * 0.7, y - R * 0.8, x + R * 0.1, y + R * 0.1); gl.addColorStop(0, "rgba(255,255,255," + (day ? 0.3 : 0.24) + ")"); gl.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gl; c.beginPath(); c.arc(x, y, R * 0.84, Math.PI * 0.86, Math.PI * 1.7); c.quadraticCurveTo(x - R * 0.05, y - R * 0.3, x + Math.cos(Math.PI * 0.86) * R * 0.84, y + Math.sin(Math.PI * 0.86) * R * 0.84); c.fill();
      c.restore();
    };
  }
  // Built on your record: transcript, results and papers lie under the finished profile
  function layers() {
    return function (c, W, H, t) {
      var u = H / 220, x0 = W / 2, gap = (25 + 4.5 * Math.sin(t * 0.7)) * u, w = 96 * u, h = 122 * u, base = H * 0.59, k, i, d = Math.min(window.devicePixelRatio || 1, 2); glow(c, x0, H * 0.55, 130 * u, MINT, 0.3);
      function at(px, py, z) { return [x0 + (px - py) * 0.866, base + (px + py) * 0.5 - z]; }
      function quad(a, b, e, f, col) { c.beginPath(); [a, b, e, f].forEach(function (p) { c.lineTo(p[0], p[1]); }); c.closePath(); c.fillStyle = col; c.fill(); }
      var side = [["#0f5f49", "#0a4636"], ["#c9ac74", "#a98a52"], ["#cdbf9f", "#ab9b78"], ["#e0d3b4", "#bfae88"]], top = [["#23936f", "#14684f"], ["#f6e3b8", "#e6c98c"], ["#f6efdf", "#e3d6b9"], ["#fffdf6", "#f3e8d0"]], th = 5 * u;
      var corners = [[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h / 2]];
      for (k = 0; k < 4; k++) {
        var z = (k - 1) * gap, A = at(-w / 2, -h / 2, z), B = at(w / 2, -h / 2, z), C = at(w / 2, h / 2, z), D = at(-w / 2, h / 2, z), drop = function (p) { return [p[0], p[1] + th]; };
        shade(c, (k ? 14 : 26) * u * d, (k ? 9 : 16) * u * d, day ? 0.3 : 0.55); quad(drop(A), drop(B), drop(C), drop(D), side[k][1]); noShade(c);
        quad(D, C, drop(C), drop(D), side[k][0]); quad(C, B, drop(B), drop(C), side[k][1]);
        var g = c.createLinearGradient(A[0], A[1], C[0], C[1]); g.addColorStop(0, top[k][0]); g.addColorStop(1, top[k][1]); quad(A, B, C, D, g);
        // Draw flat on the sheet
        c.save(); var o = at(0, 0, z); c.transform(0.866, 0.5, -0.866, 0.5, o[0], o[1]); var L = -w / 2 + 9 * u, T = -h / 2 + 10 * u, ww = w - 18 * u;
        if (k === 1) { c.fillStyle = "rgba(122,84,24,.75)"; for (i = 0; i < 8; i++) { c.fillRect(L, T + i * 13 * u, ww * 0.6, 3 * u); c.fillRect(L + ww * 0.84, T + i * 13 * u, ww * 0.16, 3 * u); } }
        if (k === 2) { [0.35, 0.55, 0.45, 0.75, 0.95].forEach(function (v, n) { c.fillStyle = n === 4 ? "#d99a2b" : "#2f8f70"; c.fillRect(L + n * 16 * u, h / 2 - 12 * u - v * 74 * u, 10 * u, v * 74 * u); }); }
        if (k === 3) {
          c.fillStyle = "#1f7d5f"; c.beginPath(); c.arc(L + 12 * u, T + 12 * u, 12 * u, 0, TAU); c.fill(); c.fillStyle = "#fffdf6"; c.beginPath(); c.arc(L + 12 * u, T + 9 * u, 4.4 * u, 0, TAU); c.fill(); c.beginPath(); c.arc(L + 12 * u, T + 20.5 * u, 7.4 * u, Math.PI, TAU); c.fill();
          c.fillStyle = "#33291b"; c.fillRect(L + 31 * u, T + 4 * u, 42 * u, 5 * u); c.fillStyle = "rgba(90,70,38,.55)"; c.fillRect(L + 31 * u, T + 14 * u, 30 * u, 3 * u);
          for (i = 0; i < 7; i++) { c.fillStyle = i % 4 === 0 ? "#c98a1e" : "rgba(90,70,38,.42)"; c.fillRect(L, T + (36 + i * 8.6) * u, ww * [0.38, 1, 0.92, 0.7, 0.32, 1, 0.8][i], 3 * u); }
          var sx = w / 2 - 17 * u, sy = h / 2 - 17 * u; c.fillStyle = "#b8791b"; c.beginPath(); for (i = 0; i <= 32; i++) { var r = (i % 2 ? 9.2 : 11) * u, a = i / 32 * TAU; c.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } c.fill(); c.fillStyle = "#f4cf7a"; c.beginPath(); c.arc(sx, sy, 7 * u, 0, TAU); c.fill(); c.strokeStyle = "#8a5510"; c.lineWidth = 1.8 * u; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(sx - 3.2 * u, sy); c.lineTo(sx - 0.8 * u, sy + 2.6 * u); c.lineTo(sx + 3.6 * u, sy - 2.8 * u); c.stroke();
        }
        c.restore();
        // Dotted guides up to the next sheet
        if (k < 3) { c.strokeStyle = "rgba(" + GOLD + ",.6)"; c.lineWidth = 1 * u; c.setLineDash([2.5 * u, 3 * u]); corners.forEach(function (p) { var m = at(p[0], p[1], z), n = at(p[0], p[1], z + gap); c.beginPath(); c.moveTo(m[0], m[1]); c.lineTo(n[0], n[1]); c.stroke(); }); c.setLineDash([]); }
      }
    };
  }
  // Clear scope: a fountain pen signs a page whose points are already ticked
  function signing() {
    var S = [[0, 0], [8, -26, 20, -34, 20, -16], [20, 4, 2, 12, 6, 0], [10, -12, 26, -16, 30, -8], [32, 2, 38, 4, 42, -8], [46, -16, 50, -2, 54, 0], [60, 2, 62, -32, 70, -34], [76, -34, 66, 0, 72, 2], [80, 4, 84, -12, 92, -12], [98, -12, 92, 4, 100, 2], [112, -2, 122, -10, 138, -6]], P = [];
    for (var i = 1; i < S.length; i++) for (var j = 0; j < 16; j++) { var p = S[i - 1].slice(-2), s = S[i], v = j / 16, m = 1 - v; P.push([m * m * m * p[0] + 3 * m * m * v * s[0] + 3 * m * v * v * s[2] + v * v * v * s[4], m * m * m * p[1] + 3 * m * m * v * s[1] + 3 * m * v * v * s[3] + v * v * v * s[5]]); }
    return function (c, W, H, t) {
      var u = H / 220, d = Math.min(window.devicePixelRatio || 1, 2), f = (t % 11) / 11, k, i, n = Math.floor(P.length * smooth(f / 0.42)), fade = f > 0.94 ? (1 - f) / 0.06 : 1; glow(c, W * 0.42, H * 0.4, 150 * u, GOLD, 0.24);
      c.save(); c.translate(W / 2 - 18 * u, H * 0.56); c.rotate(-0.07); var w = 236 * u, h = 230 * u, L = -w / 2 + 24 * u;
      // A second sheet beneath, then the page
      c.save(); c.rotate(0.055); shade(c, 22 * u * d, 10 * u * d, day ? 0.24 : 0.5); c.fillStyle = "#dccba4"; c.fillRect(-w / 2, -h * 0.4, w, h); c.restore();
      shade(c, 24 * u * d, 12 * u * d, day ? 0.26 : 0.55); var g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, "#fffdf6"); g.addColorStop(1, "#f1e5c9"); c.fillStyle = g; c.fillRect(-w / 2, -h * 0.4, w, h); noShade(c);
      c.fillStyle = "#1f7d5f"; c.fillRect(-w / 2, -h * 0.4, w, 5 * u); c.fillStyle = "#33291b"; c.fillRect(L, -70 * u, 84 * u, 6 * u);
      for (i = 0; i < 3; i++) { var y = (-50 + i * 20) * u; c.fillStyle = "#1f8a68"; rounded(c, L, y, 12 * u, 12 * u, 3 * u); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 2 * u; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(L + 3 * u, y + 6.2 * u); c.lineTo(L + 5.3 * u, y + 8.6 * u); c.lineTo(L + 9.4 * u, y + 3.6 * u); c.stroke(); c.fillStyle = "rgba(90,70,38,.45)"; c.fillRect(L + 20 * u, y + 2 * u, [150, 128, 142][i] * u, 3 * u); c.fillRect(L + 20 * u, y + 8 * u, [96, 110, 70][i] * u, 2.4 * u); }
      var bx = L + 6 * u, by = 54 * u; c.strokeStyle = "rgba(120,86,30,.7)"; c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(L, by + 9 * u); c.lineTo(L + 158 * u, by + 9 * u); c.stroke();
      c.globalAlpha = Math.max(0, fade); c.strokeStyle = "#1d3b33"; c.lineCap = "round"; for (i = 1; i < n; i++) { c.lineWidth = (1.5 + 1.2 * Math.max(0, (P[i][1] - P[i - 1][1]) / 2.4)) * u; c.beginPath(); c.moveTo(bx + P[i - 1][0] * u, by + P[i - 1][1] * u); c.lineTo(bx + P[i][0] * u, by + P[i][1] * u); c.stroke(); } c.globalAlpha = 1;
      // The pen: its nib rests at the end of the line, lifts a little when done and returns
      var e = P[Math.max(0, Math.min(P.length - 1, n - 1))], lift = smooth((f - 0.52) / 0.12) * (1 - smooth((f - 0.92) / 0.08)), back = smooth((f - 0.9) / 0.1), nx = bx + (e[0] * (1 - back) + lift * 9) * u, ny = by + (e[1] * (1 - back) - lift * 13) * u;
      [1, 0].forEach(function (sh) {
        c.save(); c.translate(nx + sh * (5 + lift * 9) * u, ny + sh * (3 + lift * 12) * u); c.rotate(sh ? 0.98 : 0.86); c.globalAlpha = sh ? (day ? 0.16 : 0.24) : 1; var D = "#1a1005";
        function bar(y0, y1, r0, r1, a, b, e2) { var q = c.createLinearGradient(-r1, 0, r1, 0); q.addColorStop(0, a); q.addColorStop(0.32, b); q.addColorStop(0.5, a); q.addColorStop(1, e2); c.fillStyle = sh ? D : q; c.beginPath(); c.moveTo(-r0, y0); c.lineTo(r0, y0); c.lineTo(r1, y1); c.lineTo(-r1, y1); c.closePath(); c.fill(); }
        c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(3 * u, -9 * u, 8.5 * u, -15 * u, 6.6 * u, -29 * u); c.lineTo(-6.6 * u, -29 * u); c.bezierCurveTo(-8.5 * u, -15 * u, -3 * u, -9 * u, 0, 0); var q = c.createLinearGradient(-8 * u, 0, 8 * u, 0); q.addColorStop(0, "#a06a18"); q.addColorStop(0.35, "#fff0bd"); q.addColorStop(0.6, "#e0a93f"); q.addColorStop(1, "#7d4e0e"); c.fillStyle = sh ? D : q; c.fill();
        if (!sh) { c.strokeStyle = "#4a2c06"; c.lineWidth = 0.9 * u; c.beginPath(); c.moveTo(0, -1 * u); c.lineTo(0, -17 * u); c.stroke(); c.fillStyle = "#4a2c06"; c.beginPath(); c.arc(0, -18.5 * u, 1.9 * u, 0, TAU); c.fill(); }
        bar(-28 * u, -50 * u, 6.8 * u, 8.6 * u, "#15110c", "#6b6252", "#060403"); bar(-50 * u, -55 * u, 9.4 * u, 9.4 * u, "#a06a18", "#fff0bd", "#7d4e0e"); bar(-55 * u, -150 * u, 9.2 * u, 10.4 * u, "#0d5a45", "#4fc29c", "#06362a"); bar(-150 * u, -155 * u, 10.8 * u, 10.8 * u, "#a06a18", "#fff0bd", "#7d4e0e"); bar(-155 * u, -230 * u, 10.6 * u, 9 * u, "#0d5a45", "#4fc29c", "#06362a");
        c.restore();
      });
      c.restore();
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
      c.beginPath(); c.arc(p[0], p[1], R, 0, TAU); c.fillStyle = day ? "rgba(255,252,243,.96)" : "rgba(37,28,21,.72)"; c.fill(); c.strokeStyle = "rgba(" + INK + ",.85)"; c.lineWidth = R * 0.04; c.stroke();
      c.globalAlpha = fade; c.beginPath(); c.moveTo(p[0], p[1]); c.arc(p[0], p[1], R * 0.84, A, A + m * TAU / 4); c.closePath(); c.fillStyle = "rgba(" + GOLD + ",.88)"; c.fill(); c.globalAlpha = 1;
      for (i = 0; i < 60; i++) { var a = A + i / 60 * TAU, big = i % 5 === 0, on = i <= m * 15; c.strokeStyle = on ? "rgb(" + GOLD + ")" : "rgba(" + INK + "," + (big ? 0.85 : 0.35) + ")"; c.lineWidth = R * (big ? 0.032 : 0.015); c.beginPath(); c.moveTo(p[0] + Math.cos(a) * R * 0.92, p[1] + Math.sin(a) * R * 0.92); c.lineTo(p[0] + Math.cos(a) * R * (big ? 0.8 : 0.86), p[1] + Math.sin(a) * R * (big ? 0.8 : 0.86)); c.stroke(); }
      function hand(a, l, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l); c.stroke(); }
      hand(A + 0.62 * TAU, R * 0.45, R * 0.06, "rgb(" + INK + ")"); hand(A + m * TAU / 4, R * 0.74, R * 0.045, "rgb(" + INK + ")"); hand(A + t * TAU / 20, R * 0.8, R * 0.014, "rgb(" + MINT + ")"); dot(c, p[0], p[1], R * 0.065, GOLD, 1);
      c.fillStyle = "rgb(" + INK + ")"; c.font = "800 " + R * 0.3 + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(1) + digit(5), p[0], p[1] + R * 0.42);
    };
  }
  // Thesis: seven pendulums, one for each stage, drift in and out of step
  function pendulums() {
    var col = ["#f3d58c", "#f0c26a", "#eaa95a", "#e2905a", "#d97a60", "#c9a27c", "#a9c79a"];
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2], y = p[1] - R * 1.02, i, k; glow(c, p[0], p[1], R * 1.5, VIOLET, 0.22); c.strokeStyle = "rgba(" + INK + ",.7)"; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.moveTo(p[0] - R * 0.35, y); c.lineTo(p[0] + R * 0.35, y); c.stroke();
      for (i = 6; i >= 0; i--) {
        var L = R * (0.62 + i * 0.205), w = TAU * (15 - i) / 84, a = 0.72 * Math.cos(w * t), x0 = p[0], r = R * 0.088;
        for (k = 1; k < 9; k++) { var b = 0.72 * Math.cos(w * (t - k * 0.09)); dot(c, x0 + Math.sin(b) * L, y + Math.cos(b) * L, r * (1 - k * 0.07), i % 2 ? SKY : GOLD, 0.13 * (1 - k / 9)); }
        var X = x0 + Math.sin(a) * L, Y = y + Math.cos(a) * L; c.strokeStyle = "rgba(" + INK + ",.35)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0, y); c.lineTo(X, Y); c.stroke();
        c.fillStyle = col[i]; c.beginPath(); c.arc(X, Y, r, 0, TAU); c.fill(); c.fillStyle = "#3b2f25"; c.font = "800 " + r * 1.1 + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(i + 1), X, Y + 0.5);
      }
    };
  }
  // International thesis: a ball climbs a staircase of seven steps that never ends
  function stairs() {
    return function (c, W, H, t) {
      var p = spot(W, H), R = p[2], q = t / 1.9, n = Math.floor(q), f = q - n, e = f * f * (3 - 2 * f), s = R * 0.42, h = R * 0.24, d = R * 0.15, k; glow(c, p[0], p[1], R * 1.5, ROSE, 0.26);
      for (k = 7; k >= -1; k--) {
        var o = k - 3 - e, x = p[0] + o * s - s / 2, y = p[1] + R * 0.34 - o * h, al = Math.max(0, Math.min(1, 3.7 - Math.abs(o) * 1.12)); if (!al) continue; c.globalAlpha = al; var hue = ((n + k) % 7 + 7) % 7;
        c.fillStyle = "hsl(" + (8 + hue * 6) + ",46%," + (day ? 46 : 32) + "%)"; c.fillRect(x, y, s, R * 0.62); c.fillStyle = "hsl(" + (8 + hue * 6) + ",70%," + (day ? 76 : 70) + "%)"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + d, y - d * 0.7); c.lineTo(x + s + d, y - d * 0.7); c.lineTo(x + s, y); c.closePath(); c.fill();
        c.fillStyle = "rgba(255,255,255,.92)"; c.font = "800 " + R * 0.19 + "px Inter,'Noto Sans Bengali',sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(digit(hue + 1), x + s / 2, y + R * 0.2);
      }
      c.globalAlpha = 1; var by = p[1] + R * 0.34 - R * 0.17 - Math.sin(f * Math.PI) * R * 0.44; glow(c, p[0] + d / 2, by, R * 0.42, GOLD, 0.65); dot(c, p[0] + d / 2, by, R * 0.115, GOLD, 1); dot(c, p[0] + d / 2 - R * 0.035, by - R * 0.04, R * 0.03, "255,251,236", 0.9);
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
      var ext = wide ? W * 0.4 : W, gr = c.createLinearGradient(vx - ext, 0, vx + ext * 0.6, 0); gr.addColorStop(0, day ? "rgba(196,210,160,0)" : "rgba(47,36,27,0)"); gr.addColorStop(0.72, day ? "rgba(196,210,160,.95)" : "rgba(40,48,32,.95)"); gr.addColorStop(1, day ? "rgba(196,210,160,.95)" : "rgba(40,48,32,.95)"); c.fillStyle = gr; c.fillRect(vx - ext, vy, ext * 2, bottom - vy);
      function X(q, z) { return vx + q * (8 + z * R * 1.05); } var D = bottom - vy;
      c.fillStyle = day ? "#6b5842" : "#2f261e"; c.beginPath(); c.moveTo(X(-1, 0), vy); c.lineTo(X(1, 0), vy); c.lineTo(X(1, 1), bottom); c.lineTo(X(-1, 1), bottom); c.fill();
      for (i = 0; i < 9; i++) { k = (i / 9 + t / 16) % 1; var z = k * k, z2 = Math.pow(k + 0.045, 2); c.fillStyle = "rgba(" + (day ? "255,236,190" : GOLD) + "," + Math.min(1, k * 4) + ")"; c.beginPath(); c.moveTo(X(-0.045, z), vy + z * D); c.lineTo(X(0.045, z), vy + z * D); c.lineTo(X(0.045, z2), vy + z2 * D); c.lineTo(X(-0.045, z2), vy + z2 * D); c.fill();
        [-1.22, 1.22].forEach(function (q) { var x = X(q, z), y = vy + z * D, s = 3 + z * R * 0.4; c.strokeStyle = "rgba(" + INK + "," + Math.min(0.85, k * 3) + ")"; c.lineWidth = 0.8 + z * 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s); c.stroke(); dot(c, x, y - s, 1 + z * 6, MINT, Math.min(1, k * 3)); }); }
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

  var KIND = { vortex: vortex, river: river, silkflags: silkflags, landscape: landscape, drift: drift, thesis: thesis, research: research, aurora: aurora, silk: silk, gem: gem, moons: moons, lanterns: lanterns, ask: ask, talk: talk, rivers: rivers, balloons: balloons, lighthouse: lighthouse, observatory: observatory, sunflower: sunflower, compass: compass, layers: layers, signing: signing, voice: voice, clock15: clock15, pendulums: pendulums, stairs: stairs, rosette: rosette, tunnel: tunnel, road: road, fork: fork };
  [].forEach.call(document.querySelectorAll("canvas[data-scene]"), function (cv, n) {
    var c = cv.getContext && cv.getContext("2d"); if (!c) return;
    var W = 0, H = 0, clock = 6 + n * 3, last = 0, speed = 1, target = 1, seen = true, raf = 0, left = 12, paint;
    var name = cv.getAttribute("data-scene");
    function render() { pal(dayNow(name)); c.clearRect(0, 0, W, H); if (W && H) paint(c, W, H, clock); }
    function size() {
      var d = Math.min(window.devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); render();
    }
    function tick(now) {
      raf = 0; var dt = Math.min((now - last) / 1000, 0.05); last = now;
      speed += (target - speed) * Math.min(1, dt * 3); clock += dt * speed; if (area) { left -= dt; if (left <= 0) target = 0; } render(); if (target || speed > 0.02) run();
    }
    function run() { if (!raf && seen && !still.matches && !calm && !document.hidden) raf = requestAnimationFrame(tick); }
    function make() { pal(dayNow(name)); paint = KIND[name](function () { if (paint) render(); }); }
    make();
    document.addEventListener("rp-theme", function () { if (name === "aurora") make(); render(); });
    var area = cv.closest(".package-card, .guide, .faq-help, .value-card, .audience");
    // Pictures inside cards play for 12 seconds, then come to rest beside the text. Pointing at or opening the card plays them again.
    if (area) {
      var again = function () { target = 1; left = 12; run(); };
      area.addEventListener("mouseenter", again); area.addEventListener("focusin", again); area.addEventListener("touchstart", again, { passive: true });
    }
    document.addEventListener("rp-calm", run);
    document.addEventListener("visibilitychange", run); window.addEventListener("resize", size);
    if (still.addEventListener) still.addEventListener("change", run);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(cv);
    size(); run();
  });
})();
