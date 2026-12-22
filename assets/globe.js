// Home page: slowly turning globe with country flags in orbit.
// The country name under the card lights up while its flag is in front.
(function () {
  var stage = document.querySelector(".orbit");
  if (!stage || !stage.querySelector) return;
  var canvas = stage.querySelector("canvas"), ctx = canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;
  var flags = [].slice.call(stage.querySelectorAll("img"));
  var names = [].slice.call(document.querySelectorAll(".orbit-names li"));
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var P = window.RP_LAND || [];
  var RAD = Math.PI / 180, TAU = Math.PI * 2, TILT = 16 * RAD, LEAN = -9 * RAD;
  var W = 0, H = 0, clock = 0, last = 0, speed = 1, target = 1, seen = true, raf = 0, active = -1;
  var DHAKA = [90.4, 23.8];

  function size() {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    W = stage.clientWidth; H = stage.clientHeight;
    canvas.width = W * d; canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  // Longitude/latitude to screen; z > 0 faces the viewer
  function project(lon, lat, spin) {
    var a = lon * RAD + spin, b = lat * RAD, c = Math.cos(b);
    var x = c * Math.sin(a), y = Math.sin(b), z = c * Math.cos(a);
    return [x, y * Math.cos(TILT) - z * Math.sin(TILT), y * Math.sin(TILT) + z * Math.cos(TILT)];
  }
  function orbit(a) {
    var x = Math.cos(a) * W * 0.405, y = Math.sin(a) * H * 0.2;
    return [W / 2 + x * Math.cos(LEAN) - y * Math.sin(LEAN), H / 2 + x * Math.sin(LEAN) + y * Math.cos(LEAN)];
  }
  function ring(from, to, alpha) {
    ctx.beginPath();
    for (var i = 0; i <= 60; i++) { var p = orbit(from + (to - from) * i / 60); ctx.lineTo(p[0], p[1]); }
    ctx.strokeStyle = (document.documentElement.getAttribute("data-theme") === "light" ? "rgba(176,120,16," : "rgba(240,180,41,") + alpha + ")"; ctx.lineWidth = 1.2; ctx.stroke();
  }
  function draw() {
    var day = document.documentElement.getAttribute("data-theme") === "light";
    var R = H * 0.36, cx = W / 2, cy = H / 2, spin = clock * TAU / 48 - 1.4, i, p, g;
    var breath = 0.5 + 0.5 * Math.sin(clock * TAU / 8);
    ctx.clearRect(0, 0, W, H);

    // Breathing halo
    g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * (1.5 + 0.18 * breath));
    g.addColorStop(0, "rgba(64,214,168," + (day ? 0.42 : 0.3 + 0.14 * breath) + ")"); g.addColorStop(1, "rgba(64,214,168,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    ring(Math.PI, TAU, 0.28);

    // Globe
    g = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.45, R * 0.1, cx, cy, R);
    g.addColorStop(0, day ? "#2f8f76" : "#33524a"); g.addColorStop(0.6, day ? "#1c6a58" : "#1c302b"); g.addColorStop(1, day ? "#0f4a3e" : "#0e1715");
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "rgba(120,235,200,0.5)"; ctx.lineWidth = 1; ctx.stroke();
    var dot = Math.max(0.8, R / 74);
    ctx.fillStyle = day ? "#c9f5e2" : "#7ff0c8";
    for (i = 0; i < P.length; i += 2) {
      p = project(P[i], P[i + 1], spin);
      if (p[2] < 0.04) continue;
      ctx.globalAlpha = 0.2 + 0.8 * p[2];
      ctx.beginPath(); ctx.arc(cx + p[0] * R, cy - p[1] * R, dot, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Dhaka, with a soft ripple
    p = project(DHAKA[0], DHAKA[1], spin);
    if (p[2] > 0.08) {
      var x = cx + p[0] * R, y = cy - p[1] * R, k = (clock % 4) / 4;
      ctx.beginPath(); ctx.arc(x, y, dot * (2 + 9 * k), 0, TAU);
      ctx.strokeStyle = "rgba(255,205,86," + (1 - k) * p[2] + ")"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y, dot * 2.1, 0, TAU); ctx.fillStyle = "#ffcd56"; ctx.fill();
    }
    ring(0, Math.PI, 0.75);

    // Flags: nearer means larger and brighter
    var best = 0, top = -2;
    flags.forEach(function (f, n) {
      var a = Math.PI / 2 + clock * TAU / 40 - n * TAU / flags.length, q = orbit(a), depth = Math.sin(a);
      var s = 0.78 + 0.27 * depth;
      f.style.transform = "translate(" + q[0].toFixed(2) + "px," + q[1].toFixed(2) + "px) translate(-50%,-50%) scale(" + s.toFixed(3) + ")";
      f.style.zIndex = depth > 0 ? 3 : 1;
      f.style.opacity = (0.8 + 0.2 * depth).toFixed(3);
      if (depth > top) { top = depth; best = n; }
    });
    if (best !== active) {
      active = best;
      names.forEach(function (li, n) { li.classList.toggle("on", n === best); });
      flags.forEach(function (f, n) { f.classList.toggle("on", n === best); });
    }
  }
  function tick(now) {
    raf = 0;
    var dt = Math.min((now - last) / 1000, 0.05); last = now;
    speed += (target - speed) * Math.min(1, dt * 3);
    clock += dt * speed;
    draw(); run();
  }
  function run() { if (!raf && seen && !still.matches && !document.documentElement.classList.contains("calm") && !document.hidden) raf = requestAnimationFrame(tick); }

  // Slows down while someone points at or tabs to the card
  var card = stage.closest("a");
  card.addEventListener("mouseenter", function () { target = 0.25; });
  card.addEventListener("mouseleave", function () { target = 1; });
  card.addEventListener("focus", function () { target = 0.25; });
  card.addEventListener("blur", function () { target = 1; });
  document.addEventListener("visibilitychange", run); document.addEventListener("rp-calm", run);
  if (still.addEventListener) still.addEventListener("change", run);
  window.addEventListener("resize", function () { size(); draw(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; run(); }).observe(stage);
  }
  stage.classList.add("live");
  size(); draw(); run();
  document.addEventListener("rp-theme", function () { draw(); });
})();
