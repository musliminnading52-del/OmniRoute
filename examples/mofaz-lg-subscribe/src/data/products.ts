// EDIT HERE to add, remove or change products. No component needs to change.
//
// verified: true  -> read from the LG Malaysia LG Subscribe listing on SITE.pricesCheckedOn
//                    (https://www.lg.com/my/lg-subscribe/all/). Re-check before relying on them.
// verified: false -> editable placeholder. It has no model or price; the card becomes an
//                    enquiry card and the WhatsApp message asks MOFAZ for the models.
// image           -> optional. Put an authorised image in /public/products and set "/products/x.jpg".
//                    Without it a clean illustrated tile is shown, so nothing is ever broken.

export type CategoryId =
  | 'refrigerators' | 'washing-machines' | 'washtower' | 'air-conditioners'
  | 'water-purifiers' | 'air-purifiers' | 'tvs' | 'soundbars'
  | 'vacuum-cleaners' | 'styler' | 'others'

export const CATEGORIES: { id: CategoryId; label: string; single: string }[] = [
  { id: 'refrigerators', label: 'Refrigerators', single: 'Refrigerator' },
  { id: 'washing-machines', label: 'Washing Machines', single: 'Washing Machine' },
  { id: 'washtower', label: 'WashTower', single: 'WashTower' },
  { id: 'air-conditioners', label: 'Air Conditioners', single: 'Air Conditioner' },
  { id: 'water-purifiers', label: 'Water Purifiers', single: 'Water Purifier' },
  { id: 'air-purifiers', label: 'Air Purifiers', single: 'Air Purifier' },
  { id: 'tvs', label: 'TVs', single: 'TV' },
  { id: 'soundbars', label: 'Soundbars', single: 'Soundbar' },
  { id: 'vacuum-cleaners', label: 'Vacuum Cleaners', single: 'Vacuum Cleaner' },
  { id: 'styler', label: 'Styler', single: 'Styler' },
  { id: 'others', label: 'Other LG Subscribe Products', single: 'LG Subscribe product' },
]

export type Product = {
  id: string
  category: CategoryId
  name: string
  model?: string
  monthly?: number // promo monthly price in RM
  regularMonthly?: number // regular monthly price in RM
  promoMonths?: number // how many months the promo price applies
  coverage?: string // care / warranty period shown on the LG listing
  label?: string
  specs: string[]
  image?: string
  sourceUrl?: string
  verified: boolean
}

const LG = 'https://www.lg.com/my/'
// Photos live in /public/products/<id>.jpg. BASE_URL keeps the path right on any host or sub-folder.
const img = (id: string) => `${import.meta.env.BASE_URL}products/${id}.jpg`
const PROMO = 'RM10 off monthly with 2 new LG subscriptions'

