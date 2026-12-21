# ReseArchPro

Source for the ReseArchPro website: https://junaid-ahmed-rupok.github.io/researchpro/

We help students with their thesis, research papers and applications for higher studies abroad. The site has two parts. One is for students in Bangladesh (thesis, research paper and higher studies, prices in taka). The other is for international students (thesis and research paper, prices in US dollars). Every page also has a Bangla version.

It's a static site, hosted on GitHub Pages. No server, no database.

## Pages

- `index.html` - home
- `local.html`, `thesis.html`, `research.html`, `higher-studies.html` - Bangladesh section
- `international.html`, `intl-thesis.html`, `intl-research.html` - international section
- `book.html` - book the free 15-minute call
- `contact.html`, `resources.html`, `faq.html`, `about.html`
- `services.html` - just points people to one of the two sections
- `bn/` - Bangla pages (generated, don't edit by hand)

The booking and contact forms don't send anything themselves. They open WhatsApp with the message filled in. The "Ask us" box (`assets/chat.js`) gives fixed answers to common questions and doesn't store anything.

## Editing

Don't edit the HTML files directly. Everything comes from `tools/build.py`. Change it there and run:

```
python3 tools/build.py
```

That rebuilds the English pages and the `bn/` folder. Then commit and push.

A few things to remember:

- Contact details (WhatsApp, Facebook, Messenger, email) and the booking link are at the top of `build.py`.
- Thesis prices are in `THESIS_TIERS` and `INTL_THESIS_PRICE`. Higher studies prices are in `SERVICES` and `DESTINATIONS`. Research paper prices are in the package lists and the research page (search for the amount).
- `assets/chat.js` has its own copy of the prices. Update it too when a price changes.
- Bangla text lives in `tools/bn_strings.json`. If the build prints "No Bangla yet for: ...", add those lines there and build again.
- The drawings in `assets/` come from `tools/make_images.py`. You only need to run it to redraw them.
