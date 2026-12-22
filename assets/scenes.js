// Slow, looping scenes on the service pages.
// thesis: lines of text spiral up from an open book. research: ideas flow through a turning web into one paper.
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

  var KIND = { thesis: thesis, research: research, abroad: abroad, wave: wave };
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
    var area = cv.closest(".package-card, .page-hero");
    area.addEventListener("mouseenter", function () { target = 0; }); area.addEventListener("mouseleave", function () { target = 1; });
    area.addEventListener("focusin", function () { target = 0; }); area.addEventListener("focusout", function () { target = 1; });
    document.addEventListener("visibilitychange", run); window.addEventListener("resize", size);
    if (still.addEventListener) still.addEventListener("change", run);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(cv);
    size(); run();
  });
})();