export const PRODUCTS: Product[] = [
  {
    id: '65nu865bpsa', category: 'tvs', verified: true,
    image: img('65nu865bpsa'),
    name: '65 inch LG NANO 4K UHD AI NU86 Smart TV 2026', model: '65NU865BPSA',
    monthly: 40, regularMonthly: 80, promoMonths: 9, coverage: '5 years warranty', label: PROMO,
    specs: ['65 inch screen', 'NANO 4K UHD', 'AI picture features', 'Smart TV (2026 model)'],
    sourceUrl: LG + 'lg-subscribe/tvs/65nu865bpsa/lgsubscribe',
  },
  {
    id: '55nu865bpsa', category: 'tvs', verified: true,
    image: img('55nu865bpsa'),
    name: '55 inch LG NANO 4K UHD AI NU86 Smart TV 2026', model: '55NU865BPSA',
    monthly: 33, regularMonthly: 65, promoMonths: 9, coverage: '5 years warranty', label: PROMO,
    specs: ['55 inch screen', 'NANO 4K UHD', 'AI picture features', 'Smart TV (2026 model)'],
    sourceUrl: LG + 'lg-subscribe/tvs/55nu865bpsa/lgsubscribe',
  },
  {
    id: '50nu865bpsa', category: 'tvs', verified: true,
    image: img('50nu865bpsa'),
    name: '50 inch LG NANO 4K UHD AI NU86 Smart TV 2026', model: '50NU865BPSA',
    monthly: 30, regularMonthly: 60, promoMonths: 9, coverage: '5 years warranty', label: PROMO,
    specs: ['50 inch screen', 'NANO 4K UHD', 'AI picture features', 'Smart TV (2026 model)'],
    sourceUrl: LG + 'lg-subscribe/tvs/50nu865bpsa/lgsubscribe',
  },
  {
    id: 'gc-b257kljr', category: 'refrigerators', verified: true,
    name: '664L Side by Side Fridge in Prime Silver', model: 'GC-B257KLJR',
    monthly: 43, regularMonthly: 85, promoMonths: 12, coverage: '7 years care', label: PROMO,
    specs: ['664L capacity', 'Side by Side', 'Prime Silver finish'],
    sourceUrl: LG + 'lg-subscribe/refrigerators/gc-b257kljr/lgsubscribe',
  },
  {
    id: 'f2515rntkar', category: 'washing-machines', verified: true,
    image: img('f2515rntkar'),
    name: '15/8kg Front Load Washer Dryer with AI Direct Drive™ and TurboWash™', model: 'F2515RNTKAR',
    monthly: 48, regularMonthly: 95, promoMonths: 12, coverage: '7 years care', label: PROMO,
    specs: ['15kg wash / 8kg dry', 'Front load washer dryer', 'AI Direct Drive™', 'TurboWash™'],
    sourceUrl: LG + 'lg-subscribe/washer-dryers/f2515rntkar/lgsubscribe',
  },
  {
    id: 'fx1411r5wr', category: 'washing-machines', verified: true,
    image: img('fx1411r5wr'),
    name: '11/7kg Front Loading Washing Machine Essence White, AI Wash, TurboWash™ 360 Steam™', model: 'FX1411R5WR',
    monthly: 48, regularMonthly: 95, promoMonths: 12, coverage: '7 years care', label: PROMO,
    specs: ['11kg wash / 7kg dry', 'Front loading', 'AI Wash', 'TurboWash™ 360 and Steam™', 'Essence White'],
    sourceUrl: LG + 'lg-subscribe/washer-dryers/fx1411r5wr/lgsubscribe',
  },
  {
    id: 'tx2522at9gr', category: 'washing-machines', verified: true,
    image: img('tx2522at9gr'),
    name: '22kg Top Load Washing Machine with Intelligent Fabric Care', model: 'TX2522AT9GR',
    label: 'New',
    specs: ['22kg capacity', 'Top load', 'AI DD™, 6 Motion™, TurboWash™', 'Essence Graphite'],
    sourceUrl: LG + 'lg-subscribe/washer-dryers/tx2522at9gr/lgsubscribe',
  },
  {
    id: 'rx10vhp3kr', category: 'washing-machines', verified: true,
    image: img('rx10vhp3kr'),
    name: '10kg Dual Inverter Heat Pump™ Dryer with Auto Cleaning Condenser', model: 'RX10VHP3KR',
    monthly: 70, regularMonthly: 140, promoMonths: 9, coverage: '5 years care', label: PROMO,
    specs: ['10kg dryer', 'Dual Inverter Heat Pump™', 'Auto Cleaning Condenser'],
    sourceUrl: LG + 'lg-subscribe/washer-dryers/rx10vhp3kr-aebreml/lgsubscribe',
  },
  {
    id: 'as60glsg0', category: 'air-purifiers', verified: true,
    image: img('as60glsg0'),
    name: 'LG PuriCare™ WallFit Air Purifier (Calming Beige)', model: 'AS60GLSG0',
    monthly: 40, regularMonthly: 80, promoMonths: 9, coverage: '7 years care', label: PROMO,
    specs: ['PuriCare™ WallFit', 'Wall or stand placement', 'Calming Beige'],
    sourceUrl: LG + 'air-purifiers/as60glsg0/lgsubscribe',
  },
  // Placeholders: replace with real models once confirmed. Each one works as a WhatsApp enquiry.
  ...([
    ['washtower', 'LG WashTower', 'Stacked washer and dryer in one tower.'],
    ['air-conditioners', 'LG Residential Air Conditioner', 'Cooling for your home.'],
    ['water-purifiers', 'LG Water Purifier', 'Filtered drinking water.'],
    ['soundbars', 'LG Soundbar', 'Better sound for your TV.'],
    ['vacuum-cleaners', 'LG Vacuum Cleaner', 'Cordless home cleaning.'],
    ['styler', 'LG Styler', 'Steam clothing care.'],
    ['others', 'Other LG Subscribe products', 'Dehumidifiers, dishwashers, microwave ovens and more.'],
  ] as const).map(([category, name, spec]): Product => ({
    id: `enquiry-${category}`, category, name, verified: false, label: 'Ask for models', specs: [spec],
  })),
]

export const priceLine = (p: Product) =>
  p.monthly ? `RM ${p.monthly} / month` : 'Monthly price on request'

export const promoLine = (p: Product) =>
  p.monthly && p.regularMonthly && p.promoMonths
    ? `First ${p.promoMonths} months, then RM ${p.regularMonthly} / month`
    : ''
