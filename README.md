# IGCC Business Lounge — Website Redesign

Animated multi-page redesign of [indiagcc.ae](https://indiagcc.ae) for India GCC Business Lounge, Dubai.

## Pages
Home · About · Business Setup (Mainland, Freezone, Offshore) · Services (Visa, Golden Visa, PRO, Document Attestation) · Contact — routed by URL hash, e.g. `index.html#mainland`.

## Files
- `index.html` — layout, styles and motion
- `app.js` — router, section renderers, globe, booking calendar, setup finder, scroll effects
- `content.js` — all page text (edit copy here)
- `land.js` — dotted world-map data for the globe
- `logo.svg`, `logo-ink.svg` — light and dark logo variants
- `img/` — photography from the IGCC company profile

## Run locally
Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

No build step. Fonts load from Google Fonts. Booking and contact forms open a pre-filled WhatsApp message to +971-521-361-999.
