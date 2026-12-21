# ReseArchPro website

Website for ReseArchPro, a mentoring company that helps students with theses, research papers and higher studies abroad. It has two separate sections:

- **Students in Bangladesh:** Thesis Service, Research Paper Service and Higher Studies Service (USA, Europe, Canada, Australia and New Zealand), with prices in BDT (Bangladeshi taka).
- **International students:** Thesis Paper and Research Paper guidance, with prices in USD (United States dollars).

Every page comes in English and Bangla, with an EN/BN (English/Bangla) switch at the top.

Plain HTML (HyperText Markup Language), CSS (Cascading Style Sheets) and JavaScript, with no build server or database. It runs for free on GitHub Pages at https://junaid-ahmed-rupok.github.io/researchpro/

## Pages

Shared pages:

- `index.html`: home, where visitors choose Bangladesh or International
- `book.html`: free 15-minute call booking (opens WhatsApp with the student's details)
- `contact.html`: WhatsApp, Messenger and a short enquiry form
- `resources.html`: free guides
- `faq.html`: FAQ (frequently asked questions), with a search box
- `about.html`: about us and our founder, Junaid Ahmed
- `services.html`: a short page that sends visitors to the Bangladesh or international section
- `404.html`: page-not-found page

Students in Bangladesh (prices in BDT):

- `local.html`: the three services
- `thesis.html`: Thesis Service (undergraduate, MS (Master of Science) and PhD (Doctor of Philosophy))
- `research.html`: Research Paper Service
- `higher-studies.html`: Higher Studies Service, the five destination packages and the single services

International students (prices in USD):

- `international.html`: the two services
- `intl-thesis.html`: Thesis Paper
- `intl-research.html`: Research Paper

Bangla pages:

- `bn/`: a Bangla copy of every page above, built automatically

## Features

- **Chat assistant:** the "Ask us" button at the bottom left of every page (`assets/chat.js`). It answers common questions about services, prices, contact details, location, payment and our founder from a fixed set of answers. It is free, has no daily limit and saves nothing. Questions it can't answer are sent to WhatsApp.
- **WhatsApp button:** at the bottom right of every page.
- **Booking and contact forms:** they open WhatsApp with the visitor's message ready to send. Nothing is stored on the website.

## Changing text or prices

Page text, prices and contact settings live in `tools/build.py`. Edit it, then run:

```
python3 tools/build.py
```

This rebuilds every English page and the Bangla pages in `bn/`. Commit all the changed `.html` files.

Where prices are set:

- **Thesis prices (Bangladesh):** `THESIS_TIERS` near the top of `tools/build.py`
- **Thesis price (international):** `INTL_THESIS_PRICE` near the top of `tools/build.py`
- **Research paper prices:** in `LOCAL_PACKAGES`, `INTL_PACKAGES` and the research page section of `tools/build.py` (search for "10,000 to 50,000" or "2,000 to 3,000")
- **Higher studies prices:** `SERVICES` and `DESTINATIONS` in `tools/build.py`

When you change a price, also change it in the chat assistant's answers in `assets/chat.js`, which has its own copy of the prices.

### Bangla text

Bangla translations are in `tools/bn_strings.json`. When you add or change English text, run the build. It lists any text with no Bangla yet ("No Bangla yet for: ..."). Add those lines to `tools/bn_strings.json` and run the build again.

### Pictures

The drawings in `assets/` are made by `tools/make_images.py`. Run it only if you want to redraw them:

```
python3 tools/make_images.py
```

## Settings

At the top of `tools/build.py`:

- `WHATSAPP` and `WHATSAPP_SHOWN`: the WhatsApp number (digits only, and as shown on the site).
- `FACEBOOK` and `MESSENGER`: the Facebook page and Messenger links.
- `EMAIL`: the contact email shown in the footer of every page.
- `BOOKING_URL` (optional): paste a Google Calendar booking page or Calendly link to show a "Pick a time" button.
