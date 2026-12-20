"""Draws the site's illustrations (all original). Run: python3 tools/make_images.py
Needs matplotlib and numpy."""
import os, random
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(ROOT, "assets")
NAVY, NAVY2, GOLD = "#13244d", "#1f4580", "#f0b429"
cmap = LinearSegmentedColormap.from_list("rp", ["#0f1d3f", "#1f4580", "#3b78b8", "#7fb6c9", "#f0b429"])

# 1. Optimisation landscape (3D surface)
x = np.linspace(-2, 2, 160); y = np.linspace(-2, 2, 160)
X, Y = np.meshgrid(x, y)
Z = 0.5 * X**2 + 0.25 * Y**4 - 0.5 * Y**2
fig = plt.figure(figsize=(8, 6), dpi=150)
ax = fig.add_subplot(111, projection="3d")
ax.plot_surface(X, Y, Z, cmap=cmap, linewidth=0, antialiased=True, rstride=2, cstride=2, alpha=0.97)
ax.contour(X, Y, Z, 12, zdir="z", offset=-0.6, cmap=cmap, linewidths=1)
ax.set_zlim(-0.6, 3.2)
ax.view_init(elev=28, azim=-55)
ax.set_axis_off()
fig.patch.set_alpha(0)
plt.subplots_adjust(0, 0, 1, 1)
fig.savefig(os.path.join(A, "landscape.png"), transparent=True, bbox_inches="tight", pad_inches=0)
plt.close(fig)
from PIL import Image
_im = Image.open(os.path.join(A, "landscape.png")); _im = _im.crop(_im.getbbox()); _im.thumbnail((720, 720)); _im.convert("RGBA").quantize(colors=128, method=Image.Quantize.FASTOCTREE).save(os.path.join(A, "landscape.png"), optimize=True)

# 2. Equations banner (dark navy, faint maths and physics)
random.seed(7)
eqs = [r"$\oint_C \vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot d\vec S$",
       r"$\oiint_S \vec F\cdot d\vec S=\iiint_V(\nabla\cdot\vec F)\,dV$" if False else r"$\iint_S \vec F\cdot d\vec S=\iiint_V(\nabla\cdot\vec F)\,dV$",
       r"$\oint_C \vec E\cdot d\vec l=-\iint_S \frac{\partial \vec B}{\partial t}\cdot d\vec S$",
       r"$P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}$",
       r"$f(x)=\frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$",
       r"$\theta_{t+1}=\theta_t-\eta\,\nabla_\theta \mathcal{L}(\theta_t)$",
       r"$E[Y\mid do(X=x)]$",
       r"$\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA=\oint_C P\,dx+Q\,dy$",
       r"$\hat\beta=(X^\top X)^{-1}X^\top y$",
       r"$\mathrm{softmax}(z)_i=\frac{e^{z_i}}{\sum_j e^{z_j}}$"]
fig = plt.figure(figsize=(16, 5), dpi=100)
fig.patch.set_facecolor(NAVY)
ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor(NAVY); ax.set_xlim(0, 1); ax.set_ylim(0, 1); ax.axis("off")
pos = [(0.03, 0.82), (0.55, 0.86), (0.30, 0.62), (0.75, 0.62), (0.04, 0.40), (0.47, 0.40), (0.82, 0.30), (0.12, 0.13), (0.58, 0.12), (0.33, 0.85)]
for (px, py), e in zip(pos, eqs):
    ax.text(px, py, e, fontsize=random.choice([17, 19, 22]), color=random.choice(["#ffffff", GOLD, "#9fc0ef"]),
            alpha=random.choice([0.16, 0.2, 0.26]), ha="left", va="center")
fig.savefig(os.path.join(A, "equations.jpg"), facecolor=NAVY, pil_kwargs={"quality": 82})
plt.close(fig)

# 3. Neural network illustration (SVG)
layers = [4, 6, 6, 3]
W, H = 420, 300
xs = [60 + i * (W - 120) / (len(layers) - 1) for i in range(len(layers))]
nodes = []
for lx, n in zip(xs, layers):
    gap = (H - 60) / (n - 1) if n > 1 else 0
    nodes.append([(lx, 30 + j * gap) for j in range(n)])
