"""Builds the ReseArchPro static site. Run: python3 tools/build.py (from the repo root).
Edit the settings and page text below, then run again. Output: the .html files in the repo root."""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------------- Settings you can change ----------------
WHATSAPP = "8801718200525"            # digits only, with country code
WHATSAPP_SHOWN = "+880 1718-200525"
FACEBOOK = "https://www.facebook.com/profile.php?id=61597562558855"
MESSENGER = "https://m.me/61597562558855"
BOOKING_URL = ""   # optional: paste a Google Calendar booking page or Calendly link here to show a "Pick a time" button
EMAIL = "junaidahmedrupok@gmail.com"         # optional: a contact email to show in the footer
# Prices (edit here, then run this script)
THESIS_TIERS = [  # level, price for students in Bangladesh
    ("Undergraduate thesis", "20,000 to 30,000 BDT"),
    ("MS (Master of Science) thesis", "40,000 to 50,000 BDT"),
    ("PhD (Doctor of Philosophy) thesis", "Negotiable"),
]
INTL_THESIS_PRICE = "Ask for a quote"     # international thesis price
RESEARCH_PRICE_BD = "40,000 to 50,000 BDT"
RESEARCH_PRICE_INTL = "2,000 to 3,000 USD"
# ---------------------------------------------------------

WA_ICON = ('<svg viewBox="0 0 448 512" aria-hidden="true" fill="currentColor"><path d="M380.9 97.1c-41.9-42-97.7-65.1-157-65.1-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480 117.7 449.1c32.4 17.7 68.9 27 106.1 27l.1 0c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3 18.6-68.1-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1s56.2 81.2 56.1 130.5c0 101.8-84.9 184.6-186.6 184.6zM325.1 300.5c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8s-14.3 18-17.6 21.8c-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7s-12.5-30.1-17.1-41.2c-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2s-9.7 1.4-14.8 6.9c-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4s4.6-24.1 3.2-26.4c-1.3-2.5-5-3.9-10.5-6.6z"/></svg>')

# Brand logos (Font Awesome Free brands and Simple Icons), shown beside each name
def brand(name):
    src = "assets/icon-180.png" if name == "researchpro" else f"assets/brands/{name}.svg"
    return f'<span class="blogo blogo-{name}"><img src="{src}" alt="" width="16" height="16"></span>'

FOOTER_TEXT = {
    "common": "Mentoring for theses, papers and study abroad.",
    "bd": "Mentoring for theses, papers and study abroad.",
    "intl": "Mentoring for theses and papers, worldwide.",
}
FOOTER_LINKS = {
    "common": [("index.html", "Home"), ("local.html", "Students in Bangladesh"), ("international.html", "International students"), ("book.html", "Book a free call"), ("resources.html", "Free resources"), ("faq.html", "FAQ"), ("about.html", "About us")],
    "bd": [("local.html", "Services in Bangladesh"), ("thesis.html", "Thesis Mentoring"), ("research.html", "Research Paper Mentoring"), ("higher-studies.html", "Higher Studies Service"), ("book.html", "Book a free call"), ("resources.html", "Free resources"), ("about.html", "About us")],
    "intl": [("international.html", "International services"), ("intl-thesis.html", "Thesis Mentoring"), ("intl-research.html", "Research Paper Mentoring"), ("book.html", "Book a free call"), ("faq.html", "FAQ"), ("about.html", "About us")],
}
def footer_links(section):
    return "\n          ".join(f'<li><a href="{h}">{t}</a></li>' for h, t in FOOTER_LINKS[section])

def wa(text):
    from urllib.parse import quote
    return f"https://wa.me/{WHATSAPP}?text={quote(text)}"

NAV = [
    ("index.html", "Home"),
    ("local.html", "Bangladesh"),
    ("international.html", "International"),
    ("resources.html", "Resources"),
    ("faq.html", "FAQ"),
    ("about.html", "About us"),
]

import hashlib
def _ver(name):
    return hashlib.md5(open(os.path.join(ROOT, "assets", name), "rb").read()).hexdigest()[:8]
CSS_V, JS_V = _ver("style.css"), _ver("site.js")
CHAT_V = _ver("chat.js")
SCENES_V, GLOBE_V, LAND_V = _ver("scenes.js"), _ver("globe.js"), _ver("land.js")
# Title scene for each page. Every page has its own; don't use one twice.
# "wide" scenes fill the title area, the others sit beside the text.
HERO_SCENES = {
    "local.html": "rivers", "international.html": "silkflags", "resources.html": "aurora",
    "contact.html": "voice", "book.html": "clock15", "thesis.html": "pendulums", "intl-thesis.html": "stairs",
    "research.html": "rosette", "intl-research.html": "tunnel", "higher-studies.html": "road", "services.html": "fork",
}
WIDE_SCENES = ("rivers", "aurora")
CARD_SCENES = {"thesis": "thesis", "research": "research", "higher-studies": "balloons", "thesis-intl": "lighthouse", "research-intl": "observatory"}
def scene_scripts(filename):
    if filename == "index.html":
        files = [("scenes.js", SCENES_V), ("land.js", LAND_V), ("globe.js", GLOBE_V)]
    elif filename in HERO_SCENES or filename in ("about.html", "faq.html"):
        files = [("scenes.js", SCENES_V)]
    else:
        files = []
    return "".join(f'\n<script src="assets/{f}?v={v}" defer></script>' for f, v in files)

# The question at the foot of each page, answered on the page it links to
NEXT = {
    "index.html": ("How do you spot a funded PhD?", "resources.html", "Free resources"),
    "local.html": ("What happens at each stage of a thesis?", "thesis.html", "Thesis Mentoring"),
    "thesis.html": ("How does an idea become a paper?", "research.html", "Research Paper Mentoring"),
    "research.html": ("What does a full application need?", "higher-studies.html", "Higher Studies Service"),
    "higher-studies.html": ("How do you spot a funded PhD?", "resources.html", "Free resources"),
    "international.html": ("What happens at each stage of a thesis?", "intl-thesis.html", "Thesis Mentoring"),
    "intl-thesis.html": ("How does an idea become a paper?", "intl-research.html", "Research Paper Mentoring"),
    "intl-research.html": ("Who will be mentoring you?", "about.html", "About us"),
    "resources.html": ("Who will be mentoring you?", "about.html", "About us"),
    "about.html": ("What do students ask first?", "faq.html", "FAQ"),
    "faq.html": ("What happens in the free call?", "book.html", "Book a free call"),
    "contact.html": ("What do students ask first?", "faq.html", "FAQ"),
    "book.html": ("What can you read before the call?", "resources.html", "Free resources"),
}
def next_page(filename):
    if filename not in NEXT:
        return ""
    q, href, label = NEXT[filename]
    trail = "".join(f'<li><a class="trail-a" href="{h}">{l}</a></li>' for h, l in NAV + [("book.html", "Free call")])
    return f"""
<section class="next-page">
  <div class="container">
    <a class="next-link" href="{href}"><span class="next-label"><span>Next</span> · <span>{label}</span></span><span class="next-q">{q}</span><span class="next-arrow" aria-hidden="true"></span></a>
    <ul class="trail" aria-label="Pages you have seen">{trail}</ul>
  </div>
</section>"""

SUN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5"/></svg>'
MOON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>'
# Visitor counter (GoatCounter: free, no cookies). Put the code chosen at goatcounter.com between the quotes to turn it on.
GOATCOUNTER_CODE = ""
SITE = "https://junaid-ahmed-rupok.github.io/researchpro/"
def counter():
    if not GOATCOUNTER_CODE:
        return ""
    return f'<script data-goatcounter="https://{GOATCOUNTER_CODE}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n'

_SECTION = ["common"]
def set_section(name):
    _SECTION[0] = name

def page(filename, title, description, body):
    section = _SECTION[0]
    nav_items = []
    for href, label in NAV:
        cur = ' aria-current="page"' if href == filename else ""
        nav_items.append(f'<li><a href="{href}"{cur}>{label}</a></li>')
    cta_cur = ' aria-current="page"' if filename == "book.html" else ""
    nav_items.append(f'<li><a class="nav-cta" href="book.html"{cta_cur}>Book a free call</a></li>')
    email_line = f'<li><a href="mailto:{EMAIL}">{brand("gmail")}{EMAIL}</a></li>' if EMAIL else ""
    full_title = title if filename == "index.html" else f"{title} | ReseArchPro"
    url = "" if filename == "index.html" else filename
    alternates = "" if filename == "404.html" else f'\n<link rel="alternate" hreflang="en" href="{SITE}{url}">\n<link rel="alternate" hreflang="bn" href="{SITE}bn/{url}">'
    html = f"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{full_title}</title>
