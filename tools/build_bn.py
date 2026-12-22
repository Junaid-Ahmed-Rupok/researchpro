"""Makes the Bangla (BN) copy of the site in bn/ from the English pages.

Every English text, alt text and placeholder is looked up in tools/bn_strings.json.
To change a Bangla line, edit that file and run tools/build.py again.
Text with no Bangla entry stays in English and is listed when the script runs.
"""
import glob, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BN = json.load(open(os.path.join(ROOT, "tools", "bn_strings.json"), encoding="utf-8"))
DIGITS = str.maketrans("0123456789", "০১২৩৪৫৬৭৮৯")
missing = set()

def tr(text, digits=True):
    core = html.unescape(text).strip()
    if not core or not re.search("[A-Za-z0-9]", core):
        return text
    lead = text[: len(text) - len(text.lstrip())]
    trail = text[len(text.rstrip()):]
    if core in BN:
        out = BN[core]
    else:
        if re.search("[A-Za-z]", core) and core not in ("EN", "BN", "Rese", "ArchPro", "ReseArchPro", "GitHub", "LinkedIn"):
            missing.add(core)
        out = core
    if digits:
        out = out.translate(DIGITS)
    return lead + html.escape(out, quote=False) + trail

def convert(src, name):
    parts = re.split(r"(<script.*?</script>|<style.*?</style>|<svg.*?</svg>|<[^>]+>)", src, flags=re.S)
    out = []
    for p in parts:
        if p.startswith("<"):
            if not (p.startswith("<script") or p.startswith("<style") or p.startswith("<svg")):
                def attr(m):
                    return f'{m.group(1)}="{html.escape(BN.get(html.unescape(m.group(2)).strip(), html.unescape(m.group(2))), quote=True)}"'
                p = re.sub(r'\b(alt|placeholder|aria-label)="([^"]*)"', attr, p)
                if p.startswith("<meta") and ('name="description"' in p or 'property="og:' in p):
                    p = re.sub(r'\b(content)="([^"]*)"', attr, p)
            out.append(p)
        else:
            out.append(tr(p))
    s = "".join(out)
    s = s.replace('<html lang="en"', '<html lang="bn"')
    s = re.sub(r'assets/research-path\.svg(\?v=\w+)?', 'assets/research-path-bn.svg', s)
    s = re.sub(r'(rel="canonical" href|property="og:url" content)="(https://[^"]*/researchpro/)', r'\1="\2bn/', s)
    s = re.sub(r'(src|href|content)="assets/', r'\1="../assets/', s)
    s = s.replace(f'<a href="{name}" lang="en" aria-current="true">EN</a><a href="bn/{name}" lang="bn">BN</a>',
                  f'<a href="../{name}" lang="en">EN</a><a href="{name}" lang="bn" aria-current="true">BN</a>')
    return s

os.makedirs(os.path.join(ROOT, "bn"), exist_ok=True)
for f in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
    name = os.path.basename(f)
    if name == "404.html":
        continue
    with open(os.path.join(ROOT, "bn", name), "w", encoding="utf-8") as fh:
        fh.write(convert(open(f, encoding="utf-8").read(), name))
print("Built Bangla pages in", os.path.join(ROOT, "bn"))
if missing:
    print("No Bangla yet for:", sorted(missing))

# The 404 page has no Bangla copy, so its BN link goes to the Bangla home page.
p404 = os.path.join(ROOT, "404.html")
if os.path.exists(p404):
    t = open(p404, encoding="utf-8").read().replace('href="bn/404.html"', 'href="bn/index.html"')
    open(p404, "w", encoding="utf-8").write(t)