random.seed(3)
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="Neural network illustration">']
for a, b in zip(nodes, nodes[1:]):
    for (x1, y1) in a:
        for (x2, y2) in b:
            col = GOLD if random.random() < 0.18 else "#9fc0ef"
            op = 0.75 if col == GOLD else random.choice([0.18, 0.25, 0.32])
            parts.append(f'<line x1="{x1:.0f}" y1="{y1:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="{col}" stroke-opacity="{op}" stroke-width="1.6"/>')
for li, layer in enumerate(nodes):
    for (cx, cy) in layer:
        fill = GOLD if li in (0, len(nodes) - 1) else "#ffffff"
        parts.append(f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="11" fill="{fill}" stroke="{NAVY}" stroke-width="3"/>')
parts.append("</svg>")
open(os.path.join(A, "network.svg"), "w").write("\n".join(parts))

# 4. Roadmap (SVG): four steps on a line, brand colours
steps = [("Shortlist", "Funded programs", "and professors", "M-9 -9h18M-9 -2h18M-9 5h11"),
         ("Profile", "SOP (Statement of", "Purpose) and CV", "M-8 -11h11l5 5v17h-16zM-4 0h8M-4 5h6"),
         ("Outreach", "Tailored emails", "to professors", "M-11 -7h22v15h-22zM-11 -7l11 8 11-8"),
         ("Apply", "Strong, complete", "applications", "M-10 1l6 6 14-14")]
colors = [NAVY2, GOLD, "#3b78b8", NAVY]
SW, SH = 960, 300
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SW} {SH}" role="img" aria-label="Roadmap: shortlist, profile, outreach, apply" font-family="Segoe UI, Roboto, Arial, sans-serif">']
seg = SW / 4
for i, c in enumerate(colors):
    svg.append(f'<rect x="{i*seg:.0f}" y="96" width="{seg+1:.0f}" height="12" fill="{c}"/>')
for i, ((title, l1, l2, icon), c) in enumerate(zip(steps, colors)):
    cx = seg * i + seg / 2
    svg.append(f'<circle cx="{cx:.0f}" cy="102" r="62" fill="#ffffff" stroke="{c}" stroke-width="12"/>')
    svg.append(f'<g transform="translate({cx:.0f} 102) scale(2.1)"><path d="{icon}" fill="none" stroke="{NAVY}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>')
    svg.append(f'<path d="M{cx-14:.0f} 184 L{cx+14:.0f} 184 L{cx:.0f} 202 Z" fill="{c}"/>')
    svg.append(f'<text x="{cx:.0f}" y="234" text-anchor="middle" font-size="22" font-weight="800" fill="{NAVY}">{i+1}. {title}</text>')
    svg.append(f'<text x="{cx:.0f}" y="262" text-anchor="middle" font-size="16" fill="#5b6478">{l1}</text>')
    svg.append(f'<text x="{cx:.0f}" y="284" text-anchor="middle" font-size="16" fill="#5b6478">{l2}</text>')
svg.append("</svg>")
open(os.path.join(A, "roadmap.svg"), "w").write("\n".join(svg))
print("images written to", A)

# ---------------- Research-themed illustrations ----------------
from mpl_toolkits.mplot3d import Axes3D  # noqa: F401

def save(fig, name, face=None):
    kw = {"facecolor": face} if face else {"transparent": True}
    fig.savefig(os.path.join(A, name), bbox_inches="tight", pad_inches=0.05, **kw)
    plt.close(fig)

# 5. Research path: literature review -> publication (SVG)
rsteps = [("Topic", "টপিক বাছাই"), ("Research gap", "রিসার্চ গ্যাপ"), ("Methodology", "মেথডলজি"),
          ("Experiments", "এক্সপেরিমেন্ট"), ("Analysis", "রেজাল্ট"), ("Writing", "পেপার লেখা"),
          ("Reviewers", "রিভিউয়ার")]
RW, RH = 1260, 250
seg = RW / len(rsteps)
pal = [NAVY2, "#3b78b8", GOLD, NAVY2, "#3b78b8", GOLD, NAVY2]
r = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {RW} {RH}" role="img" aria-label="Research path: topic, research gap, methodology, experiments, analysis, writing, reviewers" font-family="Segoe UI, Roboto, Noto Sans Bengali, Arial, sans-serif">',
     f'<line x1="{seg/2:.0f}" y1="80" x2="{RW-seg/2:.0f}" y2="80" stroke="#cfd6e4" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round"/>']