<meta name="description" content="{description}">
<meta property="og:title" content="{full_title}">
<meta property="og:description" content="{description}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ReseArchPro">
<meta property="og:url" content="{SITE}{url}">
<meta property="og:image" content="{SITE}assets/og-image.jpg?v={_ver('og-image.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{SITE}{url}">{alternates}
<meta name="theme-color" content="#fbf7ee">
<script>try{{if(localStorage.getItem("rp-theme")==="dark"){{document.documentElement.removeAttribute("data-theme");document.querySelector('meta[name="theme-color"]').content="#171614"}}}}catch(e){{}}</script>
<link rel="icon" type="image/png" sizes="32x32" href="assets/favicon-32.png?v={_ver('favicon-32.png')}">
<link rel="apple-touch-icon" href="assets/icon-180.png?v={_ver('icon-180.png')}">
<link rel="preload" href="assets/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css?v={CSS_V}">
</head>
<body class="page-{filename[:-5]}" data-section="{section}">
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-row">
    <a class="brand" href="index.html" aria-label="ReseArchPro home">
      <img src="assets/icon-180.png?v={_ver('icon-180.png')}" alt="" width="40" height="40">
      <span>ReseArch<span class="brand-pro">Pro</span></span>
    </a>
    <div class="lang-switch" role="group" aria-label="Language"><a href="{filename}" lang="en" aria-current="true">EN</a><a href="bn/{filename}" lang="bn">BN</a></div>
    <button class="theme-toggle" type="button" aria-label="Switch between dark and light mode"><span class="t-sun">{SUN}</span><span class="t-moon">{MOON}</span></button>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menu</button>
    <nav class="main-nav" id="main-nav" aria-label="Main">
      <ul>
        {''.join(nav_items)}
      </ul>
    </nav>
  </div>
</header>
<main id="main">
{body}{next_page(filename)}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <h4 class="footer-brand">{brand("researchpro")}ReseArchPro</h4>
        <p>{FOOTER_TEXT[section]}</p>
        <p class="mb-0">Not a visa agent. No guarantee of admission, funding, publication or a visa.</p>
      </div>
      <div>
        <h4>Pages</h4>
        <ul>
          {footer_links(section)}
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul class="footer-contact">
          <li><a href="contact.html">{brand("researchpro")}Contact</a></li>
          <li><a href="https://wa.me/{WHATSAPP}" target="_blank" rel="noopener" aria-label="WhatsApp {WHATSAPP_SHOWN}">{brand("whatsapp")}{WHATSAPP_SHOWN}</a></li>
          <li><a href="{MESSENGER}" target="_blank" rel="noopener">{brand("messenger")}Messenger</a></li>
          <li><a href="{FACEBOOK}" target="_blank" rel="noopener">{brand("facebook")}Facebook</a></li>
          {email_line}
        </ul>
      </div>
    </div>
    <div class="footer-bottom">&copy; <span id="year">2026</span> All rights reserved by ReseArchPro, Dhaka, Bangladesh.</div>
  </div>
</footer>
<a class="float-wa" href="{wa('Hi ReseArchPro team, I found your website and I would like to know more.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">{WA_ICON}<span>WhatsApp</span></a>
<script src="assets/site.js?v={JS_V}"></script>
<script src="assets/chat.js?v={CHAT_V}" defer></script>{scene_scripts(filename)}
{counter()}</body>
</html>
"""
    # Button wording in the visitor's own voice, and a reassurance line under every closing call to action
    # Inner pages: an eyebrow above the hero title and trust chips under the hero text
    EYEBROWS = {"local.html": "Three services", "thesis.html": "Students in Bangladesh", "research.html": "Students in Bangladesh",
                "higher-studies.html": "Students in Bangladesh", "international.html": "Two services",
                "intl-thesis.html": "International students", "intl-research.html": "International students", "book.html": "Free first call",
                "contact.html": "Get in touch", "resources.html": "Free guides", "services.html": "Our services",
                "404.html": "Page not found"}
    PARENT = {"thesis.html": "local.html", "research.html": "local.html", "higher-studies.html": "local.html", "intl-thesis.html": "international.html", "intl-research.html": "international.html"}
    if filename in EYEBROWS and '<section class="page-hero' in html:
        html = re.sub(r'(<section class="page-hero[^"]*">(?:(?!</section>).)*?)(<h1)',
                      lambda m: m.group(1) + (f'<a class="hero-eyebrow back" href="{PARENT[filename]}">{EYEBROWS[filename]}</a>' if filename in PARENT else f'<p class="hero-eyebrow">{EYEBROWS[filename]}</p>') + '\n    ' + m.group(2), html, count=1, flags=re.S)
    html = re.sub(r'(<a class="btn btn-gold" href="book\.html[^"]*">)Book a free call(</a>)', r'\1Book my free call\2', html)
    html = re.sub(r'(<section class="cta-band[^"]*">.*?)(\n  </div>\n</section>)',
                  lambda m: m.group(1) + '\n    <p class="reassure">Free · 15 minutes · No obligation</p>' + m.group(2), html, flags=re.S)
    if filename in HERO_SCENES:
        sc = HERO_SCENES[filename]
        kind = "hero-wave" if sc in WIDE_SCENES else "hero-spot"
        html = re.sub(r'<section class="(page-hero[^"]*)">', lambda m: f'<section class="{m.group(1).strip()} {kind}">\n  <canvas data-scene="{sc}" aria-hidden="true"></canvas>', html, count=1)
    with open(os.path.join(ROOT, filename), "w", encoding="utf-8") as f:
        f.write(html)

RSTEPS = [
    ("Topic", "টপিক বাছাই", "Choose one that fits your interests and time."),
    ("Research gap", "রিসার্চ গ্যাপ", "You read key papers. We help you find the gap."),
    ("Methodology", "মেথডলজি", "You design it. We check it fits your question."),
    ("Experiments and data", "এক্সপেরিমেন্ট ও ডেটা", "You run them. We help you plan and debug."),
    ("Results analysis", "রেজাল্ট বিশ্লেষণ", "We advise on statistics and figures."),
    ("Paper writing", "পেপার লেখা", "You write. We give feedback on each section."),
    ("Reviewer responses", "রিভিউয়ারের জবাব", "We review your replies before you send them."),
]
FIELDS = [
    ("theorems.jpg", "Mathematics", "Proofs, theorems and applied maths"),
    ("spherical.jpg", "Physics", "Fields, electromagnetism and modelling"),
    ("spacetime.jpg", "Theoretical physics", "Gravity, relativity and simulation"),
    ("spacecraft.jpg", "Astronomy and space", "Orbits, data and space science"),
    ("landscape.png", "Optimisation and machine learning", "Models, training and evaluation"),
    ("network.svg", "Artificial intelligence", "Deep learning, fairness and reliable AI (Artificial Intelligence)"),
    ("lab.svg", "Lab sciences", "Experimental design and data analysis"),
    ("reader.svg", "Literature review", "Reading, comparing and finding the gap"),
]

THESIS_IMAGES = {
    "Topic": ("step-topic.svg", "Choosing a topic from several research areas"),
    "Proposal": ("step-proposal.svg", "Thesis proposal checklist"),
    "Literature review": ("step-books.svg", "Stack of books and a paper"),
    "Methodology": ("theorems.jpg", "Stokes', divergence and Green's theorems"),
    "Experiments and data": ("step-scatter.png", "Scatter plot with a fitted line"),
    "Results analysis": ("step-bars.png", "Bar chart with error bars"),
    "Writing the chapters": ("step-thesis.svg", "Bound thesis"),
}
RESEARCH_IMAGES = {
    "Topic": ("step-idea.svg", "Light bulb"),
    "Research gap": ("step-venn.png", "Overlapping research areas with a gap"),
    "Methodology": ("step-flow.svg", "Method flowchart"),
    "Experiments and data": ("step-heatmap.png", "Confusion matrix"),
    "Results analysis": ("step-roc.png", "ROC (receiver operating characteristic) curves"),
    "Paper writing": ("step-paper.svg", "Two-column research paper"),
    "Reviewer responses": ("step-review.svg", "Reviewer comment and reply"),
}

def step_items(steps, images):
    out = []
    for t, bn, d in steps:
        img = images.get(t)
        img_html = f'<img class="step-img" src="assets/{img[0]}" alt="{img[1]}" loading="lazy">' if img else ""
        out.append(f'<li>{img_html}<h3>{t}</h3><p class="bn-inline">{bn}</p><p>{d}</p></li>')
    return "".join(out)

def rsteps_list():
    return step_items(RSTEPS, RESEARCH_IMAGES)

def fields_grid():
    return "".join(f'''<figure class="field-card"><img src="assets/{img}" alt="{t} illustration" loading="lazy"><figcaption><strong>{t}</strong><span>{d}</span></figcaption></figure>''' for img, t, d in FIELDS)

# ---------------- Prices (launch prices, edit freely) ----------------
SERVICES = [
    # id, name, price, unit, points, badge
    ("free-call", "Free 15-minute call", "Free", "", [
        "We look at your profile together",
        "You leave with a plan for your next steps",
        "Online, on WhatsApp or a video call"], ""),
    ("shortlist", "University Shortlisting", "2,500", "BDT", [
        "10 funded programs that match your profile",
        "Matching professors at each program",
        "Deadlines, fees and test needs in one sheet"], ""),
    ("outreach", "Professor Emailing", "8,000", "BDT", [
        "20 highly tailored emails to professors",
        "Each one written around the professor's recent work",
        "A follow-up plan for replies"], ""),
    ("cv", "CV Making", "2,500", "BDT", [
        "A research-focused academic CV (Curriculum Vitae)",
        "Europass CV for Europe: 2,500 BDT more",
        "One round of changes"], ""),
    ("sop", "SOP Mentoring", "5,000", "BDT, first university", [
        "You write your SOP (Statement of Purpose), and we help you plan it",
        "Feedback on fit with the program and its professors",
        "Each extra university: 1,500 BDT"], "Recommended"),
    ("lor", "LOR Drafting", "1,500", "BDT per letter", [
        "A draft LOR (Letter of Recommendation) for each referee",
        "Based on your work with that referee",
        "Your referee edits, finalises and signs it"], ""),
    ("application", "Application Completion", "2,000", "BDT per university", [
        "We fill in the online application with you",
        "Documents uploaded and checked",
        "You review everything and press submit"], ""),
    ("complete", "Complete Package", "40,000", "BDT, in three parts", [
        "Shortlisting, 20 professor emails and application completion",
        "CV, SOP mentoring for up to 5 universities and 3 LOR drafts",
        "Any destination; Europass CV included for Europe"], "All in one"),
]

def price_cards(limit=None):
    cards = []
    for sid, name, price, unit, points, badge in SERVICES[:limit] if limit else SERVICES:
        feat = " featured" if badge else ""
        badge_html = f'<span class="badge">{badge}</span>' if badge else ""
        pts = "".join(f"<li>{p}</li>" for p in points)
        unit_html = f" <small>{unit}</small>" if unit else ""
        btn_label = "Book your free call" if sid == "free-call" else "Ask about this"
        cards.append(f"""<article class="card price-card{feat}">
  {badge_html}<h3>{name}</h3>
  <div class="price">{price}{unit_html}</div>
  <ul>{pts}</ul>
  <a class="btn btn-navy" href="book.html?service={sid}">{btn_label}</a>
