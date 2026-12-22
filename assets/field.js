// The living background: contour lines of a slowly shifting landscape.
// - The lines have mid-range natural complexity (fractal dimension about 1.4, like coastlines and clouds).
// - The light swells and fades once every 10 seconds, the pace of calm breathing. Nothing flashes.
// - The lines move only while the page title is on screen. Below that they rest, so nothing moves behind text, prices or forms.
// It stops for "Pause animations", reduced-motion settings and hidden tabs, and steps down on slow devices.
(function () {
  var cv = document.createElement("canvas"); cv.className = "contours"; cv.setAttribute("aria-hidden", "true");
  var gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  // Devices without WebGL get a drawn version of the same lines, which drifts as the page scrolls
  function plain() {
    var d = document.createElement("div"); d.className = "contours contours-plain"; d.setAttribute("aria-hidden", "true"); document.body.insertBefore(d, document.body.firstChild);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function move() { var y = "0 " + -Math.round(window.pageYOffset * 0.35) + "px"; d.style.webkitMaskPosition = y; d.style.maskPosition = y; }
    window.addEventListener("scroll", move, { passive: true }); move();
  }
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return plain();
  var vs = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var fs = "#extension GL_OES_standard_derivatives:enable\nprecision highp float;uniform vec2 r;uniform float t,s,b,m;uniform vec3 c;" +
    "float n1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}" +
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(n1(i),n1(i+vec2(1,0)),f.x),mix(n1(i+vec2(0,1)),n1(i+vec2(1,1)),f.x),f.y);}" +
    // Each octave is 0.66 as strong as the last (2^-0.6), which gives contour lines a dimension near 1.4
    "float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.66;}return v*.74;}" +
    "void main(){vec2 p=(gl_FragCoord.xy-.5*r)/min(max(r.x,r.y),1500.)*2.3;p.y-=s*.55;float k=t*.022;" +
    "vec2 q=vec2(fb(p+k),fb(p+vec2(5.2,1.3)-k));float h=fb(p*.8+1.7*q+vec2(k*.6,-k*.4));" +
    "float z=h*17.-t*.05-s*.9,w=max(fwidth(z),.0001),l=1.-smoothstep(0.,1.25,abs(fract(z-.5)-.5)/w);l*=1.-smoothstep(.35,.9,w);" +
    "float five=step(.8,fract(floor(z+.001)/5.+.01));float sh=smoothstep(.25,.75,h);" +
    "vec3 base=mix(vec3(.066,.063,.058),vec3(.098,.093,.084),sh)+c*.05*sh*sh*(.6+.6*b);" +
    "vec3 day=mix(vec3(.957,.933,.886),vec3(.976,.957,.918),sh);" +
    "float k2=l*(.075+.075*five+.06*sh)*(.65+.5*b);gl_FragColor=vec4(mix(base+c*k2,mix(day,c,k2*1.5),m),1.);}";
  function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; }
  var pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return plain();
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "a"); var al = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
  var U = {}; "r t s b c m".split(" ").forEach(function (k) { U[k] = gl.getUniformLocation(pr, k); });
  document.body.insertBefore(cv, document.body.firstChild);
  function colours() {
    var hex = (getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#e2b866").slice(1);
    gl.uniform3f(U.c, parseInt(hex.slice(0, 2), 16) / 255, parseInt(hex.slice(2, 4), 16) / 255, parseInt(hex.slice(4, 6), 16) / 255);
    gl.uniform1f(U.m, document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0);
  }
  colours(); document.addEventListener("rp-theme", function () { colours(); paint(); });
  var still = window.matchMedia("(prefers-reduced-motion: reduce)"), root = document.documentElement;
  // The clock carries on from page to page, so the lines do not jump
  var t0 = 0; try { t0 = +sessionStorage.getItem("rp-t") || 0; } catch (e) {}
  var clock = t0 || 40, last = 0, sc = 0, budget = 1300000, slow = 0, frames = 0, raf = 0;
  function moving() { return window.pageYOffset < window.innerHeight * 0.55 && !still.matches && !root.classList.contains("calm") && !document.hidden; }
  function want() { return window.pageYOffset / 900; }
  function size() {
    var w = window.innerWidth, h = window.innerHeight, d = Math.min(window.devicePixelRatio || 1, 1.5); d = Math.min(d, Math.sqrt(budget / (w * h)));
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); gl.viewport(0, 0, cv.width, cv.height); }
    paint();
  }
  function paint() { gl.uniform2f(U.r, cv.width, cv.height); gl.uniform1f(U.t, clock); gl.uniform1f(U.s, sc); gl.uniform1f(U.b, 0.5 - 0.5 * Math.cos(clock * Math.PI / 5)); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function tick(now) {
    raf = 0; var dt = now - last;
    if (dt > 30) {
      if (dt < 3000 && ++frames > 10) { slow = slow * 0.9 + (dt > 55 ? 0.1 : 0); if (slow > 0.6 && budget > 200000) { budget /= 2; slow = 0; frames = 0; size(); } }
      last = now; dt = Math.min(dt, 60) / 1000; clock += dt; sc += (want() - sc) * Math.min(1, dt * 5); paint();
    }
    run();
  }
  function run() { if (!raf && moving()) raf = requestAnimationFrame(tick); }
  sc = want(); size(); run();
  window.addEventListener("resize", size); window.addEventListener("scroll", function () { if (!raf) last = performance.now(); run(); }, { passive: true }); document.addEventListener("rp-calm", run); document.addEventListener("visibilitychange", run);
  window.addEventListener("pagehide", function () { try { sessionStorage.setItem("rp-t", clock % 100000); } catch (e) {} });
})();