for i, ((t, sub), c) in enumerate(zip(rsteps, pal)):
    cx = seg * i + seg / 2
    r.append(f'<circle cx="{cx:.0f}" cy="80" r="46" fill="{c}"/>')
    r.append(f'<text x="{cx:.0f}" y="94" text-anchor="middle" font-size="38" font-weight="800" fill="{"#13244d" if c == GOLD else "#ffffff"}">{i+1}</text>')
    r.append(f'<text x="{cx:.0f}" y="168" text-anchor="middle" font-size="20" font-weight="800" fill="{NAVY}">{t}</text>')
    r.append(f'<text x="{cx:.0f}" y="198" text-anchor="middle" font-size="17" fill="#5b6478">{sub}</text>')
r.append("</svg>")
open(os.path.join(A, "research-path.svg"), "w").write("\n".join(r))

# 6. Vector calculus theorems card
fig = plt.figure(figsize=(5, 6), dpi=130); fig.patch.set_facecolor("#fff8e6")
ax = fig.add_axes([0, 0, 1, 1]); ax.axis("off"); ax.set_xlim(0, 1); ax.set_ylim(0, 1)
items = [("Stokes' theorem", r"$\oint_C \vec F\cdot d\vec r=\iint_S(\nabla\times\vec F)\cdot d\vec S$", NAVY2),
         ("Divergence theorem", r"$\iint_S \vec F\cdot d\vec S=\iiint_V(\nabla\cdot\vec F)\,dV$", "#b07a00"),
         ("Green's theorem", r"$\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA=\oint_C P\,dx+Q\,dy$", "#1f7a5a")]
for k, (name, eq, col) in enumerate(items):
    y0 = 0.86 - k * 0.31
    ax.text(0.5, y0, name, ha="center", fontsize=17, fontweight="bold", color=col)
    ax.text(0.5, y0 - 0.12, eq, ha="center", fontsize=15, color=NAVY)
save(fig, "theorems.png", "#fff8e6")

# 7. Spherical coordinates + Faraday's law (black)
fig = plt.figure(figsize=(5, 6), dpi=130); fig.patch.set_facecolor("#05070d")
ax = fig.add_axes([0, 0.18, 1, 0.82], projection="3d"); ax.set_facecolor("#05070d")
u = np.linspace(0, 2 * np.pi, 60)
for lat in np.linspace(-np.pi / 3, np.pi / 3, 3):
    ax.plot(np.cos(u) * np.cos(lat), np.sin(u) * np.cos(lat), np.full_like(u, np.sin(lat)), color="white", lw=0.8, alpha=0.7)
for lon in np.linspace(0, np.pi, 4, endpoint=False):
    v = np.linspace(0, 2 * np.pi, 80)
    ax.plot(np.cos(v) * np.cos(lon), np.cos(v) * np.sin(lon), np.sin(v), color="white", lw=0.8, alpha=0.5)
for d in ([1.5, 0, 0], [0, 1.5, 0], [0, 0, 1.5]):
    ax.quiver(0, 0, 0, *d, color="white", lw=1, arrow_length_ratio=0.08)
th, ph = np.pi / 4, np.pi / 5
P = np.array([np.sin(th) * np.cos(ph), np.sin(th) * np.sin(ph), np.cos(th)])
ax.plot([0, P[0]], [0, P[1]], [0, P[2]], color=GOLD, lw=2)
ax.scatter(*P, color=GOLD, s=40)
for vec in (P * 0.45, np.array([-np.sin(ph), np.cos(ph), 0]) * 0.45, np.array([np.cos(th) * np.cos(ph), np.cos(th) * np.sin(ph), -np.sin(th)]) * 0.45):
    ax.quiver(*P, *vec, color=GOLD, lw=1.5, arrow_length_ratio=0.25)
for t, pos in (("X", (1.6, 0, 0)), ("Y", (0, 1.6, 0)), ("Z", (0, 0, 1.6))):
    ax.text(*pos, t, color="white", fontsize=12)
ax.set_box_aspect((1, 1, 1)); ax.view_init(elev=18, azim=35); ax.axis("off")
ax.set_xlim(-1.1, 1.1); ax.set_ylim(-1.1, 1.1); ax.set_zlim(-1.1, 1.1)
fig.text(0.5, 0.09, r"$\oint_C \vec E\cdot d\vec l=-\iint_S \frac{\partial \vec B}{\partial t}\cdot d\vec S$", color="white", ha="center", fontsize=17)
save(fig, "spherical.png", "#05070d")

