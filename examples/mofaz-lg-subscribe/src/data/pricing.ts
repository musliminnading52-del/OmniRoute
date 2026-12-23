import { PLANS } from './cardPrices'
import type { Product } from './products'

export type Offer = { label: string; price: number; months: number | null; until: string }
export type Plan = { plan: '5+0' | '7+0'; service: string; regular: number; offers: Offer[] }

export type Headline = {
  price: number // monthly price while the offer runs
  regular: number // monthly price after it
  months: number | null // how long the offer runs, null = the whole contract
  label: string | null // what the offer is, null = no promotion
  plan: string | null // "5-year plan" / "7-year plan"
  service: string | null
  until: string | null // last day the offer is valid (YYYY-MM-DD)
  total12: number // what the customer pays in the first 12 months
  avg12: number
}

// Local calendar date as YYYY-MM-DD, so an offer ends on the last day it is valid for the visitor.
const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const total12 = (price: number, regular: number, months: number | null) => {
  const promo = Math.min(months ?? 12, 12)
  return price * promo + regular * (12 - promo)
}

const build = (price: number, regular: number, months: number | null, label: string | null, plan: string | null, service: string | null, until: string | null = null): Headline => {
  const total = total12(price, regular, months)
  return { price, regular, months, label, plan, service, until, total12: total, avg12: Math.round(total / 12) }
}

// The cheapest way to pay in the first 12 months, using only offers still valid on `now`.
// Products that are not in the price list fall back to LG's public price (monthly / regularMonthly / promoMonths).
export function headline(p: Product, now: Date = new Date()): Headline | null {
  const plans = PLANS[p.id]
  if (plans) {
    const today = isoDay(now)
    const all: Headline[] = []
    for (const pl of plans) {
      const planName = pl.plan === '7+0' ? '7-year plan' : '5-year plan'
      all.push(build(pl.regular, pl.regular, null, null, planName, pl.service))
      for (const o of pl.offers) if (o.until >= today) all.push(build(o.price, pl.regular, o.months, o.label, planName, pl.service, o.until))
    }
    return all.reduce((a, b) => (b.total12 < a.total12 || (b.total12 === a.total12 && b.price < a.price) ? b : a))
  }
  if (!p.monthly) return null
  const promo = p.regularMonthly && p.promoMonths ? p.promoMonths : null
  return build(p.monthly, p.regularMonthly ?? p.monthly, promo, promo ? `${Math.round(100 - (p.monthly / (p.regularMonthly ?? p.monthly)) * 100)}% off, first ${promo} months` : null, null, null)
}

// Lowest first-12-month total first; products without a price last.
export const byCheapest = (now: Date = new Date()) => (a: Product, b: Product) =>
  (headline(a, now)?.total12 ?? Infinity) - (headline(b, now)?.total12 ?? Infinity)

export const niceDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' })

// The lowest monthly price in each category, for "from RM x" labels.
export const fromPrices = (products: Product[], now: Date = new Date()) => {
  const out: Partial<Record<Product['category'], number>> = {}
  for (const p of products) {
    const h = headline(p, now)
    if (h && (out[p.category] === undefined || h.price < out[p.category]!)) out[p.category] = h.price
  }
  return out
}

export const offerLine = (h: Headline) =>
  h.months === null && h.label ? h.label : h.months ? `for the first ${h.months} months` : ''

export const thenLine = (h: Headline) =>
  h.months !== null && h.price < h.regular ? `then RM ${h.regular} / month` : ''

export const planLine = (h: Headline) => [h.plan, h.service].filter(Boolean).join(' · ')
