import { DETAILS } from './productDetails'

// EDIT HERE to add, remove or change products. No component needs to change.
//
// Every product below was read from the LG Malaysia LG Subscribe listing
// (https://www.lg.com/my/lg-subscribe/all/) on SITE.pricesCheckedOn, with the photo from the same listing.
// Prices and promos change: re-check them and update SITE.pricesCheckedOn.
// Prices refreshed from each LG product page on 16 Dec 2026: 31 were unchanged, 26 gained a price.
// A product with no monthly price on the listing shows "Monthly price on request".
// Photos live in /public/products/<id>.jpg.

export type CategoryId =
  | 'refrigerators'
  | 'washer-dryers'
  | 'washtower'
  | 'residential-air-conditioners'
  | 'water-purifiers'
  | 'air-purifiers'
  | 'tvs'
  | 'soundbars'
  | 'portable-speakers'
  | 'vacuum-cleaners'
  | 'styler'
  | 'dehumidifiers'
  | 'dishwashers'
  | 'microwave-ovens'
  | 'massage-chairs'

export const CATEGORIES: { id: CategoryId; label: string; single: string }[] = [
  { id: 'refrigerators', label: 'Refrigerators', single: 'Refrigerator' },
  { id: 'washer-dryers', label: 'Washer & Dryers', single: 'Washer & Dryer' },
  { id: 'washtower', label: 'WashTower', single: 'WashTower' },
  { id: 'residential-air-conditioners', label: 'Air Conditioners', single: 'Air Conditioner' },
  { id: 'water-purifiers', label: 'Water Purifiers', single: 'Water Purifier' },
  { id: 'air-purifiers', label: 'Air Purifiers', single: 'Air Purifier' },
  { id: 'tvs', label: 'TVs', single: 'TV' },
  { id: 'soundbars', label: 'Soundbars', single: 'Soundbar' },
  { id: 'portable-speakers', label: 'Portable Speakers', single: 'Portable Speaker' },
  { id: 'vacuum-cleaners', label: 'Vacuum Cleaners', single: 'Vacuum Cleaner' },
  { id: 'styler', label: 'Styler', single: 'Styler' },
  { id: 'dehumidifiers', label: 'Dehumidifiers', single: 'Dehumidifier' },
  { id: 'dishwashers', label: 'Dishwashers', single: 'Dishwasher' },
  { id: 'microwave-ovens', label: 'Microwave Ovens', single: 'Microwave Oven' },
  { id: 'massage-chairs', label: 'Massage Chairs', single: 'Massage Chair' },
]

export type Product = {
  id: string
  category: CategoryId
  name: string
  model: string
  monthly?: number // promo monthly price in RM
  regularMonthly?: number // regular monthly price in RM
  promoMonths?: number // how many months the promo price applies
  coverage?: string // care / warranty period shown on the LG listing
  label?: string
  image?: string
  sourceUrl?: string
  usp: string[] // key selling points
  size: string // product size: W x H x D in mm, or screen / capacity / HP
  sizeFrom: 'dimensions' | 'name'
}

// BASE_URL keeps the path right on any host or sub-folder.
const img = (id: string) => `${import.meta.env.BASE_URL}products/${id}.jpg`

type BaseProduct = Omit<Product, 'usp' | 'size' | 'sizeFrom'>