# 8. Spacetime curvature (warped grid on a starfield)
rng = np.random.default_rng(1)
fig = plt.figure(figsize=(6, 4.6), dpi=130); fig.patch.set_facecolor("#03050b")
ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor("#03050b"); ax.axis("off")
ax.scatter(rng.uniform(-3, 3, 900), rng.uniform(-1.2, 3.2, 900), s=rng.uniform(0.1, 2.2, 900), color="white", alpha=0.7)
def well(xx, yy):
    return -1.6 / np.sqrt((xx - 0.6) ** 2 + (yy - 0.4) ** 2 + 0.25)
def proj(xx, yy):
    z = well(xx, yy)
    return xx + 0.35 * yy, 0.55 * yy + 0.55 * z + 1.6
g = np.linspace(-3, 3, 200)
for c in np.linspace(-3, 3, 17):
    px, py = proj(g, np.full_like(g, c)); ax.plot(px, py, color="#ff6a3d", lw=0.9, alpha=0.85)
    px, py = proj(np.full_like(g, c), g); ax.plot(px, py, color="#ff6a3d", lw=0.9, alpha=0.85)
bx, by = proj(np.array([0.6]), np.array([0.4]))
ax.scatter(bx, by - 0.05, s=600, color="#c9b8ff", alpha=0.25); ax.scatter(bx, by - 0.05, s=120, color="white", alpha=0.9)
ax.scatter([-1.9], [2.2], s=260, color="#ffe9a8", alpha=0.35); ax.scatter([-1.9], [2.2], s=40, color="white")
ax.set_xlim(-2.6, 2.6); ax.set_ylim(-0.6, 3.0)
save(fig, "spacetime.png", "#03050b")

# 9. Spacecraft path near the Sun (orbit diagram)
fig = plt.figure(figsize=(5, 6), dpi=130); fig.patch.set_facecolor("#03050b")
ax = fig.add_axes([0, 0, 1, 1]); ax.set_facecolor("#03050b"); ax.axis("off"); ax.set_aspect("equal")
ax.scatter(rng.uniform(-3, 3, 500), rng.uniform(-3.6, 3.6, 500), s=rng.uniform(0.1, 1.6, 500), color="white", alpha=0.6)
t = np.linspace(0, 2 * np.pi, 300)
for rr in (0.7, 1.15, 1.6, 2.1, 2.6):
    ax.plot(rr * np.cos(t), 0.35 * rr * np.sin(t) + 0.6, color="#3b78b8", lw=1.4, alpha=0.8)
for rad, alpha in ((0.55, 0.15), (0.42, 0.3), (0.32, 1)):
    ax.add_patch(plt.Circle((0, 0.6), rad, color="#ff9b2f" if alpha == 1 else "#ffcf5a", alpha=alpha))
ax.add_patch(plt.Circle((1.15, 0.6 + 0.35 * 1.15 * 0.0 + 0.0), 0.0))
ax.add_patch(plt.Circle((-2.45, -0.2), 0.42, color="#c9a27a"))
ax.add_patch(plt.Circle((2.0, -1.9), 0.48, color="#e3c98f"))
ax.add_patch(matplotlib.patches.Ellipse((2.0, -1.9), 1.7, 0.35, fill=False, color="#e3c98f", lw=3, angle=-15))
ax.add_patch(plt.Circle((1.35, 2.7), 0.16, color="#5aa7ff"))
xs_ = np.linspace(-0.3, 1.35, 100); ys_ = -1.6 + (xs_ + 0.3) * 2.6 + 0.18 * np.sin(xs_ * 14)
ax.plot(xs_, ys_, color="#7cff6a", lw=2)
ax.add_patch(matplotlib.patches.FancyBboxPatch((-0.55, -1.95), 0.5, 0.35, boxstyle="round,pad=0.02", color="#d9b13b"))
ax.plot([-0.3, -0.3], [-1.6, -1.35], color="#d9b13b", lw=2)
ax.set_xlim(-3, 3); ax.set_ylim(-3.2, 3.4)
save(fig, "spacecraft.png", "#03050b")

