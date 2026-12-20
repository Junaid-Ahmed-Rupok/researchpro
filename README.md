# ReseArchPro website

Website for ReseArchPro, a mentoring service for students in Bangladesh aiming at funded master's and PhD (Doctor of Philosophy) programs in the USA.

Plain HTML (HyperText Markup Language) and CSS (Cascading Style Sheets), no build server needed. It runs for free on GitHub Pages.

## Pages
- `index.html`: home
- `services.html`: services and launch prices in BDT (Bangladeshi taka)
- `book.html`: free 15-minute call booking (opens WhatsApp with the student's details)
- `contact.html`: WhatsApp, Messenger and a short enquiry form
- `resources.html`: free guides
- `faq.html`: frequently asked questions
- `about.html`: about Sarder Junaid Ahmed

## Changing text or prices
All page text, prices and contact settings live in `tools/build.py`.
Edit it, then run:

```
python3 tools/build.py
```

and commit the changed `.html` files.

Optional settings at the top of `tools/build.py`:
- `BOOKING_URL`: paste a Google Calendar booking page or Calendly link to show a "Pick a time" button.
- `EMAIL`: a contact email to show in the footer.