const BASE: BaseProduct[] = [
  { id: 'gc-b257kljr', category: 'refrigerators', name: '664l Side by Side Fridge in Prime Silver', model: 'GC-B257KLJR', monthly: 43, regularMonthly: 85, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('gc-b257kljr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gc-b257kljr/lgsubscribe' },
  { id: 'gxjb18jbqrc', category: 'refrigerators', name: '580L French Door Fridge in Essence Matte Black Finish', model: 'GXJB18JBQRC', monthly: 50, regularMonthly: 100, promoMonths: 9, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('gxjb18jbqrc'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gxjb18jbqrc/lgsubscribe' },
  { id: 'gv-k25ffger', category: 'refrigerators', name: '612l French Door Fridge with InstaView & Water Dispenser in White Glass Finish', model: 'GV-K25FFGER', monthly: 80, regularMonthly: 160, promoMonths: 9, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('gv-k25ffger'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gv-k25ffger/lgsubscribe' },
  { id: 'gn-f452pqak', category: 'refrigerators', name: '493L Top Freezer Fridge in Essence Matt Black with Water Dispenser & Auto Ice maker', model: 'GN-F452PQAK', monthly: 40, regularMonthly: 80, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('gn-f452pqak'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gn-f452pqak/lgsubscribe' },
  { id: 'gc-j257sqnw', category: 'refrigerators', name: '635L Side-by-Side Fridge in Matte Black Finish', model: 'GC-J257SQNW', monthly: 65, regularMonthly: 130, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('gc-j257sqnw'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gc-j257sqnw/lgsubscribe' },
  { id: 'gc-l257kqkr', category: 'refrigerators', name: '635l Side by Side Fridge in Matte Black', model: 'GC-L257KQKR', monthly: 130, coverage: '5 years care', image: img('gc-l257kqkr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gc-l257kqkr/lgsubscribe' },
  { id: 'gc-b24ffcpb', category: 'refrigerators', name: '665L French Door Fridge in Matte Black Finish', model: 'GC-B24FFCPB', monthly: 130, coverage: '5 years care', image: img('gc-b24ffcpb'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gc-b24ffcpb/lgsubscribe' },
  { id: 'gc-g22ffqab', category: 'refrigerators', name: '508L French Door Fridge with InstaView in Essence Matte Black Finish', model: 'GC-G22FFQAB', monthly: 160, coverage: '5 years care', image: img('gc-g22ffqab'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/gc-g22ffqab/lgsubscribe' },
  { id: 'grtf622pqhr', category: 'refrigerators', name: '603L Top Freezer Fridge in Essence Matt Black with Water Dispenser', model: 'GRTF622PQHR', monthly: 120, coverage: '5 years care', image: img('grtf622pqhr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/refrigerators/grtf622pqhr/lgsubscribe' },
  { id: 'f2515rntkar', category: 'washer-dryers', name: '15/8kg Front Load Washer Dryer with with AI Direct Drive™ and TurboWash™', model: 'F2515RNTKAR', monthly: 48, regularMonthly: 95, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('f2515rntkar'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/f2515rntkar/lgsubscribe' },
  { id: 'fx1411r5wr', category: 'washer-dryers', name: '11/7kg Front Loading Washing Machine Essence White AI Wash TurboWash™ 360 Steam™ – FX1411R5WR.AGWREML', model: 'FX1411R5WR', monthly: 48, regularMonthly: 95, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('fx1411r5wr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/fx1411r5wr/lgsubscribe' },
  { id: 'rx10vhp3kr', category: 'washer-dryers', name: '10kg Dual Inverter Heat Pump™Dryer with Auto Cleaning Condenser', model: 'RX10VHP3KR', monthly: 70, regularMonthly: 140, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('rx10vhp3kr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/rx10vhp3kr-aebreml/lgsubscribe' },
  { id: 'tx2522at9gr', category: 'washer-dryers', name: '22kg Top Load Washing Machine with Intelligent Fabric Care', model: 'TX2522AT9GR', monthly: 100, coverage: '5 years care', label: 'New', image: img('tx2522at9gr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/tx2522at9gr/lgsubscribe' },
  { id: 'rx10vhp3wr', category: 'washer-dryers', name: '10kg Dual Inverter Heat Pump™Dryer with Auto Cleaning Condenser', model: 'RX10VHP3WR', monthly: 140, coverage: '5 years care', image: img('rx10vhp3wr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/rx10vhp3wr/lgsubscribe' },
  { id: 'vd-h9066wsr', category: 'washer-dryers', name: '9kg Dual Inverter Heat Pump™Dryer with Auto Cleaning condenser', model: 'VD-H9066WSR', monthly: 100, coverage: '5 years care', image: img('vd-h9066wsr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/vd-h9066wsr/lgsubscribe' },
  { id: 'tv2520sv9kr', category: 'washer-dryers', name: '20kg Top Load Washing Machine with Intelligent Fabric Care', model: 'TV2520SV9KR', monthly: 110, coverage: '5 years care', image: img('tv2520sv9kr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/tv2520sv9kr/lgsubscribe' },
  { id: 'wt2520nhegr', category: 'washtower', name: '25/20kg Objet WashTower™ All-In-One Stacked Washer Dryer', model: 'WT2520NHEGR', monthly: 110, regularMonthly: 219, promoMonths: 9, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('wt2520nhegr'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/washer-dryers/wt2520nhegr/lgsubscribe' },
  { id: 's3-q12jaypp', category: 'residential-air-conditioners', name: '1.5HP Dual Inverter Premium Air Conditioner with Ionizer and ThinQ™ Function (S3-Q12JAYPP.ATWGSE1)', model: 'S3-Q12JAYPP', monthly: 45, regularMonthly: 90, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('s3-q12jaypp'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q12jaypp/lgsubscribe' },
  { id: 's3-q24klypa', category: 'residential-air-conditioners', name: '2.5HP Dual Inverter Premium Air Conditioner with Ionizer and ThinQ™ Function (S3-Q24KLYPA.ATWGSE1)', model: 'S3-Q24KLYPA', monthly: 60, regularMonthly: 120, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('s3-q24klypa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q24klypa/lgsubscribe' },
  { id: 's3-q09jaypp', category: 'residential-air-conditioners', name: '1.0HP Dual Inverter Premium Air Conditioner with Ionizer and ThinQ™ Function (S3-Q09JAYPP.ATWGSE1)', model: 'S3-Q09JAYPP', monthly: 40, regularMonthly: 80, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('s3-q09jaypp'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q09jaypp/lgsubscribe' },
  { id: 's3-q120agzb', category: 'residential-air-conditioners', name: '1.5HP DUALCOOL AI Air Conditioner with Soft Air Mode (S3-Q120AGZB.ATWGSE1)', model: 'S3-Q120AGZB', monthly: 48, regularMonthly: 95, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('s3-q120agzb'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q120agzb/lgsubscribe' },
  { id: 's3-q18kaypa', category: 'residential-air-conditioners', name: '2.0HP Dual Inverter Premium Air Conditioner with Ionizer and ThinQ™ Function (S3-Q18KAYPA.ATWGSE1)', model: 'S3-Q18KAYPA', monthly: 55, regularMonthly: 110, promoMonths: 9, coverage: '5 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('s3-q18kaypa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q18kaypa/lgsubscribe' },
  { id: 's3-q18klppa', category: 'residential-air-conditioners', name: '2.0HP Dual Inverter Premium Air Conditioner with Ionizer and ThinQ™ Function (S3-Q18KLPPA.ATWGSE1)', model: 'S3-Q18KLPPA', monthly: 128, coverage: '5 years care', image: img('s3-q18klppa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q18klppa/lgsubscribe' },
  { id: 's3-q12jarpa', category: 'residential-air-conditioners', name: '1.5HP Stylish ARTCOOL™ Air Conditioner with DUAL Inverter, Mirror', model: 'S3-Q12JARPA', monthly: 100, coverage: '5 years care', image: img('s3-q12jarpa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q12jarpa/lgsubscribe' },
  { id: 's3-q24k2rpa', category: 'residential-air-conditioners', name: '2.5HP Stylish ARTCOOL™ Air Conditioner with DUAL Inverter, Mirror', model: 'S3-Q24K2RPA', monthly: 130, coverage: '5 years care', image: img('s3-q24k2rpa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q24k2rpa/lgsubscribe' },
  { id: 's3-q12jappa', category: 'residential-air-conditioners', name: '1.5HP Dual Inverter Premium Air Conditioner with Ionizer and ThinQ™ Function (S3-Q12JAPPA.ATWGSE1)', model: 'S3-Q12JAPPA', monthly: 110, coverage: '5 years care', image: img('s3-q12jappa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/residential-air-conditioners/s3-q12jappa/lgsubscribe' },
  { id: 'wu525bs-aslrlml', category: 'water-purifiers', name: 'LG PuriCare™ ATOM-U Water Purifier, Silver', model: 'WU525BS.ASLRLML', monthly: 65, regularMonthly: 130, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('wu525bs-aslrlml'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/water-purifiers/wu525bs-aslrlml/lgsubscribe' },
  { id: 'wd518an-abgrlml', category: 'water-purifiers', name: 'LG PuriCare Objet Collection Water Purifier, Calming Beige', model: 'WD518AN.ABGRLML', monthly: 45, regularMonthly: 90, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('wd518an-abgrlml'), sourceUrl: 'https://www.lg.com/my/water-purifiers/objet-collection-water-purifier/wd518an-abgrlml/lgsubscribe' },
  { id: 'wd516an', category: 'water-purifiers', name: 'LG PuriCare™ Self-Service Tankless Water Purifier with 4-Stage Filtration Hot/ Cold / Ambient, Calming Navy', model: 'WD516AN', monthly: 45, regularMonthly: 90, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('wd516an'), sourceUrl: 'https://www.lg.com/my/water-purifiers/water-purifiers/wd516an/lgsubscribe' },
  { id: 'wd518an-acgrlml', category: 'water-purifiers', name: 'LG PuriCare Objet Collection Water Purifier, Calming Cream Grey', model: 'WD518AN.ACGRLML', monthly: 45, regularMonthly: 90, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('wd518an-acgrlml'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/water-purifiers/wd518an-agyrlml/lgsubscribe' },
  { id: 'wu525bs-abkrlml', category: 'water-purifiers', name: 'LG PuriCare™ ATOM-U Water Purifier, Solid Black', model: 'WU525BS.ABKRLML', monthly: 65, regularMonthly: 130, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('wu525bs-abkrlml'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/water-purifiers/wu525bs-abkrlml/lgsubscribe' },
  { id: 'ws510sn', category: 'water-purifiers', name: 'Slim Stand LG PuriCare™ Water Purifier with Smart Inverter & Large Hot / Cold Water Capacity, White', model: 'WS510SN', monthly: 128, coverage: '5 years care', image: img('ws510sn'), sourceUrl: 'https://www.lg.com/my/water-purifiers/water-purifiers/ws510sn/lgsubscribe' },
  { id: 'wd210mn-abrrlml', category: 'water-purifiers', name: 'LG PuriCare™ Water Purifier with Hot & Ambient Water, Calming Clay Brown', model: 'WD210MN.ABRRLML', monthly: 90, coverage: '5 years care', image: img('wd210mn-abrrlml'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/water-purifiers/wd210mn-abrrlml/lgsubscribe' },
  { id: 'as60glsg0', category: 'air-purifiers', name: 'LG PuriCare™ WallFit Air Purifier (Calming Beige)', model: 'AS60GLSG0', monthly: 40, regularMonthly: 80, promoMonths: 9, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('as60glsg0'), sourceUrl: 'https://www.lg.com/my/air-purifiers/as60glsg0/lgsubscribe' },
  { id: 'as25gcbz0', category: 'air-purifiers', name: 'LG PuriCare™ AeroCatTower Air Purifier (Clay Brown)', model: 'AS25GCBZ0', monthly: 45, regularMonthly: 90, promoMonths: 9, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('as25gcbz0'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/air-purifiers/as25gcbz0/lgsubscribe' },
  { id: 'as65gdby0', category: 'air-purifiers', name: 'LG PuriCare™ 360º Alpha Pet Single (Beige) Air Purifier with Allergy Care and and Pet Mode', model: 'AS65GDBY0', monthly: 48, regularMonthly: 95, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('as65gdby0'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/air-purifiers/as65gdby0/lgsubscribe' },
  { id: 'as55ggsy0', category: 'air-purifiers', name: 'LG PuriCare™ 360º AeroBooster (Pet Version, Sand Beige)', model: 'AS55GGSY0', monthly: 45, regularMonthly: 90, promoMonths: 12, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('as55ggsy0'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/air-purifiers/as55ggsy0/lgsubscribe' },
  { id: 'as10gdby0', category: 'air-purifiers', name: 'LG PuriCare™ 360º Alpha Pet Double (Beige) Air Purifier with Allergy Care and Pet Mode', model: 'AS10GDBY0', monthly: 63, regularMonthly: 125, promoMonths: 9, coverage: '7 years care', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('as10gdby0'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/air-purifiers/as10gdby0/lgsubscribe' },
  { id: 'as30ggw10', category: 'air-purifiers', name: 'LG PuriCare™ AeroMini Air Purifier (White)', model: 'AS30GGW10', monthly: 70, coverage: '5 years care', image: img('as30ggw10'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/air-purifiers/as30ggw10/lgsubscribe' },
  { id: 'as60ghbt0', category: 'air-purifiers', name: 'LG PuriCare™ 360º HIT Air Purifier (Pet Version, White)', model: 'AS60GHBT0', monthly: 105, coverage: '5 years care', image: img('as60ghbt0'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/air-purifiers/as60ghbt0/lgsubscribe' },
  { id: '65nu865bpsa', category: 'tvs', name: '65 inch LG NANO 4K UHD AI NU86 Smart TV 2026', model: '65NU865BPSA', monthly: 40, regularMonthly: 80, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('65nu865bpsa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/65nu865bpsa/lgsubscribe' },
  { id: '55nu865bpsa', category: 'tvs', name: '55 inch LG NANO 4K UHD AI NU86 Smart TV 2026', model: '55NU865BPSA', monthly: 33, regularMonthly: 65, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('55nu865bpsa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/55nu865bpsa/lgsubscribe' },
  { id: '50nu865bpsa', category: 'tvs', name: '50 inch LG NANO 4K UHD AI NU86 Smart TV 2026', model: '50NU865BPSA', monthly: 30, regularMonthly: 60, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('50nu865bpsa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/50nu865bpsa/lgsubscribe' },
  { id: 'oled65b6ssa', category: 'tvs', name: '65 inch LG OLED AI B6 4K Smart TV 2026', model: 'OLED65B6SSA', monthly: 95, regularMonthly: 190, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('oled65b6ssa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/oled65b6ssa/lgsubscribe' },
  { id: '55qned87bsa', category: 'tvs', name: '55 inch LG QNED evo AI Mini LED QNED87 4K Smart TV 2026', model: '55QNED87BSA', monthly: 50, regularMonthly: 100, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('55qned87bsa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/55qned87bsa/lgsubscribe' },
  { id: '75qned87bsa', category: 'tvs', name: '75 inch LG QNED evo AI Mini LED QNED87 4K Smart TV 2026', model: '75QNED87BSA', monthly: 85, regularMonthly: 170, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('75qned87bsa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/75qned87bsa/lgsubscribe' },
  { id: '65qned87bsa', category: 'tvs', name: '65 inch LG QNED evo AI Mini LED QNED87 4K Smart TV 2026', model: '65QNED87BSA', monthly: 58, regularMonthly: 115, promoMonths: 9, coverage: '5 years warranty', label: 'RM10 OFF monthly with 2 new LG subscriptions', image: img('65qned87bsa'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/65qned87bsa/lgsubscribe' },
  { id: '75nano83asb', category: 'tvs', name: '75 Inch LG Premium 4K UHD AI TV NANO83 with HDR10 (2025)', model: '75NANO83ASB', monthly: 110, coverage: '5 years warranty', image: img('75nano83asb'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/tvs/75nano83asb/lgsubscribe' },
  { id: 's90ty', category: 'soundbars', name: 'LG S90TY 570W 5.1.3ch High Res Audio soundbar with Dolby Atmos', model: 'S90TY', monthly: 60, coverage: '5 years warranty', image: img('s90ty'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/soundbars/s90ty/lgsubscribe' },
  { id: 's95tr', category: 'soundbars', name: 'LG S95TR 9.1.5 channel LG Home Theater Soundbar with Surround Sound and Rear Speakers', model: 'S95TR', monthly: 70, coverage: '5 years warranty', image: img('s95tr'), sourceUrl: 'https://www.lg.com/my/speakers/soundbars/s95tr/lgsubscribe' },
  { id: 'stage301', category: 'portable-speakers', name: 'LG xboom Stage 301 by will.i.am | Bluetooth Speaker | xboom Signature Sound for Parties and Performances', model: 'STAGE301', image: img('stage301'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/portable-speakers/stage301/lgsubscribe' },
  { id: 'a9x-rsteam', category: 'vacuum-cleaners', name: 'LG CordZero™ All-in-One Tower A9X Wireless Vacuum Cleaner with Steam Power Mop', model: 'A9X-RSTEAM', monthly: 30, regularMonthly: 130, promoMonths: 7, coverage: '5 years care', image: img('a9x-rsteam'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/vacuum-cleaners/a9x-rsteam/lgsubscribe' },
  { id: 's3wf', category: 'styler', name: 'LG Styler – The Smart Wardrobe with Refresh, Sanitary & Gentle Dry', model: 'S3WF', monthly: 60, regularMonthly: 120, promoMonths: 9, coverage: '5 years care', image: img('s3wf'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/styler/s3wf-blwqeml/lgsubscribe' },
  { id: 'dd16gmee1', category: 'dehumidifiers', name: '16L LG PuriCare™ DUAL Inverter Dehumidifier (Beige)', model: 'DD16GMEE1', image: img('dd16gmee1'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/dehumidifiers/dd16gmee1/' },
  { id: 'dd16gmwe1', category: 'dehumidifiers', name: '16L LG PuriCare™ DUAL Inverter Dehumidifier (White)', model: 'DD16GMWE1', image: img('dd16gmwe1'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/dehumidifiers/dd16gmwe1/' },
  { id: 'dfc533fv', category: 'dishwashers', name: 'QuadWash™ Freestanding Dishwasher in Prime Silver', model: 'DFC533FV', monthly: 130, coverage: '5 years care', image: img('dfc533fv'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/dishwashers/dfc533fv/lgsubscribe' },
  { id: 'dfc335hm', category: 'dishwashers', name: 'QuadWash™ Freestanding Dishwasher in Matte Black', model: 'DFC335HM', monthly: 150, coverage: '5 years care', image: img('dfc335hm'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/dishwashers/dfc335hm/lgsubscribe' },
  { id: 'mj3965bgp', category: 'microwave-ovens', name: '39L LG NeoChef™ Smart Inverter Convection Microwave Oven', model: 'MJ3965BGP', monthly: 80, coverage: '5 years care', image: img('mj3965bgp'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/microwave-ovens/mj3965bgp/lgsubscribe' },
  { id: 'mh21bby-abbreml', category: 'massage-chairs', name: 'LG Massage Recliner in Beige', model: 'MH21BBY.ABBREML', monthly: 145, coverage: '5 years care', image: img('mh21bby-abbreml'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/massage-chairs/mh21bby-abbreml/lgsubscribe' },
  { id: 'mh21rry', category: 'massage-chairs', name: 'LG Massage Recliner in Brown', model: 'MH21RRY', monthly: 145, coverage: '5 years care', image: img('mh21rry'), sourceUrl: 'https://www.lg.com/my/lg-subscribe/massage-chairs/mh21rry/lgsubscribe' },
]

export const PRODUCTS: Product[] = BASE.map((p) => ({ ...p, ...DETAILS[p.id] }))

// What the customer pays in the first 12 months: the promo price for its months, then the regular price.
export const first12 = (p: Product) => {
  if (!p.monthly) return null
  const promo = Math.min(p.regularMonthly && p.promoMonths ? p.promoMonths : 12, 12)
  const total = p.monthly * promo + (p.regularMonthly ?? p.monthly) * (12 - promo)
  return { total, avg: Math.round(total / 12) }
}

export const priceLine = (p: Product) =>
  p.monthly ? `RM ${p.monthly} / month` : 'Monthly price on request'

export const promoLine = (p: Product) =>
  p.monthly && p.regularMonthly && p.promoMonths
    ? `First ${p.promoMonths} months, then RM ${p.regularMonthly} / month`
    : ''