</article>""")
    return "\n".join(cards)

LOCAL_PACKAGES = [
    # id, name, bangla, price, unit, image, link, points
    ("thesis", "Thesis Mentoring", "থিসিস মেন্টরিং", "From 20,000", "BDT", "reader.svg", "thesis.html", [
        "Undergraduate: 20,000 to 30,000 BDT", "MS (Master of Science): 40,000 to 50,000 BDT", "PhD (Doctor of Philosophy): negotiable"]),
    ("research", "Research Paper Mentoring", "রিসার্চ পেপার মেন্টরিং", "40,000 to 50,000", "BDT", "lab.svg", "research.html", [
        "From literature review to submission", "Price depends on the project", "Help with answering reviewers"]),
    ("higher-studies", "Higher Studies Service", "উচ্চশিক্ষা সার্ভিস", "40,000", "BDT, complete package", "pkg-usa.svg", "higher-studies.html", [
        "USA, Europe, Canada, Australia, New Zealand", "From shortlisting to applications", "Single services from 1,500 BDT"]),
]
INTL_PACKAGES = [
    ("thesis-intl", "Thesis Mentoring", "", INTL_THESIS_PRICE, "", "intl-thesis.svg", "intl-thesis.html", [
        "Undergraduate, MS (Master of Science) and PhD (Doctor of Philosophy) theses", "Feedback from topic to final chapter", "Online, in English"]),
    ("research-intl", "Research Paper Mentoring", "", "2,000 to 3,000", "USD", "intl-research.svg", "intl-research.html", [
        "From literature review to submission", "Price depends on the project", "Help with answering reviewers"]),
]

def package_cards(packages, images=True):
    out = []
    for pid, name, bn, price, unit, img, link, pts in packages:
        unit_html = f" <small>{unit}</small>" if unit else ""
        li = "".join(f"<li>{x}</li>" for x in pts)
        kind = CARD_SCENES[pid]
        img_html = f'<div class="scene scene-{kind}" aria-hidden="true"><canvas data-scene="{kind}"></canvas></div>' if images else ""
        out.append(f"""<article class="card package-card">
  {img_html}
  <div class="package-body">
    {f'<p class="bn-inline">{bn}</p>' if bn else ''}
    <h3>{name}</h3>
    <div class="price">{price}{unit_html}</div>
    <ul>{li}</ul>
    <div class="btn-row"><a class="btn btn-navy" href="{link}">See the service</a><a class="btn btn-light" href="book.html?service={pid}">Book a free call</a></div>
  </div>
</article>""")
    return "\n".join(out)

def service_options():
    opts = [("free-call", "Free 15-minute call"), ("thesis", "Thesis Mentoring"), ("research", "Research Paper Mentoring"), ("higher-studies", "Higher Studies Service")]
    opts += [(sid, "Higher studies: " + name) for sid, name, *_ in SERVICES if sid != "free-call"]
    opts += [("thesis-intl", "International: Thesis Mentoring"), ("research-intl", "International: Research Paper Mentoring")]
    return "\n".join(f'<option value="{v}">{t}</option>' for v, t in opts)

booking_btn = (f'<a class="btn btn-gold" href="{BOOKING_URL}" target="_blank" rel="noopener">Pick a time on our calendar</a>'
               if BOOKING_URL else "")

# ---------------- Founder's own admission results (from his letters) ----------------
# flag, university, program, result, highlight
OFFERS = [
    ("us", "University of Colorado Colorado Springs", "PhD (Doctor of Philosophy), Electrical Engineering", "Admitted", True),
    ("us", "Southern Illinois University Carbondale", "PhD (Doctor of Philosophy), Computer Science", "Admitted", True),
    ("us", "University of Virginia", "Master of Engineering, Systems Engineering", "Offer", False),
    ("us", "Northeastern University, Boston", "Master of Science, Data Science", "Offer", False),
    ("us", "Clarkson University", "Master of Science, Electrical and Computer Engineering", "Offer with 46% tuition scholarship", True),
    ("us", "Southern Illinois University Edwardsville", "Master of Science, Environmental Sciences", "Program approved, with tuition award", True),
    ("gb", "University of Kent", "Master of Science, Data Science", "Conditional offer", False),
    ("gb", "University of Kent", "Master of Science, Artificial Intelligence", "Conditional offer", False),
    ("gb", "University of Wolverhampton", "Master of Science, Cyber Security", "Conditional offer", False),
]
offers_html = "".join(
    f'<li class="offer{" offer-top" if hot else ""}"><img src="assets/flags/{fl}.svg" alt="{"USA" if fl == "us" else "United Kingdom"}" width="34" height="34" loading="lazy">'
    f'<div><h4>{u}</h4><p>{prog}</p><span class="offer-tag">{res}</span></div></li>' for fl, u, prog, res, hot in OFFERS)

# ---------------- Home ----------------
page("index.html", "ReseArchPro | Thesis, research paper and higher studies mentoring",
     "ReseArchPro: thesis and research paper guidance for students in Bangladesh and worldwide, and higher studies mentoring for the USA, Europe, Canada, Australia and New Zealand.",
f"""
<section class="hero home-hero">
  <canvas data-scene="vortex" aria-hidden="true"></canvas>
  <div class="container">
    <div>
      <h1>Your research and <span class="gold">study-abroad team</span></h1>
      <p class="bn">আমেরিকায় ফুল ফান্ডেড পিএইচডি বা এমএস করতে চান?</p>
      <p class="bn-sub">একটি ফ্রি ১৫ মিনিটের কলে আপনার প্রোফাইল দেখে পরবর্তী ধাপের পরিকল্পনা করে দেব।</p>
      <p class="lead">One-to-one mentoring for your thesis, research paper or study-abroad plan.</p>
      <div class="btn-row">
        <a class="btn btn-gold" href="book.html">Book a free 15-minute call</a>
        <a class="btn btn-outline" href="#paths">Choose your path</a>
      </div>
      <p class="record">Junaid Ahmed's research record</p>
      <ul class="trust">
        <li><strong>11</strong> refereed conference papers</li>
        <li><strong>2</strong> best paper awards</li>
        <li>Mentoring since <strong>2019</strong></li>
      </ul>
    </div>
  </div>
