# MOFAZ LG Subscribe (Kipmall Bangi)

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

- The 9 products with `verified: true` were read from the LG Malaysia LG Subscribe listing
  (https://www.lg.com/my/lg-subscribe/all/) on 11 Dec 2026. The listing has 71 products; only these 9 had loaded.
  Prices and promos change, so re-check them and update `pricesCheckedOn`.
- Entries with `verified: false` are placeholders with no model or price. They work as category enquiries.
- Product photos are not bundled because LG's images are not licensed for reuse. Put authorised images in
  `public/products/` and set `image: '/products/name.jpg'`. Until then each card shows an illustrated tile.
- Contract length is not on the LG list page, so cards show the care or warranty period instead.
  Items tagged "To confirm with MOFAZ" in the FAQ need your own confirmed terms.
- Social buttons stay hidden until you add a link in `site.ts`. Privacy and Terms text is generic: have it reviewed.
