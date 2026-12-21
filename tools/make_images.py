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
open(os.path.join(A, "research-path-bn.svg"), "w").write("\n".join(r))
# English version: no Bangla subtitles, shorter canvas
en = [l for l in r if 'fill="#5b6478"' not in l]
en[0] = en[0].replace('viewBox="0 0 1260 250"', 'viewBox="0 0 1260 200"')
open(os.path.join(A, "research-path.svg"), "w").write("\n".join(en))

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

# ---------------- Step thumbnails (one unique picture per step) ----------------
def small(fig, name, face="#ffffff"):
    fig.savefig(os.path.join(A, name), facecolor=face, dpi=90)
    plt.close(fig)

rng2 = np.random.default_rng(11)
# scatter with regression (experiments and data)
fig, ax = plt.subplots(figsize=(4, 3)); fig.patch.set_facecolor("#ffffff")
xx = rng2.uniform(0, 10, 60); yy = 1.2 * xx + rng2.normal(0, 2, 60)
ax.scatter(xx, yy, s=26, color=NAVY2, alpha=0.8); ax.plot([0, 10], [0.2, 12.2], color=GOLD, lw=3)
ax.set_xticks([]); ax.set_yticks([]); [sp.set_color("#cfd6e4") for sp in ax.spines.values()]
small(fig, "step-scatter.png")
# bars with error bars (results analysis)
fig, ax = plt.subplots(figsize=(4, 3))
ax.bar(range(4), [3.2, 4.5, 5.8, 7.1], yerr=[0.4, 0.5, 0.3, 0.6], color=[NAVY2, "#3b78b8", "#7fb6c9", GOLD], capsize=6)
ax.set_xticks([]); ax.set_yticks([]); [sp.set_color("#cfd6e4") for sp in ax.spines.values()]
small(fig, "step-bars.png")
# venn with gap (research gap)
fig, ax = plt.subplots(figsize=(4, 3)); ax.set_aspect("equal"); ax.axis("off")
for (cx, cy), c in zip([(-0.6, 0.35), (0.6, 0.35), (0, -0.6)], [NAVY2, "#3b78b8", "#7fb6c9"]):
    ax.add_patch(plt.Circle((cx, cy), 0.95, color=c, alpha=0.35))
ax.add_patch(plt.Circle((0, 0.03), 0.28, color=GOLD))
ax.text(0, 0.0, "?", ha="center", va="center", fontsize=22, fontweight="bold", color=NAVY)
ax.set_xlim(-1.7, 1.7); ax.set_ylim(-1.65, 1.4)
small(fig, "step-venn.png")
# confusion-matrix heatmap (experiments, research)
fig, ax = plt.subplots(figsize=(4, 3))
cm = np.array([[48, 3, 2], [4, 41, 6], [1, 5, 44]])
ax.imshow(cm, cmap=cmap)
for i in range(3):
    for j in range(3):
        ax.text(j, i, cm[i, j], ha="center", va="center", color="white" if cm[i, j] < 30 else NAVY, fontsize=14, fontweight="bold")
ax.set_xticks([]); ax.set_yticks([])
small(fig, "step-heatmap.png")
# ROC curves (results analysis, research)
fig, ax = plt.subplots(figsize=(4, 3))
f = np.linspace(0, 1, 100)
ax.plot(f, f ** 0.25, color=NAVY2, lw=3); ax.plot(f, f ** 0.5, color=GOLD, lw=3); ax.plot([0, 1], [0, 1], "--", color="#9aa6bd")
ax.fill_between(f, f ** 0.25, alpha=0.12, color=NAVY2)
ax.set_xticks([]); ax.set_yticks([]); [sp.set_color("#cfd6e4") for sp in ax.spines.values()]
small(fig, "step-roc.png")