</section>


<section class="soft home-paths" id="paths">
  <div class="container">
    <p class="eyebrow">01 · Choose your path</p>
    <h2>Where are you studying from?</h2>
    <p class="section-intro">Choose your group to see services and prices.</p>
    <div class="audience-grid">
      <a class="card audience" href="local.html">
        <div class="scene scene-river" aria-hidden="true"><canvas data-scene="river"></canvas></div>
        <div class="audience-body">
          <p class="bn-inline">বাংলাদেশের শিক্ষার্থীদের জন্য</p>
          <h3>Students in Bangladesh</h3>
          <ul><li>Thesis Mentoring</li><li>Research Paper Mentoring</li><li>Higher Studies Service</li></ul>
          <span class="btn btn-navy">See services</span>
        </div>
      </a>
      <a class="card audience" href="international.html">
        <div class="scene orbit" aria-hidden="true"><canvas></canvas><img src="assets/flags/us.svg" alt="" width="46" height="46"><img src="assets/flags/eu.svg" alt="" width="46" height="46"><img src="assets/flags/ca.svg" alt="" width="46" height="46"><img src="assets/flags/au.svg" alt="" width="46" height="46"><img src="assets/flags/nz.svg" alt="" width="46" height="46"></div>
        <div class="audience-body">
          <p class="bn-inline">&nbsp;</p>
          <h3>International students</h3>
          <ul><li>Thesis Mentoring</li><li>Research Paper Mentoring</li><li>Online, one to one, in English</li></ul>
          <ul class="orbit-names"><li>USA</li><li>Europe</li><li>Canada</li><li>Australia</li><li>New Zealand</li></ul>
          <span class="btn btn-navy">See services</span>
        </div>
      </a>
    </div>
  </div>
</section>

<section class="research-band">
  <div class="container">
    <div class="research-head">
      <div>
        <p class="bn-dark">রিসার্চ মানেই কি শুধু কষ্ট আর অনিশ্চয়তা? একা লড়ার দরকার নেই।</p>
        <p class="eyebrow">02 · Research, step by step</p>
        <h2>From literature review to a paper ready to submit</h2>
        <p class="section-intro">You do the work. We guide you and give feedback at every step.</p>
      </div>
      <div class="research-price card">
        <span class="badge">For thesis and research papers</span>
        <p>From topic to reviewer replies.</p>
        <div class="btn-row"><a class="btn btn-gold" href="research.html">Research Paper Mentoring</a><a class="btn btn-light" href="thesis.html">Thesis Mentoring</a></div>
      </div>
    </div>
    <ol class="light-path"><li><b>1</b><span>Topic</span></li><li><b>2</b><span>Research gap</span></li><li><b>3</b><span>Methodology</span></li><li><b>4</b><span>Experiments</span></li><li><b>5</b><span>Analysis</span></li><li><b>6</b><span>Writing</span></li><li><b>7</b><span>Reviewers</span></li></ol>
  </div>
</section>
<section class="navy-band">
  <div class="container why-grid">
    <div>
    <p class="eyebrow">03 · Why us</p>
    <h2>Why work with us</h2>
    <p class="section-intro">Led by Junaid Ahmed, a machine learning researcher, and Arafat Ashrafi Talha, a cyber security engineer.</p>
    <p class="record">Junaid Ahmed's research record</p>
    <p class="proof">Papers accepted in IEEE (Institute of Electrical and Electronics Engineers) and Springer conference proceedings</p>
    <div class="stats">
      <div class="stat"><strong>11</strong><span>refereed conference papers</span></div>
      <div class="stat"><strong>2</strong><span>best paper awards</span></div>
      <div class="stat"><strong>1</strong><span>journal article</span></div>
      <div class="stat"><strong>2019</strong><span>mentoring since</span></div>
    </div>
    <p class="muted" style="margin-top:18px">Junaid holds a B.Sc. (Bachelor of Science) in Computer Science and Engineering from RUET (Rajshahi University of Engineering &amp; Technology) and is a Research Assistant at CAIR (Center for Artificial Intelligence and Robotics), Southeast University, Dhaka. <a href="about.html">More about us</a>.</p>
      </div>
    <div class="why-live" aria-hidden="true"><canvas data-scene="landscape"></canvas></div>
  </div>
  <div class="container offers">
    <h3>Our admission success</h3>
    <p class="offers-intro"><strong>{len(OFFERS)}</strong> graduate programs at <strong>{len({o[1] for o in OFFERS})}</strong> universities in the USA and the UK have said yes.</p>
    <ul class="offer-grid">{offers_html}</ul>
    <p class="offers-note">Results from Junaid Ahmed's own applications. Some offers still need final documents, and your result may differ.</p>
  </div>
</section>


<section class="home-how">
  <div class="container">
    <p class="eyebrow">04 · How it works</p>
    <h2>Four simple steps</h2>
    <ol class="steps steps-flow">
      <li><h3>Book a free call</h3><p>Message us or use the form.</p></li>
      <li><h3>Get a plan</h3><p>We review your profile together.</p></li>
      <li><h3>Agree the scope</h3><p>Services and price, in writing.</p></li>
      <li><h3>Work together</h3><p>Online meetings, with feedback at each step.</p></li>
    </ol>
  </div>
</section>

<section class="soft">
  <div class="container grid grid-2">
    <div>
      <p class="eyebrow">05 · Is this for you?</p>
      <h2>Is this for you?</h2>
      <ul class="list-check">
        <li>You're a final-year student or graduate.</li>
        <li>You're stuck on a thesis or paper.</li>
        <li>You want a funded master's or PhD abroad.</li>
        <li>Professors aren't replying to you.</li>
        <li>Your SOP feels generic.</li>
      </ul>
    </div>
    <div class="card offer-card">
      <span class="badge">Launch offer</span>
      <h3>Launch prices for our first 10 students</h3>
      <p>Higher studies services start at 1,500 BDT, and the first call is always free.</p>
      <a class="btn btn-gold" href="higher-studies.html">See the prices</a>
    </div>
  </div>
</section>

<section class="gold-band">
  <div class="container guides">
    <div>
      <h2>Free guides to start with</h2>
      <p class="section-intro">Funded PhDs, SOP mistakes, timeline and funding words.</p>
    </div>
    <a class="btn btn-navy" href="resources.html">Read the free guides</a>
  </div>
</section>

<section>
  <div class="container">
    <div class="note-navy"><strong>An honest note.</strong> We can't guarantee admission, funding, publication or a visa. No one can.</div>
  </div>
</section>

<section class="cta-band home-cta">
  <canvas data-scene="drift" aria-hidden="true"></canvas>
  <div class="container">
    <h2>Start with a free 15-minute call</h2>
    <p class="bn-light">আজই ফ্রি ১৫ মিনিটের কল বুক করুন</p>
    <p>Tell us your goal. We'll suggest your next steps.</p>
    <div class="btn-row">
      <a class="btn btn-gold" href="book.html">Book a free call</a>
      <a class="btn btn-wa" href="{wa('Hi ReseArchPro team, I would like to book a free 15-minute call.')}" target="_blank" rel="noopener">{WA_ICON} Message on WhatsApp</a>
    </div>
  </div>
