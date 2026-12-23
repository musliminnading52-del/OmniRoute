// Customer prices per product, plan and service. EDIT HERE when LG changes its promotions.
//
// Source: the January 2027 subscription price list. Only the prices a customer pays are kept here: no internal
// columns. The list itself is marked "LGE Internal Use Only", so never publish the PDF.
//
// plan:     "5+0" is the 5-year plan, "7+0" the 7-year plan.
// regular:  monthly price once any promotion has ended.
// offers:   promotions on top of the regular price. price is the monthly price while the offer runs,
//           months is how long it runs (null = the whole contract), until is the last day it is valid
//           (YYYY-MM-DD). The site ignores an offer after its end date, so prices fall back by themselves.
import type { Plan } from './pricing'

export const PLANS: Record<string, Plan[]> = {
  "65nu865bpsa": [
    { plan: "5+0", service: "Warranty With No Service", regular: 80, offers: [{ label: "50% off, first 9 months", price: 40, months: 9, until: "2026-12-31" }] },
  ],
  "f2515rntkar": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 140, offers: [{ label: "Price off RM20", price: 120, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 70, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 120, offers: [{ label: "Price off RM20", price: 100, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 130, offers: [{ label: "Price off RM20", price: 110, months: null, until: "2027-03-31" }] },
    { plan: "7+0", service: "Combine Service (6M/12M)", regular: 110, offers: [{ label: "Price off RM20", price: 90, months: null, until: "2027-03-31" }] },
  ],
  "55nu865bpsa": [
    { plan: "5+0", service: "Warranty With No Service", regular: 65, offers: [{ label: "50% off, first 9 months", price: 33, months: 9, until: "2026-12-31" }] },
  ],
  "50nu865bpsa": [
    { plan: "5+0", service: "Warranty With No Service", regular: 60, offers: [{ label: "50% off, first 9 months", price: 30, months: 9, until: "2026-12-31" }] },
  ],
  "gc-b257kljr": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 125, offers: [{ label: "88% off, first 8 months", price: 15, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 63, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 105, offers: [{ label: "88% off, first 12 months", price: 13, months: 12, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 53, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (24M)", regular: 105, offers: [] },
    { plan: "7+0", service: "Regular Service (24M)", regular: 85, offers: [] },
  ],
  "rx10vhp3kr": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 140, offers: [{ label: "88% off, first 6 months", price: 17, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 70, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 130, offers: [] },
  ],
  "as60glsg0": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 110, offers: [{ label: "88% off, first 6 months", price: 13, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 55, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 80, offers: [{ label: "88% off, first 8 months", price: 10, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 40, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 90, offers: [{ label: "88% off, first 6 months", price: 11, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 60, offers: [{ label: "88% off, first 8 months", price: 7, months: 8, until: "2027-03-31" }] },
  ],
  "wu525bs-aslrlml": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 160, offers: [{ label: "88% off, first 8 months", price: 19, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 80, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 130, offers: [{ label: "88% off, first 12 months", price: 16, months: 12, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 65, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 150, offers: [] },
    { plan: "7+0", service: "Combine Service (6M/12M)", regular: 120, offers: [] },
    { plan: "5+0", service: "Self Service (6M)", regular: 140, offers: [] },
    { plan: "7+0", service: "Self Service (6M)", regular: 110, offers: [] },
  ],
  "wd518an-abgrlml": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 120, offers: [{ label: "88% off, first 8 months", price: 14, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 90, offers: [{ label: "88% off, first 12 months", price: 11, months: 12, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 45, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 110, offers: [{ label: "88% off, first 8 months", price: 13, months: 8, until: "2027-03-31" }] },
    { plan: "7+0", service: "Combine Service (6M/12M)", regular: 80, offers: [{ label: "88% off, first 12 months", price: 10, months: 12, until: "2027-03-31" }] },
    { plan: "5+0", service: "Self Service (6M)", regular: 100, offers: [{ label: "88% off, first 8 months", price: 12, months: 8, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (6M)", regular: 70, offers: [{ label: "88% off, first 12 months", price: 8, months: 12, until: "2027-03-31" }] },
  ],
  "wd516an": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 120, offers: [{ label: "88% off, first 8 months", price: 14, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 90, offers: [{ label: "88% off, first 12 months", price: 11, months: 12, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 45, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 110, offers: [{ label: "88% off, first 8 months", price: 13, months: 8, until: "2027-03-31" }] },
    { plan: "7+0", service: "Combine Service (6M/12M)", regular: 80, offers: [{ label: "88% off, first 12 months", price: 10, months: 12, until: "2027-03-31" }] },
    { plan: "5+0", service: "Self Service (6M)", regular: 100, offers: [{ label: "88% off, first 8 months", price: 12, months: 8, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (6M)", regular: 70, offers: [{ label: "88% off, first 12 months", price: 8, months: 12, until: "2027-03-31" }] },
  ],
  "wd518an-acgrlml": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 120, offers: [{ label: "88% off, first 8 months", price: 14, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 90, offers: [{ label: "88% off, first 12 months", price: 11, months: 12, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 45, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 110, offers: [{ label: "88% off, first 8 months", price: 13, months: 8, until: "2027-03-31" }] },
    { plan: "7+0", service: "Combine Service (6M/12M)", regular: 80, offers: [{ label: "88% off, first 12 months", price: 10, months: 12, until: "2027-03-31" }] },
    { plan: "5+0", service: "Self Service (6M)", regular: 100, offers: [{ label: "88% off, first 8 months", price: 12, months: 8, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (6M)", regular: 70, offers: [{ label: "88% off, first 12 months", price: 8, months: 12, until: "2027-03-31" }] },
  ],
  "wu525bs-abkrlml": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 160, offers: [{ label: "88% off, first 8 months", price: 19, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 80, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 130, offers: [{ label: "88% off, first 12 months", price: 16, months: 12, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 65, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 150, offers: [] },
    { plan: "7+0", service: "Combine Service (6M/12M)", regular: 120, offers: [] },
    { plan: "5+0", service: "Self Service (6M)", regular: 140, offers: [] },
    { plan: "7+0", service: "Self Service (6M)", regular: 110, offers: [] },
  ],
  "s3-q12jaypp": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 110, offers: [{ label: "RM5 off", price: 105, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 55, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (12M)", regular: 90, offers: [] },
  ],
  "s3-q24klypa": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 140, offers: [{ label: "RM5 off", price: 135, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 70, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (12M)", regular: 120, offers: [] },
  ],
  "s3-q09jaypp": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 100, offers: [{ label: "RM5 off", price: 95, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 50, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (12M)", regular: 80, offers: [] },
  ],
  "s3-q120agzb": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 115, offers: [{ label: "RM5 off", price: 110, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 58, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (12M)", regular: 95, offers: [] },
  ],
  "s3-q18kaypa": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 130, offers: [{ label: "RM5 off", price: 125, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 65, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (12M)", regular: 110, offers: [] },
  ],
  "gxjb18jbqrc": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 140, offers: [{ label: "Price off RM14", price: 126, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 70, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 120, offers: [{ label: "Price off RM14", price: 106, months: null, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (24M)", regular: 120, offers: [] },
    { plan: "7+0", service: "Regular Service (24M)", regular: 100, offers: [] },
  ],
  "gn-f452pqak": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 90, offers: [{ label: "88% off, first 6 months", price: 12, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 45, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (24M)", regular: 80, offers: [] },
  ],
  "gc-g22ffqab": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 180, offers: [{ label: "88% off, first 6 months", price: 22, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 90, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (24M)", regular: 160, offers: [] },
  ],
  "gc-j257sqnw": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 153, offers: [{ label: "88% off, first 6 months", price: 18, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 77, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Regular Service (24M)", regular: 133, offers: [] },
  ],
  "as30ggw10": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 70, offers: [{ label: "88% off, first 6 months", price: 8, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 35, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 50, offers: [{ label: "88% off, first 8 months", price: 6, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 25, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 60, offers: [{ label: "88% off, first 6 months", price: 7, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 40, offers: [{ label: "88% off, first 8 months", price: 5, months: 8, until: "2027-03-31" }] },
  ],
  "as25gcbz0": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 120, offers: [{ label: "88% off, first 6 months", price: 14, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 90, offers: [{ label: "88% off, first 8 months", price: 11, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 45, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 100, offers: [{ label: "88% off, first 6 months", price: 12, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 70, offers: [{ label: "88% off, first 8 months", price: 8, months: 8, until: "2027-03-31" }] },
  ],
  "as60ghbt0": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 105, offers: [{ label: "88% off, first 6 months", price: 13, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 53, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 75, offers: [{ label: "88% off, first 8 months", price: 9, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 38, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 85, offers: [{ label: "88% off, first 6 months", price: 10, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 55, offers: [{ label: "88% off, first 8 months", price: 7, months: 8, until: "2027-03-31" }] },
  ],
  "as65gdby0": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 125, offers: [{ label: "88% off, first 6 months", price: 15, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 63, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 95, offers: [{ label: "88% off, first 8 months", price: 11, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 48, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 105, offers: [{ label: "88% off, first 6 months", price: 13, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 75, offers: [{ label: "88% off, first 8 months", price: 9, months: 8, until: "2027-03-31" }] },
  ],
  "as55ggsy0": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 120, offers: [{ label: "88% off, first 6 months", price: 14, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 60, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 90, offers: [{ label: "88% off, first 8 months", price: 11, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 45, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 100, offers: [{ label: "88% off, first 6 months", price: 12, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 70, offers: [{ label: "88% off, first 8 months", price: 8, months: 8, until: "2027-03-31" }] },
  ],
  "as10gdby0": [
    { plan: "5+0", service: "Regular Service (12M)", regular: 155, offers: [{ label: "88% off, first 6 months", price: 19, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 78, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (12M)", regular: 125, offers: [{ label: "88% off, first 8 months", price: 15, months: 8, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 63, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Self Service (12M)", regular: 135, offers: [{ label: "88% off, first 6 months", price: 16, months: 6, until: "2027-03-31" }] },
    { plan: "7+0", service: "Self Service (12M)", regular: 105, offers: [{ label: "88% off, first 8 months", price: 13, months: 8, until: "2027-03-31" }] },
  ],
  "55qned87bsa": [
    { plan: "5+0", service: "Warranty With No Service", regular: 100, offers: [{ label: "50% off, first 9 months", price: 50, months: 9, until: "2026-12-31" }] },
  ],
  "75qned87bsa": [
    { plan: "5+0", service: "Warranty With No Service", regular: 170, offers: [{ label: "50% off, first 9 months", price: 85, months: 9, until: "2026-12-31" }] },
  ],
  "65qned87bsa": [
    { plan: "5+0", service: "Warranty With No Service", regular: 115, offers: [{ label: "50% off, first 9 months", price: 58, months: 9, until: "2026-12-31" }] },
  ],
  "rx10vhp3wr": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 140, offers: [{ label: "88% off, first 6 months", price: 17, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 70, months: 9, until: "2026-12-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 130, offers: [] },
  ],
  "wt2520nhegr": [
    { plan: "5+0", service: "Regular Service (6M)", regular: 280, offers: [{ label: "88% off, first 6 months", price: 34, months: 6, until: "2027-03-31" }, { label: "50% off, first 9 months", price: 140, months: 9, until: "2026-12-31" }] },
    { plan: "7+0", service: "Regular Service (6M)", regular: 260, offers: [{ label: "88% off, first 8 months", price: 31, months: 8, until: "2027-03-31" }] },
    { plan: "5+0", service: "Combine Service (6M/12M)", regular: 270, offers: [] },
  ],
}