def svgfile(name, body, bg="#ffffff"):
    open(os.path.join(A, name), "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="{bg}"/>{body}</svg>')

svgfile("step-books.svg", f'''
<rect x="70" y="200" width="200" height="34" rx="4" fill="{NAVY2}"/><rect x="84" y="166" width="180" height="34" rx="4" fill="{GOLD}"/>
<rect x="64" y="132" width="196" height="34" rx="4" fill="#3b78b8"/><rect x="90" y="98" width="170" height="34" rx="4" fill="#e85d75"/>
<path d="M90 115h150M90 183h150M84 149h150" stroke="#ffffff" stroke-opacity=".5" stroke-width="4"/>
<g transform="rotate(10 300 150)"><rect x="260" y="70" width="90" height="120" rx="4" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<path d="M274 96h62M274 112h62M274 128h62M274 144h40" stroke="#9aa6bd" stroke-width="5" stroke-linecap="round"/></g>
<rect x="40" y="234" width="320" height="10" rx="4" fill="{NAVY}"/>''', "#eef3fb")
svgfile("step-thesis.svg", f'''
<rect x="125" y="40" width="160" height="220" rx="8" fill="{NAVY}"/><rect x="125" y="40" width="22" height="220" rx="6" fill="#0c1834"/>
<rect x="165" y="80" width="100" height="6" fill="{GOLD}"/><text x="215" y="122" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#ffffff">THESIS</text>
<rect x="165" y="138" width="100" height="6" fill="{GOLD}"/><circle cx="215" cy="200" r="22" fill="none" stroke="{GOLD}" stroke-width="5"/><path d="M205 200l7 7 13-14" fill="none" stroke="{GOLD}" stroke-width="5"/>''', "#fff6df")
svgfile("step-idea.svg", f'''
<circle cx="200" cy="130" r="70" fill="{GOLD}"/><rect x="172" y="196" width="56" height="16" rx="4" fill="{NAVY2}"/><rect x="178" y="216" width="44" height="14" rx="4" fill="{NAVY2}"/>
<path d="M200 186v-46l-18-18M200 140l18-18" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>
<g stroke="{GOLD}" stroke-width="7" stroke-linecap="round"><path d="M200 32v-16M112 60l-12-12M288 60l12-12M90 130h-18M310 130h18"/></g>''', "#13244d")
svgfile("step-flow.svg", f'''
<g font-family="Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" text-anchor="middle">
<rect x="40" y="40" width="110" height="56" rx="10" fill="{NAVY2}"/><text x="95" y="74" fill="#fff">Data</text>
<rect x="250" y="40" width="110" height="56" rx="10" fill="#3b78b8"/><text x="305" y="74" fill="#fff">Model</text>
<path d="M200 140l60 40-60 40-60-40z" fill="{GOLD}"/><text x="200" y="186" fill="{NAVY}">Test</text>
<rect x="145" y="246" width="110" height="44" rx="10" fill="{NAVY}"/><text x="200" y="274" fill="#fff">Result</text></g>
<g stroke="{NAVY}" stroke-width="4" fill="none" marker-end="url(#a)"><path d="M150 68h96"/><path d="M305 96v50l-50 20"/><path d="M200 220v22"/></g>
<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="{NAVY}"/></marker></defs>''', "#ffffff")
svgfile("step-paper.svg", f'''
<rect x="110" y="20" width="180" height="260" rx="6" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<rect x="135" y="40" width="130" height="10" rx="3" fill="{NAVY}"/><rect x="160" y="58" width="80" height="6" rx="3" fill="#9aa6bd"/>
<g fill="#c3cbdb">{''.join(f'<rect x="128" y="{80+i*14}" width="66" height="6" rx="3"/><rect x="206" y="{80+i*14}" width="66" height="6" rx="3"/>' for i in range(5))}</g>
<rect x="206" y="152" width="66" height="50" rx="4" fill="{GOLD}" opacity=".8"/>
<g fill="#c3cbdb">{''.join(f'<rect x="128" y="{152+i*14}" width="66" height="6" rx="3"/>' for i in range(8))}{''.join(f'<rect x="206" y="{212+i*14}" width="66" height="6" rx="3"/>' for i in range(4))}</g>''', "#eef3fb")
svgfile("step-review.svg", f'''
<path d="M40 50h200a14 14 0 0 1 14 14v70a14 14 0 0 1-14 14H110l-30 26v-26H54a14 14 0 0 1-14-14V64a14 14 0 0 1 14-14z" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<path d="M66 84h150M66 112h110" stroke="#9aa6bd" stroke-width="7" stroke-linecap="round"/>
<path d="M160 160h200a14 14 0 0 1 14 14v60a14 14 0 0 1-14 14h-26v26l-30-26H174a14 14 0 0 1-14-14v-60a14 14 0 0 1 14-14z" fill="{NAVY2}"/>
<circle cx="200" cy="204" r="18" fill="{GOLD}"/><path d="M191 204l7 7 12-13" stroke="{NAVY}" stroke-width="4" fill="none"/>
<path d="M232 196h110M232 216h80" stroke="#ffffff" stroke-opacity=".7" stroke-width="7" stroke-linecap="round"/>''', "#fff6df")
print("step thumbnails written")

# ---------------- Replacements that match their spots more clearly ----------------
svgfile("step-topic.svg", f'''
<g fill="#ffffff" stroke="{NAVY}" stroke-width="3"><rect x="40" y="50" width="110" height="40" rx="20"/><rect x="170" y="40" width="120" height="40" rx="20"/><rect x="60" y="110" width="130" height="40" rx="20"/><rect x="210" y="100" width="110" height="40" rx="20"/><rect x="90" y="170" width="110" height="40" rx="20"/></g>
<rect x="210" y="160" width="120" height="40" rx="20" fill="{GOLD}" stroke="{NAVY}" stroke-width="3"/>
<g font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="{NAVY}" text-anchor="middle">
<text x="95" y="75">Fairness</text><text x="230" y="65">Robotics</text><text x="125" y="135">Climate data</text><text x="265" y="125">Health AI</text><text x="145" y="195">Optimisation</text><text x="270" y="185">Your topic</text></g>
<circle cx="300" cy="236" r="30" fill="none" stroke="{NAVY}" stroke-width="8"/><path d="M322 258l30 30" stroke="{NAVY}" stroke-width="10" stroke-linecap="round"/>''', "#eef3fb")
svgfile("step-proposal.svg", f'''
<rect x="120" y="30" width="160" height="240" rx="8" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<rect x="140" y="50" width="120" height="12" rx="4" fill="{NAVY}"/><text x="200" y="88" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="800" fill="{NAVY2}">PROPOSAL</text>
<g stroke="{GOLD}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">{''.join(f'<path d="M142 {120+i*36}l7 7 13-13"/>' for i in range(4))}</g>
<g stroke="#9aa6bd" stroke-width="6" stroke-linecap="round">{''.join(f'<path d="M172 {122+i*36}h86"/>' for i in range(4))}</g>
<path d="M262 210l40-40 14 14-40 40-20 6z" fill="{NAVY2}"/>''', "#fff6df")
svgfile("pkg-usa.svg", f'''
<circle cx="200" cy="160" r="96" fill="#3b78b8"/>
<path d="M140 110c20-10 40 0 50 14s-6 30 6 40 36-2 40 16-20 34-44 34-30-20-46-24-32-18-26-40 6-30 20-40z" fill="#7fc79a"/>
<path d="M240 90c16 4 30 16 34 30s-10 18-22 12-26-20-12-42z" fill="#7fc79a"/>
<path d="M60 110 Q200 20 340 90" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 8"/>
<g transform="translate(318 84) rotate(25)"><path d="M-26 0h44l14-6v12l-14-6M-4 0l-14-20h10l20 20M-4 0l-14 20h10l20-20M-26 0l-8-10h6l10 10" fill="#ffffff" stroke="{NAVY}" stroke-width="2.5" stroke-linejoin="round"/></g>
<g transform="translate(120 70)"><path d="M0 0l46-20 46 20-46 20z" fill="{NAVY}"/><path d="M18 8v18c0 8 56 8 56 0V8l-28 12z" fill="{NAVY}"/><path d="M86 3v26" stroke="{GOLD}" stroke-width="4"/><circle cx="86" cy="31" r="5" fill="{GOLD}"/></g>''', "#e9f1fb")
print("replacement images written")

# ---------------- Free guide banners (resources page) ----------------
def banner(name, body, bg):
    open(os.path.join(A, name), "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 200"><rect width="480" height="200" fill="{bg}"/>{body}</svg>')

banner("guide-funded.svg", f'''
<g transform="translate(150 40)"><path d="M0 40l90-40 90 40-90 40z" fill="{NAVY}"/><path d="M36 56v40c0 16 108 16 108 0V56l-54 24z" fill="{NAVY}"/><path d="M170 44v52" stroke="{GOLD}" stroke-width="6"/><circle cx="170" cy="100" r="9" fill="{GOLD}"/></g>
<g font-family="Segoe UI, Arial, sans-serif" font-weight="800" fill="{NAVY2}"><circle cx="70" cy="70" r="34" fill="{GOLD}"/><text x="70" y="82" text-anchor="middle" font-size="34" fill="{NAVY}">$</text>
<circle cx="410" cy="120" r="30" fill="{GOLD}" opacity=".85"/><text x="410" y="131" text-anchor="middle" font-size="30" fill="{NAVY}">$</text>
<circle cx="95" cy="150" r="20" fill="{GOLD}" opacity=".7"/><text x="95" y="158" text-anchor="middle" font-size="20" fill="{NAVY}">$</text></g>''', "#e9f1fb")
banner("guide-sop.svg", f'''
<rect x="170" y="22" width="140" height="160" rx="8" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<rect x="190" y="42" width="100" height="10" rx="3" fill="{NAVY}"/>
<g stroke="#c3cbdb" stroke-width="6" stroke-linecap="round">{''.join(f'<path d="M190 {72+i*20}h100"/>' for i in range(5))}</g>
<g stroke="#e85d75" stroke-width="7" stroke-linecap="round"><path d="M300 70l24 24M324 70l-24 24"/><path d="M300 120l24 24M324 120l-24 24"/></g>
<circle cx="110" cy="100" r="40" fill="{GOLD}"/><text x="110" y="116" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="800" fill="{NAVY}">5</text>''', "#fff6df")
banner("guide-timeline.svg", f'''
<line x1="40" y1="110" x2="440" y2="110" stroke="{NAVY}" stroke-width="6" stroke-linecap="round"/>
{''.join(f'<circle cx="{60+i*90}" cy="110" r="18" fill="{c}" stroke="#ffffff" stroke-width="4"/>' for i, c in enumerate([NAVY2, "#3b78b8", GOLD, NAVY2, "#3b78b8"]))}
<g font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="{NAVY}" text-anchor="middle">
<text x="60" y="160">15 mo</text><text x="150" y="160">12 mo</text><text x="240" y="160">10 mo</text><text x="330" y="160">8 mo</text><text x="420" y="160">Apply</text></g>
<rect x="190" y="24" width="100" height="56" rx="8" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/><rect x="190" y="24" width="100" height="16" rx="6" fill="#e85d75"/>
<text x="240" y="70" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="800" fill="{NAVY}">Fall</text>''', "#eef3fb")
banner("guide-words.svg", f'''
<path d="M120 40h110c10 0 10 8 10 8v120s0-8-10-8H120z" fill="{NAVY2}"/><path d="M360 40H250c-10 0-10 8-10 8v120s0-8 10-8h110z" fill="#3b78b8"/>
<g stroke="#ffffff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"><path d="M140 70h76M140 92h60M140 114h70M264 70h76M264 92h60M264 114h70"/></g>
<g font-family="Georgia, serif" font-size="26" font-weight="700" fill="{GOLD}"><text x="60" y="80">A</text><text x="400" y="80">Z</text><text x="70" y="150">RA</text><text x="392" y="150">TA</text></g>''', "#fff6df")
print("guide banners written")

# ---------------- Celebrating graduate (resources page header) ----------------
random.seed(21)
conf = "".join(f'<rect x="{random.randint(10,270)}" y="{random.randint(10,400)}" width="{random.choice([6,8,10])}" height="{random.choice([10,14,18])}" rx="2" fill="{random.choice(["#e85d75", GOLD, "#3b78b8", "#7fc79a", "#9b6bd6"])}" transform="rotate({random.randint(-40,40)})"/>' for _ in range(34))
grad = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 420" role="img" aria-label="Graduate throwing a cap in celebration">
<rect width="280" height="420" rx="18" fill="#fdf1dc"/>
{conf}
<g><ellipse cx="40" cy="80" rx="20" ry="25" fill="#e85d75"/><path d="M40 105q-6 20 4 40" stroke="#e85d75" stroke-width="2" fill="none"/>
<ellipse cx="246" cy="130" rx="18" ry="23" fill="#e85d75" opacity=".9"/><path d="M246 153q6 20-4 40" stroke="#e85d75" stroke-width="2" fill="none"/>
<ellipse cx="236" cy="50" rx="14" ry="18" fill="#9b6bd6"/><ellipse cx="36" cy="210" rx="16" ry="20" fill="#3b78b8"/><ellipse cx="210" cy="210" rx="13" ry="17" fill="#7fc79a"/>
<ellipse cx="30" cy="370" rx="15" ry="19" fill="#9b6bd6" opacity=".9"/></g>
<g transform="translate(150 58) rotate(-12)"><path d="M-52 0l52-22 52 22-52 22z" fill="#14181f"/><path d="M-30 10v22c0 10 60 10 60 0V10L0 22z" fill="#14181f"/><path d="M40 4q-10 30-34 46" stroke="{GOLD}" stroke-width="4" fill="none"/><path d="M6 50l-6 22M6 50l4 22M6 50l-12 18" stroke="{GOLD}" stroke-width="4"/></g>
<path d="M140 420 L70 420 Q80 300 128 250 L170 250 Q215 300 222 420 Z" fill="#14181f"/>
<path d="M128 252 L108 178 Q104 160 116 156 L128 156 Q132 170 134 190 L150 252 Z" fill="#14181f"/>
<path d="M116 158 q-4 -26 4 -40 q6 -8 10 2 q2 14 -2 38z" fill="#c98a5e"/>
<path d="M118 120 q2-8 8-10" stroke="#c98a5e" stroke-width="7" stroke-linecap="round"/>
<path d="M150 252 Q118 270 120 300" stroke="#14181f" stroke-width="2" fill="none"/>
<path d="M142 256 l12 14 12-14z" fill="#ffffff"/>
<ellipse cx="160" cy="222" rx="30" ry="34" fill="#c98a5e"/>
<path d="M126 214 q4-40 36-38 q34 2 34 40 q-6-22-34-24 q-26 0-36 22z" fill="#14181f"/>
<path d="M128 214 q-14 30-4 60M196 216 q12 26 2 58M188 206 q20 20 16 54" stroke="#14181f" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M146 220 q5 -4 10 0M168 220 q5 -4 10 0" stroke="#14181f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M150 234 q10 14 22 0 z" fill="#7a2b2b"/>
<circle cx="146" cy="232" r="5" fill="#e85d75" opacity=".5"/><circle cx="178" cy="232" r="5" fill="#e85d75" opacity=".5"/>
<path d="M200 300 q30 30 50 60" stroke="#14181f" stroke-width="22" stroke-linecap="round" fill="none"/>
<path d="M246 356 l12 12" stroke="#3b78b8" stroke-width="10" stroke-linecap="round"/>
</svg>'''
open(os.path.join(A, "graduate.svg"), "w").write(grad)
print("graduate written")

# ---------------- Audience pictures (home) and international package pictures ----------------
banner("aud-bd.svg", f'''
<rect x="150" y="30" width="180" height="120" rx="6" fill="#006a4e"/><circle cx="230" cy="90" r="38" fill="#f42a41"/>
<path d="M150 30v150" stroke="{NAVY}" stroke-width="6"/>
<g transform="translate(360 120)"><path d="M-40 0l40-18 40 18-40 18z" fill="{NAVY}"/><path d="M-24 8v16c0 8 48 8 48 0V8L0 18z" fill="{NAVY}"/><path d="M36 2v22" stroke="{GOLD}" stroke-width="4"/><circle cx="36" cy="26" r="4" fill="{GOLD}"/></g>
''', "#eaf6ef")
banner("aud-world.svg", f'''
<circle cx="240" cy="100" r="78" fill="#3b78b8"/>
<path d="M190 60c16-8 34 0 40 12s-6 24 6 32 30-2 32 14-16 28-36 28-24-16-38-20-26-14-20-32 4-26 16-34z" fill="#7fc79a"/>
<path d="M272 48c14 4 24 14 26 24s-8 14-18 10-20-16-8-34z" fill="#7fc79a"/>
<g fill="none" stroke="{GOLD}" stroke-width="3" stroke-dasharray="6 6"><path d="M60 150 Q150 20 240 100"/><path d="M240 100 Q330 20 420 140"/><path d="M90 50 Q240 190 400 60"/></g>
<g fill="{GOLD}"><circle cx="60" cy="150" r="9"/><circle cx="420" cy="140" r="9"/><circle cx="90" cy="50" r="9"/><circle cx="400" cy="60" r="9"/></g>''', "#e9f1fb")
banner("intl-thesis.svg", f'''
<rect x="170" y="26" width="110" height="150" rx="6" fill="{NAVY}"/><rect x="170" y="26" width="16" height="150" rx="4" fill="#0c1834"/>
<rect x="198" y="56" width="70" height="5" fill="{GOLD}"/><text x="233" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-weight="700" fill="#ffffff">THESIS</text><rect x="198" y="102" width="70" height="5" fill="{GOLD}"/>
<circle cx="330" cy="130" r="40" fill="#3b78b8"/><path d="M306 118c10-6 22 0 24 8s-4 14 4 18 18 0 18 10-10 14-22 14-14-10-22-12-14-8-10-20 2-12 8-18z" fill="#7fc79a"/>
<g fill="{GOLD}"><circle cx="110" cy="70" r="6"/><circle cx="90" cy="130" r="4"/><circle cx="130" cy="160" r="5"/></g>''', "#fff6df")
banner("intl-research.svg", f'''
<rect x="140" y="20" width="120" height="164" rx="6" fill="#ffffff" stroke="{NAVY}" stroke-width="4"/>
<rect x="156" y="36" width="88" height="8" rx="3" fill="{NAVY}"/>
<g fill="#c3cbdb">{''.join(f'<rect x="156" y="{56+i*12}" width="40" height="5" rx="2"/><rect x="204" y="{56+i*12}" width="40" height="5" rx="2"/>' for i in range(9))}</g>
<rect x="204" y="104" width="40" height="30" rx="3" fill="{GOLD}" opacity=".8"/>
<circle cx="320" cy="120" r="44" fill="none" stroke="{NAVY2}" stroke-width="6"/><path d="M276 120h88M320 76c-18 20-18 68 0 88M320 76c18 20 18 68 0 88" stroke="{NAVY2}" stroke-width="4" fill="none"/>
<path d="M300 60l10-26 10 26" fill="{GOLD}"/>''', "#eef3fb")
print("audience pictures written")