</section>
""")



# ---------------- Bangladesh (local) ----------------
set_section("bd")
page("local.html", "Students in Bangladesh",
     "ReseArchPro services for students in Bangladesh: Thesis Mentoring, Research Paper Mentoring and Higher Studies Service for the USA, Europe, Canada, Australia and New Zealand.",
f"""
<section class="page-hero">
  <div class="container">
    <p class="bn">বাংলাদেশের শিক্ষার্থীদের জন্য তিনটি সার্ভিস</p>
    <h1>Services for students in Bangladesh</h1>
    <p>Prices in BDT (Bangladeshi taka). Pay by bKash or Nagad.</p>
  </div>
</section>
<section>
  <div class="container">
    <div class="package-grid">
{package_cards(LOCAL_PACKAGES)}
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Not sure which service fits?</h2>
    <p class="bn-light">আজই ফ্রি ১৫ মিনিটের কল বুক করুন</p>
    <a class="btn btn-gold" href="book.html">Book a free call</a>
  </div>
</section>
""")

# ---------------- International ----------------
set_section("intl")
page("international.html", "International students",
     "ReseArchPro for international students: thesis and research paper guidance, online and one to one.",
f"""
<section class="page-hero">
  <div class="container">
    <h1>Services for international students</h1>
    <p>Online thesis and paper mentoring. Prices in USD.</p>
  </div>
</section>
<section>
  <div class="container">
    <div class="package-grid package-grid-2">
{package_cards(INTL_PACKAGES)}
    </div>
    <p class="muted" style="margin-top:20px">Sessions are on WhatsApp or video call. Message us to arrange payment.</p>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Start with a free 15-minute call</h2>
    <p>Tell us about your thesis or paper and we'll suggest a plan.</p>
    <a class="btn btn-gold" href="book.html?service=research-intl">Book a free call</a>
  </div>
</section>
""")

# ---------------- Research ----------------
def research_page(fname, intl):
    svc = "research-intl" if intl else "research"
    page(fname, "Research Paper Mentoring",
     "ReseArchPro research paper mentoring: guidance and feedback on your topic, literature review, methodology, experiments, writing and replies to reviewers.",
f"""
<section class="page-hero">
  <div class="container">
    <p class="bn">রিসার্চ মানেই কি শুধু কষ্ট আর অনিশ্চয়তা?</p>
    <h1>{"Research Paper Mentoring"}: from literature review to submission</h1>
    <p>You write the paper. We mentor you at every step.</p>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-gold" href="book.html?service={svc}">Book a free call</a>
      <a class="btn btn-outline" href="{wa('Hi ReseArchPro team, I would like research paper guidance.')}" target="_blank" rel="noopener">{WA_ICON} Ask on WhatsApp</a>
    </div>
  </div>
</section>
<section>
  <div class="container">
    <h2>Seven steps, with you at every one</h2>
    <p class="section-intro">From first idea to reviewer replies.</p>
    <ol class="steps steps-research {'steps-num steps-num-b' if intl else 'steps-img'}">{step_items(RSTEPS, {} if intl else RESEARCH_IMAGES)}</ol>
  </div>
</section>
<section>
  <div class="container grid grid-2">
    <div>
      <h2>What's included</h2>
      <ul class="list-check">
        <li>Topic and literature review guidance</li>
        <li>Research gap and question</li>
        <li>Method and experiment advice</li>
        <li>Dataset advice and code review</li>
        <li>Statistics and figures advice</li>
        <li>Feedback on every section</li>
        <li>Journal choice and reviewer replies</li>
      </ul>
      <div class="note" style="margin-top:20px"><strong>You write and own your work.</strong> We don't write or run experiments for you. Check your university's rules on outside help.</div>
    </div>
    <div class="card price-card featured">
      <span class="badge">{"Research Paper Mentoring"}</span>
      <div class="price">{"2,000 to 3,000" if intl else "40,000 to 50,000"} <small>{"USD" if intl else "BDT"}</small></div>
      <p>Depends on the project. Agreed in writing first.</p>
      <a class="btn btn-navy" href="book.html?service={svc}">Book your free call</a>
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Just send a message</h2>
    <p class="bn-light">শুধু একটা নক দিন, বাকিটা আমরা একসাথে সামলাবো।</p>
    <a class="btn btn-wa" href="{wa('Hi ReseArchPro team, I would like research paper guidance.')}" target="_blank" rel="noopener">{WA_ICON} Message on WhatsApp</a>
  </div>
</section>
""")



set_section("bd")
research_page("research.html", False)
set_section("intl")
research_page("intl-research.html", True)
set_section("bd")

# ---------------- Thesis ----------------
TSTEPS = [
    ("Topic", "টপিক বাছাই", "Choose one that fits you and your supervisor."),
    ("Proposal", "প্রপোজাল", "We give feedback before your supervisor sees it."),
    ("Literature review", "লিটারেচার রিভিউ", "Learn to organise papers and show the gap."),
    ("Methodology", "মেথডলজি", "You plan it. We review it before you start."),
    ("Experiments and data", "এক্সপেরিমেন্ট ও ডেটা", "You run them. We help with data and code review."),
    ("Results analysis", "রেজাল্ট বিশ্লেষণ", "We advise on statistics and presentation."),
    ("Writing the chapters", "থিসিস লেখা", "You write. We give feedback on every chapter."),
]
tier_rows = "".join(f'<tr><th scope="row">{lvl}</th><td>{pr}</td></tr>' for lvl, pr in THESIS_TIERS)
def thesis_page(fname, intl):
    svc = "thesis-intl" if intl else "thesis"
    price_block = ('<div class="price">' + INTL_THESIS_PRICE + '</div><p>For undergraduate, MS (Master of Science) and PhD (Doctor of Philosophy) theses.</p>') if intl else f'<table class="tier-table"><tbody>{tier_rows}</tbody></table>'
    page(fname, "Thesis Mentoring",
     "ReseArchPro Thesis Mentoring: guidance and feedback on your own undergraduate, MS or PhD thesis, from topic and proposal to analysis and writing.",
f"""
<section class="page-hero">
  <div class="container">
    <p class="bn">থিসিস নিয়ে চিন্তিত? একা লড়ার দরকার নেই।</p>
    <h1>{"Thesis Mentoring"}</h1>
    <p>You write your thesis. We mentor you at every stage.</p>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-gold" href="book.html?service={svc}">Book a free call</a>
      <a class="btn btn-outline" href="{wa('Hi ReseArchPro team, I would like help with my thesis.')}" target="_blank" rel="noopener">{WA_ICON} Ask on WhatsApp</a>
    </div>
  </div>
</section>
<section>
  <div class="container">
    <h2>Seven stages of your thesis</h2>
    <ol class="steps steps-research {'steps-num' if intl else 'steps-img'}">{step_items(TSTEPS, {} if intl else THESIS_IMAGES)}</ol>
  </div>
</section>
<section class="soft">
  <div class="container grid grid-2">
    <div>
      <h2>What's included</h2>
      <ul class="list-check">
        <li>Topic and proposal feedback</li>
        <li>Literature review feedback</li>
        <li>Method and experiment advice</li>
        <li>Code and results review</li>
        <li>Feedback on every chapter</li>
      </ul>
      <div class="note" style="margin-top:20px"><strong>You write and own your work.</strong> We don't write or run experiments for you. Check your university's rules on outside help.</div>
    </div>
    <div class="card price-card featured">
      <span class="badge">{"Thesis Mentoring"}</span>
      {price_block}
      <p class="muted">Agreed in writing before we start.</p>
      <a class="btn btn-navy" href="book.html?service={svc}">Book your free call</a>
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Just send a message</h2>
    <p class="bn-light">শুধু একটা নক দিন, বাকিটা আমরা একসাথে সামলাবো।</p>
    <a class="btn btn-wa" href="{wa('Hi ReseArchPro team, I would like help with my thesis.')}" target="_blank" rel="noopener">{WA_ICON} Message on WhatsApp</a>
  </div>
