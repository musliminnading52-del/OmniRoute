# MOFAZZ LG Subscribe (Kipmall Bangi)

A mobile-first storefront where every order button opens a pre-filled WhatsApp enquiry to `60139097196`.
It is an enquiry and lead tool, not a payment gateway. React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide.
No API keys and no backend.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # WhatsApp message and validation tests
npm run build    # static site in dist/, uses relative paths so any host or sub-folder works
```

Deploy `dist/` to any static host (Hostinger, Netlify, Cloudflare Pages, GitHub Pages).

## Edit without touching the design

| What | File |
| --- | --- |
| Phone number, location, social links, "prices checked on" date | `src/data/site.ts` |
| Products, prices, model numbers, categories | `src/data/products.ts` |
| Promotions, FAQ, benefits, steps, privacy and terms text | `src/data/content.ts` |
| WhatsApp message wording and form validation | `src/lib/whatsapp.ts` |

## About the data

- `src/data/products.ts` holds 60 products with prices, care periods and photos, read from the LG Malaysia
  LG Subscribe listing (https://www.lg.com/my/lg-subscribe/all/) on 16 Dec 2026 (product data). LG lists 71. The other 11 sit behind
  the site's "View more" button, which could not be loaded automatically (LG blocks automated browsers). Add them to
  `products.ts` by hand, or ask for another data pull.
- Product photos, the hero banners and the benefit images in `public/` were copied from the LG Malaysia site at the
  owner's request. LG owns them: remove or replace any of them if LG objects.
- The hero slides, "What is LG Subscribe?", "3 Benefits" and Care Service text follow the LG Malaysia LG Subscribe
  homepage. The first slide is generated from the live prices (cheapest offer); offers carry an end date in `src/data/cardPrices.ts` and drop off by themselves.
- Products with no monthly price on the LG listing show "Monthly price on request". Contract length is not on the
  list page, so cards show the care or warranty period instead. FAQ answers tagged "To confirm with MOFAZZ" need your
  own confirmed terms.
- Social buttons stay hidden until you add a link in `site.ts`. Privacy and Terms text is generic: have it reviewed.
