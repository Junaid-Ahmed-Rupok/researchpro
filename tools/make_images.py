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