</section>
""")


set_section("bd")
thesis_page("thesis.html", False)
set_section("intl")
thesis_page("intl-thesis.html", True)
set_section("bd")

# ---------------- Higher studies ----------------
CORE_ITEMS = ["University shortlisting", "Emailing professors", "CV making", "SOP (Statement of Purpose) mentoring", "LOR (Letter of Recommendation) drafting", "Completing your applications"]
DESTINATIONS = [
    ("USA", "Funded master's and PhD (Doctor of Philosophy) programs, RA (Research Assistant) and TA (Teaching Assistant) funding", "#13244d", CORE_ITEMS),
    ("Europe", "Funded PhD posts and scholarship master's programs", "#1f4580", CORE_ITEMS[:3] + ["Europass CV making"] + CORE_ITEMS[3:]),
    ("Canada", "Research-based master's and PhD programs with funding", "#c0392b", CORE_ITEMS),
    ("Australia", "Research degrees and scholarships", "#0b6e4f", CORE_ITEMS),
    ("New Zealand", "Research degrees and scholarships", "#3b78b8", CORE_ITEMS),
]
def dest_card(n, d, c, items):
    lis = "".join(f"<li>{i}</li>" for i in items)
    return (f'<article class="card dest-pkg" style="border-top-color:{c}"><h3>{n} package</h3><p class="muted">{d}</p>'
            f'<ul class="list-check">{lis}</ul><div class="price">40,000 <small>BDT, complete package</small></div>'
            f'<a class="btn btn-navy" href="book.html?service=complete">Ask about {n}</a></article>')
dest_html = "".join(dest_card(*x) for x in DESTINATIONS)
page("higher-studies.html", "Higher Studies Service",
     "ReseArchPro Higher Studies Service for students in Bangladesh: packages for the USA, Europe, Canada, Australia and New Zealand, covering shortlisting, professor emails, CV, SOP, LOR drafts and applications.",
f"""
<section class="page-hero">
  <div class="container">
    <p class="bn">বিদেশে ফুল ফান্ডেড পিএইচডি বা মাস্টার্স করতে চান?</p>
    <h1>Higher Studies Service</h1>
    <p>Funded study in the USA, Europe, Canada, Australia or New Zealand.</p>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-gold" href="book.html?service=higher-studies">Book a free call</a>
    </div>
  </div>
</section>
<section>
  <div class="container">
    <h2>Five destination packages</h2>
    <p class="section-intro">From shortlist to finished applications.</p>
    <div class="dest-pkg-grid">{dest_html}</div>
  </div>
</section>
<section class="soft">
  <div class="container">
    <h2>Single services and prices</h2>
    <p class="section-intro">Launch prices in BDT (Bangladeshi taka), for any destination.</p>
    <img class="roadmap" src="assets/roadmap.svg" alt="Roadmap: 1 shortlist, 2 profile, 3 outreach, 4 apply" width="960" height="300">
    <div class="grid grid-3">
{price_cards()}
    </div>
    <div class="note" style="margin-top:24px"><strong>You write your own SOP.</strong> We help you plan it and give feedback on your drafts.</div>
  </div>
</section>
<section>
  <div class="container">
    <h2>Not sure which country fits you?</h2>
    <p class="section-intro">We compare your options in the free call.</p>
    <a class="btn btn-navy" href="book.html?service=higher-studies">Ask about your options</a>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Start with a free 15-minute call</h2>
    <p class="bn-light">আজই ফ্রি ১৫ মিনিটের কল বুক করুন</p>
    <a class="btn btn-gold" href="book.html?service=higher-studies">Book a free call</a>
  </div>
</section>
""")

# ---------------- Services (old address: sends visitors home to choose their group) ----------------
set_section("common")
page("services.html", "Services and prices",
     "Choose students in Bangladesh or international students to see ReseArchPro services and prices.",
"""
<section class="page-hero">
  <div class="container">
    <h1>Services and prices</h1>
    <p>Choose your group to see services and prices.</p>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-gold" href="local.html">Students in Bangladesh</a>
      <a class="btn btn-outline" href="international.html">International students</a>
    </div>
  </div>
</section>
""")

# ---------------- Book ----------------
page("book.html", "Book a free 15-minute call",
     "Book a free 15-minute call with ReseArchPro on WhatsApp about your thesis, research paper or higher studies plan.",
f"""
<section class="page-hero">
  <div class="container">
    <h1>Book a free 15-minute call</h1>
    <p>Fill in the form and send it on WhatsApp.</p>
  </div>
</section>
<section>
  <div class="container grid grid-2">
    <div class="card">
      <h2 class="mt-0">Your details</h2>
      <form data-wa="Hi ReseArchPro team, I would like to book a free 15-minute call.">
        <div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="based">Where you're based</label>
          <select id="based" name="based" required>
            <option value="">Choose one</option>
            <option>Bangladesh</option>
            <option>Another country</option>
          </select></div>
        <div class="field"><label for="level">Where you are now</label>
          <select id="level" name="level" required>
            <option value="">Choose one</option>
            <option>Undergraduate student</option>
            <option>Bachelor's graduate</option>
            <option>Master's student or graduate</option>
            <option>Working professional</option>
          </select></div>
        <div class="field"><label for="goal">What you're aiming for</label>
          <select id="goal" name="goal" required>
            <option value="">Choose one</option>
            <option>Master's abroad</option>
            <option>PhD (Doctor of Philosophy) abroad</option>
            <option>Help with my thesis</option>
            <option>Help with a research paper</option>
            <option>Not sure yet</option>
          </select></div>
        <div class="field"><label for="field">Your subject or field</label><input id="field" name="field" placeholder="For example, Computer Science" required></div>
        <div class="field"><label for="service">Service you're interested in</label>
          <select id="service" name="service">
{service_options()}
          </select></div>
        <details class="more-fields"><summary>Add more details (optional)</summary>
        <div class="field"><label for="dest">Destination, for higher studies</label>
          <select id="dest" name="dest">
            <option value="">Choose one</option>
            <option>USA</option><option>Europe</option><option>Canada</option><option>Australia</option><option>New Zealand</option>
          </select></div>
        <div class="field"><label for="intake">Target intake</label><input id="intake" name="intake" placeholder="For example, Fall 2027"></div>
        <div class="field"><label for="time">Days and times that suit you</label><input id="time" name="time" placeholder="For example, weekdays after 8 PM"></div>
        </details>
        <button class="btn btn-wa" type="submit">{WA_ICON} Send on WhatsApp</button>
        <p class="form-hint">Opens WhatsApp. Nothing is stored here.</p>
      </form>
    </div>
    <div>
      <h2>Other ways to book</h2>
      <div class="btn-row" style="margin-bottom:20px">
        {booking_btn}
        <a class="btn btn-wa" href="{wa('Hi ReseArchPro team, I would like to book a free 15-minute call.')}" target="_blank" rel="noopener">{WA_ICON} WhatsApp</a>
        <a class="btn btn-light" href="{MESSENGER}" target="_blank" rel="noopener">{brand("messenger")}Message on Messenger</a>
      </div>
      <h3>What happens in the call</h3>
      <ul class="list-check">
        <li>We look at your profile and goals.</li>
        <li>We tell you what's strong and what isn't.</li>
        <li>You leave with clear next steps.</li>
      </ul>
      <div class="note" style="margin-top:20px">The call is free and there's no pressure to buy anything.</div>
    </div>
  </div>
</section>
""")

# ---------------- Contact ----------------
page("contact.html", "Contact",
     "Contact ReseArchPro on WhatsApp or Messenger, or send a short enquiry.",
f"""
<section class="page-hero">
  <div class="container">
    <h1>Contact</h1>
    <p>WhatsApp is fastest. We usually reply within a day.</p>
  </div>
</section>
<section>
  <div class="container grid grid-2">
    <div>
      <h2>Message us directly</h2>
      <div class="btn-row" style="margin-bottom:20px">
        <a class="btn btn-wa" href="{wa('Hi ReseArchPro team, I have a question.')}" target="_blank" rel="noopener">{WA_ICON} WhatsApp</a>
        <a class="btn btn-light" href="{MESSENGER}" target="_blank" rel="noopener">{brand("messenger")}Messenger</a>
        <a class="btn btn-light" href="{FACEBOOK}" target="_blank" rel="noopener">{brand("facebook")}Facebook</a>
      </div>
      <p class="muted">Want to book the free 15-minute call? Use the <a href="book.html">booking form</a>.</p>
    </div>
    <div class="card">
      <h2 class="mt-0">Send a short enquiry</h2>
      <form data-wa="Hi ReseArchPro team, I have an enquiry.">
        <div class="field"><label for="c-name">Your name</label><input id="c-name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="c-msg">Your question</label><textarea id="c-msg" name="message" required></textarea></div>
        <button class="btn btn-wa" type="submit">{WA_ICON} Send on WhatsApp</button>
        <p class="form-hint">Opens WhatsApp. Nothing is stored here.</p>
      </form>
    </div>
  </div>