# 10. Lab science (flat illustration, SVG)
lab = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Laboratory illustration with microscope and flasks">
<rect width="400" height="300" rx="18" fill="#e9f1fb"/>
<rect x="0" y="230" width="400" height="70" fill="#c9d8ee"/>
<rect x="30" y="226" width="340" height="10" rx="4" fill="{NAVY2}"/>
<g fill="none" stroke="{NAVY}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M80 226h70M100 226v-18h30v18M115 208l20-70M120 140l30 -30M146 106l14 14M118 190h34"/>
  <circle cx="122" cy="186" r="8"/>
</g>
<path d="M230 120h24v34l26 56a10 10 0 0 1-9 16h-58a10 10 0 0 1-9-16l26-56z" fill="#ffffff" stroke="{NAVY}" stroke-width="5"/>
<path d="M214 186h56l10 22a10 10 0 0 1-9 16h-58a10 10 0 0 1-9-16z" fill="{GOLD}"/>
<rect x="300" y="140" width="22" height="86" rx="11" fill="#ffffff" stroke="{NAVY}" stroke-width="5"/>
<rect x="304" y="186" width="14" height="36" rx="7" fill="#3b78b8"/>
<rect x="334" y="156" width="22" height="70" rx="11" fill="#ffffff" stroke="{NAVY}" stroke-width="5"/>
<rect x="338" y="196" width="14" height="26" rx="7" fill="#e85d75"/>
<circle cx="236" cy="96" r="7" fill="{GOLD}" opacity=".7"/><circle cx="252" cy="78" r="5" fill="{GOLD}" opacity=".5"/><circle cx="242" cy="60" r="4" fill="{GOLD}" opacity=".35"/>
</svg>'''
open(os.path.join(A, "lab.svg"), "w").write(lab)

# 11. Researcher reading papers (flat illustration, SVG)
reader = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Illustration of a researcher reading papers at a desk">
<rect width="400" height="300" rx="18" fill="#fff6df"/>
<rect x="250" y="40" width="110" height="80" rx="8" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<path d="M262 100l20-22 18 14 22-30 26 20" fill="none" stroke="{NAVY2}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="170" cy="92" r="30" fill="#8a5a3c"/>
<path d="M140 88a30 30 0 0 1 60-8c-14-8-38-10-60 8z" fill="#1d1d1d"/>
<rect x="150" y="86" width="16" height="10" rx="4" fill="none" stroke="#1d1d1d" stroke-width="3"/><rect x="174" y="86" width="16" height="10" rx="4" fill="none" stroke="#1d1d1d" stroke-width="3"/><path d="M166 90h8" stroke="#1d1d1d" stroke-width="3"/>
<path d="M120 210c0-50 20-82 50-82s50 32 50 82z" fill="{NAVY2}"/>
<rect x="40" y="200" width="320" height="14" rx="6" fill="{NAVY}"/>
<rect x="70" y="214" width="12" height="70" fill="{NAVY}"/><rect x="318" y="214" width="12" height="70" fill="{NAVY}"/>
<g transform="rotate(-12 150 175)"><rect x="110" y="140" width="80" height="58" rx="4" fill="#ffffff" stroke="{NAVY}" stroke-width="3"/><path d="M122 156h56M122 168h56M122 180h40" stroke="#9aa6bd" stroke-width="4" stroke-linecap="round"/></g>
<rect x="230" y="182" width="84" height="18" rx="3" fill="{GOLD}"/><rect x="236" y="168" width="76" height="14" rx="3" fill="#3b78b8"/><rect x="240" y="156" width="68" height="12" rx="3" fill="#e85d75"/>
<path d="M150 176c-8 6-12 14-10 22M196 168c8 4 12 12 12 22" stroke="#8a5a3c" stroke-width="12" stroke-linecap="round" fill="none"/>
</svg>'''
open(os.path.join(A, "reader.svg"), "w").write(reader)
print("research images written")

# Convert the research PNGs to smaller JPEGs for the web
from PIL import Image
for _n in ("theorems", "spherical", "spacetime", "spacecraft"):
    _p = os.path.join(A, _n + ".png")
    _im = Image.open(_p).convert("RGB"); _im.thumbnail((640, 640)); _im.save(os.path.join(A, _n + ".jpg"), quality=84)
    os.remove(_p)