</section>
""")

# ---------------- Resources ----------------
GLOSSARY = [
    ("Stipend", "A monthly salary paid to a funded graduate student."),
    ("Tuition waiver", "The university doesn't charge you tuition."),
    ("RA (Research Assistantship)", "Funding from a professor's research grant, in return for research work."),
    ("TA (Teaching Assistantship)", "Funding in return for helping teach courses."),
    ("Fellowship", "Funding with no work duties attached, usually awarded on merit."),
    ("Application fee waiver", "Some universities waive the fee if you ask and qualify."),
]
TIMELINE = [
    ("12 to 15 months before", "Shortlist programs and professors. Start preparing for IELTS (International English Language Testing System) or TOEFL (Test of English as a Foreign Language), and the GRE (Graduate Record Examinations) if needed."),
    ("10 to 12 months before", "Take your tests and ask your referees for LORs (Letters of Recommendation)."),
    ("9 to 10 months before", "Write your SOP and contact professors."),
    ("8 to 10 months before", "Submit applications. Many PhD deadlines fall in December and January, so check each program's page."),
    ("After applying", "Prepare for interviews and keep an eye on your email."),
]
gloss_html = "".join(f'<div class="term"><dt>{t}</dt><dd>{d}</dd></div>' for t, d in GLOSSARY)
time_html = "".join(f'<li><span class="when">{w}</span><p>{d}</p></li>' for w, d in TIMELINE)
page("resources.html", "Free resources",
     "Free guides from ReseArchPro: how to spot a funded PhD in the USA, common SOP mistakes, a Fall intake timeline and funding words to know.",
f"""
<section class="page-hero">
  <div class="container">
    <div>
      <h1>Free resources</h1>
      <p>Four short guides to a funded master's or PhD. Follow us on <a class="nowrap" href="{FACEBOOK}" style="color:#f0b429">{brand("facebook")}Facebook</a> for new tips.</p>
    </div>
  </div>
</section>
<section>
  <div class="container">
    <nav class="toc" aria-label="Guides">
      <a href="#funded-phd">1. Spot a funded PhD</a>
      <a href="#sop-mistakes">2. Five SOP mistakes</a>
      <a href="#timeline">3. Fall intake timeline</a>
      <a href="#words">4. Funding words</a>
    </nav>
    <div class="guide-grid">
      <article class="card guide" id="funded-phd">
        <div class="scene scene-silk" aria-hidden="true"><canvas data-scene="silk"></canvas></div>
        <div class="guide-body">
          <span class="badge">Guide 1</span>
          <h2>How to spot a funded PhD in the USA</h2>
          <p>Most good PhD (Doctor of Philosophy) programs in the USA pay their students. Check these five things:</p>
          <ol class="tidy">
            <li><strong>Funding page:</strong> look for "guaranteed funding", "tuition waiver" and "stipend".</li>
            <li><strong>RA and TA posts:</strong> they usually cover tuition and pay a monthly stipend.</li>
            <li><strong>Lab pages:</strong> look for "Prospective students" or "Open positions".</li>
            <li><strong>Stipend:</strong> check the amount and years, against the city's living costs.</li>
            <li><strong>Still unsure?</strong> Email the graduate coordinator politely.</li>
          </ol>
        </div>
      </article>
      <article class="card guide" id="sop-mistakes">
        <div class="scene scene-gem" aria-hidden="true"><canvas data-scene="gem"></canvas></div>
        <div class="guide-body">
          <span class="badge">Guide 2</span>
          <h2>Five common SOP mistakes</h2>
          <p>Your SOP (Statement of Purpose) is often the first thing a committee reads. Avoid these:</p>
          <ol class="tidy mistakes">
            <li><strong>Long childhood story</strong> instead of your research interest.</li>
            <li><strong>Listing achievements</strong> without what you learned or built.</li>
            <li><strong>One SOP for every university.</strong> Name each program and its professors.</li>
            <li><strong>Vague goals</strong> like "contribute to society". Name the problem.</li>
            <li><strong>Copied templates.</strong> Committees can tell. Use your own words.</li>
          </ol>
        </div>
      </article>
      <article class="card guide guide-wide" id="timeline">
        <div class="scene scene-moons" aria-hidden="true"><canvas data-scene="moons"></canvas></div>
        <div class="guide-body">
          <span class="badge">Guide 3</span>
          <h2>Fall intake timeline for the USA</h2>
          <ol class="timeline">{time_html}</ol>
        </div>
      </article>
      <article class="card guide guide-wide" id="words">
        <div class="scene scene-lanterns" aria-hidden="true"><canvas data-scene="lanterns"></canvas></div>
        <div class="guide-body">
          <span class="badge">Guide 4</span>
          <h2>Funding words to know</h2>
          <dl class="glossary">{gloss_html}</dl>
        </div>
      </article>
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Want help applying this to your own plan?</h2>
    <p>Book a free 15-minute call and we'll go through your next steps.</p>
    <a class="btn btn-gold" href="book.html">Book a free call</a>
  </div>
</section>
""")

# ---------------- FAQ ----------------
faqs = [
    ("Will you write my thesis, paper or SOP for me?",
     "<p>No. You write your thesis, paper or SOP (Statement of Purpose), and it stays your work. We guide you, review your drafts and give feedback. Please check your university's rules on outside help.</p>"),
    ("Can you guarantee admission, funding or a visa?",
     "<p>No, and nobody honestly can. We help you put forward your strongest application.</p>"),
    ("Who writes my recommendation letters?",
     "<p>We draft each LOR (Letter of Recommendation) from your work with that referee. Your referee edits, finalises and signs it.</p>"),
    ("How does the free call work?",
     "<p>It's 15 minutes on WhatsApp or video. We look at your profile and suggest next steps, with no pressure to buy. <a href=\"book.html\">Book your call</a>.</p>"),
    ("How do I pay?",
     "<p>In Bangladesh, by bKash or Nagad, after we agree the services in writing. Anywhere else, message us on WhatsApp. The Complete Package is paid in three parts.</p>"),
    ("Is it online or in person?",
     "<p>Online, so you can join from anywhere.</p>"),
    ("Which countries do you help with?",
     "<ul class='faq-flags'><li><img src=\"assets/flags/us.svg\" alt=\"\" width=\"26\" height=\"26\">USA</li><li><img src=\"assets/flags/eu.svg\" alt=\"\" width=\"26\" height=\"26\">Europe</li><li><img src=\"assets/flags/ca.svg\" alt=\"\" width=\"26\" height=\"26\">Canada</li><li><img src=\"assets/flags/au.svg\" alt=\"\" width=\"26\" height=\"26\">Australia</li><li><img src=\"assets/flags/nz.svg\" alt=\"\" width=\"26\" height=\"26\">New Zealand</li></ul>"),
    ("Which subjects do you help with?",
     "<p>Our strongest fields are computer science, machine learning and statistics. For other subjects, we help with applications. If your field is outside what we can do, we'll tell you in the free call.</p>"),
    ("Do I need the GRE?",
     "<p>It depends. Some programs still require or recommend the GRE (Graduate Record Examinations), so check each admissions page.</p>"),
    ("Do you share my documents with anyone?",
     "<p>No. We use them only to help you, and we share student stories only with permission.</p>"),
]
GROUPS = [
    ("start", "Getting started", ["How does the free call work?", "Is it online or in person?", "Which subjects do you help with?"]),
    ("services", "Our services", ["Will you write my thesis, paper or SOP for me?", "Can you guarantee admission, funding or a visa?", "Who writes my recommendation letters?", "Which countries do you help with?", "Do I need the GRE?"]),
    ("pay", "Payment and privacy", ["How do I pay?", "Do you share my documents with anyone?"]),
]
FAQ_ICONS = {'start': '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="m10 8 6 4-6 4z" fill="currentColor"/></svg>', 'services': '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 9 12 4l9 5-9 5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 11.5V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>', 'pay': '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18" stroke="currentColor" stroke-width="2"/><path d="M8 11v5M16 11v5" stroke="currentColor" stroke-width="1.5" opacity=".0"/><circle cx="16.5" cy="15" r="1.6" fill="currentColor"/></svg>'}
faq_lookup = dict(faqs)
def faq_group(gid, title, qs, first):
    items = "".join(f'<details class="faq-item"{" open" if (first and i == 0) else ""}><summary>{q}</summary><div class="faq-answer">{faq_lookup[q]}</div></details>' for i, q in enumerate(qs))
    return f'<div class="faq-group faq-{gid}"><h2 class="faq-group-title"><span class="faq-icon faq-icon-{gid}">{FAQ_ICONS[gid]}</span>{title}</h2>{items}</div>'
faq_html = "".join(faq_group(g, t, q, i == 0) for i, (g, t, q) in enumerate(GROUPS))
page("faq.html", "Frequently asked questions",
     "Answers to common questions about ReseArchPro: the free call, our services, recommendation letters, payment and privacy.",
f"""
<section class="page-hero faq-hero">
  <div class="container faq-hero-grid">
    <div>
    <p class="eyebrow">Help centre</p>
    <h1>Questions? We've got answers.</h1>
    <p>Quick, honest answers.</p>
    <div class="faq-search">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      <input id="faq-search" type="search" placeholder="Search the questions" aria-label="Search the questions">
    </div>
    </div>
    <div class="hero-ask" aria-hidden="true"><canvas data-scene="ask"></canvas></div>
  </div>
</section>
<section class="faq-section">
  <div class="container faq-layout">
    <div class="faq-list">
{faq_html}
      <p class="faq-empty" hidden>No question matches that search. Ask us on WhatsApp instead.</p>
    </div>
    <aside class="faq-aside">
      <div class="card faq-help">
        <div class="scene scene-talk" aria-hidden="true"><canvas data-scene="talk"></canvas></div>
        <h3>Still have a question?</h3>
        <p>Message us and we'll reply.</p>
        <a class="btn btn-wa" href="{wa('Hi ReseArchPro team, I have a question.')}" target="_blank" rel="noopener">{WA_ICON} Ask on WhatsApp</a>
        <a class="btn btn-gold" href="book.html">Book a free call</a>
        <p class="reassure-dark">Free · 15 minutes · No obligation</p>
      </div>
    </aside>
  </div>
</section>
""")

# ---------------- About ----------------
page("about.html", "About us",
     "About ReseArchPro and its founders, Junaid Ahmed and Arafat Ashrafi Talha.",
f"""
<section class="page-hero about-hero">
  <div class="container about-hero-grid">
    <div>
      <h1>Research help from people who publish</h1>
      <p>Theses, papers and study abroad.</p>
      <div class="btn-row" style="margin-top:22px">
        <a class="btn btn-gold" href="book.html">Book a free call</a>
        <a class="btn btn-outline" href="#founder">Meet our founders</a>
      </div>
    </div>
    <div class="about-mark"><canvas data-scene="sunflower" aria-hidden="true"></canvas><img src="assets/about-mark.png" alt="ReseArchPro logo" width="150" height="150"></div>
  </div>
</section>
<section class="about-stats-band">
  <div class="container">
    <p class="record">Junaid Ahmed's research record</p>
    <div class="about-stats">
      <div><strong>11</strong><span>refereed conference papers</span></div>
      <div><strong>2</strong><span>best paper awards</span></div>
      <div><strong>1</strong><span>journal article</span></div>
      <div><strong>2019</strong><span>mentoring since</span></div>
    </div>
  </div>
</section>
<section id="founder">
  <div class="container">
  <h2>Our founders</h2>
  <div class="founders">
  <div class="founder-card card">
    <div class="founder-ring"><img class="founder-photo" src="assets/founder.jpg" alt="Illustration of Junaid Ahmed, founder of ReseArchPro" width="160" height="160"></div>
    <div>
      <p class="eyebrow">Founder</p>
      <h3>Junaid Ahmed</h3>
      <p>Machine learning researcher at CAIR (Center for Artificial Intelligence and Robotics), Southeast University. Graduate of RUET (Rajshahi University of Engineering &amp; Technology).</p>
      <ul class="chip-list">
        <li>IEEE (Institute of Electrical and Electronics Engineers) papers</li>
        <li>Springer papers</li>
        <li>Best Paper, SPECTRA 2026</li>
        <li>Best Research Paper, APMEE 2025</li>
        <li>ReproHub and StatsPro</li>
      </ul>
      <p class="founder-links"><a href="https://github.com/Junaid-Ahmed-Rupok" target="_blank" rel="noopener">{brand("github")}GitHub</a> · <a href="https://www.linkedin.com/in/sarder-junaid-ahmed-059b68240/" target="_blank" rel="noopener">{brand("linkedin")}LinkedIn</a></p>
    </div>
  </div>
  <div class="founder-card card">
    <div class="founder-ring"><span class="founder-photo founder-initials" aria-hidden="true">AT</span></div>
    <div>
      <p class="eyebrow">Co-founder</p>
      <h3>Arafat Ashrafi Talha</h3>
      <p>Identity Security Engineer at Eitekh Canada Inc. MSc (Master of Science) in Advanced Networking &amp; Cyber Security, Brainware University, Kolkata.</p>
      <ul class="chip-list">
        <li>MSc gold medalist</li>
        <li>CRC Press (Taylor &amp; Francis) book chapter</li>
        <li>CEH (Certified Ethical Hacker) v12</li>
        <li>AI (Artificial Intelligence) and blockchain security</li>
      </ul>
      <p class="founder-links"><a href="https://www.arafatashrafi.com/" target="_blank" rel="noopener">Website</a> · <a href="https://github.com/Arafatgithubcst" target="_blank" rel="noopener">{brand("github")}GitHub</a> · <a href="https://www.linkedin.com/in/arafat-ashrafi-talha" target="_blank" rel="noopener">{brand("linkedin")}LinkedIn</a></p>
    </div>
  </div>
  </div>
  </div>
</section>
<section class="soft">
  <div class="container">
    <h2>How we work</h2>
    <div class="grid grid-3">
      <div class="card value-card"><div class="scene scene-compass" aria-hidden="true"><canvas data-scene="compass"></canvas></div><h3>Honest</h3><p>No false promises.</p></div>
      <div class="card value-card"><div class="scene scene-layers" aria-hidden="true"><canvas data-scene="layers"></canvas></div><h3>Built on your record</h3><p>Everything comes from your real work.</p></div>
      <div class="card value-card"><div class="scene scene-signing" aria-hidden="true"><canvas data-scene="signing"></canvas></div><h3>Clear scope</h3><p>Agreed in writing first.</p></div>
    </div>
    <p class="note" style="margin-top:24px">We are mentors, not visa agents.</p>
  </div>
</section>
<section class="cta-band">
  <div class="container">
    <h2>Let's talk about your plan</h2>
    <p>Book a free 15-minute call.</p>
    <a class="btn btn-gold" href="book.html">Book a free call</a>
  </div>
</section>
""")

# ---------------- 404 ----------------
page("404.html", "Page not found", "This page doesn't exist.",
"""
<section class="page-hero"><div class="container"><h1>Page not found</h1><p>That page doesn't exist. Try the <a href="index.html" style="color:#f0b429">home page</a>.</p></div></section>
""")

print("Built pages in", ROOT)
import runpy; runpy.run_path(os.path.join(ROOT, "tools", "build_bn.py"))

# Keep "15-minute" on one line in titles
for _d in ("", "bn"):
    for _f in os.listdir(os.path.join(ROOT, _d)):
        if _f.endswith(".html"):
            _p = os.path.join(ROOT, _d, _f)
            _t = open(_p, encoding="utf-8").read()
            _n = re.sub(r"(<h[12][^>]*>[^<]*)15-minute", r'\1<span class="nowrap">15-minute</span>', _t)
            if _n != _t:
                open(_p, "w", encoding="utf-8").write(_n)

# List of pages for search engines
_urls = [("" if f == "index.html" else f) for f in sorted(os.listdir(ROOT)) if f.endswith(".html") and f != "404.html"]
with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as _f:
    _f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{SITE}{l}{u}</loc></url>\n" for l in ("", "bn/") for u in _urls) + "</urlset>\n")
