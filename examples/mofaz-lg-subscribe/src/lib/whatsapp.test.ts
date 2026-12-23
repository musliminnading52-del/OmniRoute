import { describe, expect, it } from 'vitest'
import { PRODUCTS } from '../data/products'
import { byCheapest, headline } from '../data/pricing'
import { buildOrderMessage, enquiryFromProduct, validateEnquiry, waUrl } from './whatsapp'

describe('whatsapp', () => {
  const tv = PRODUCTS.find((p) => p.model === '65NU865BPSA')!
  const filled = { ...enquiryFromProduct(tv), name: 'Aisyah', phone: '012-345 6789', location: 'Bangi' }

  it('builds a url to the MOFAZZ number whose text decodes to the message', () => {
    const url = waUrl(buildOrderMessage(filled))
    expect(url.startsWith('https://wa.me/60139097196?text=')).toBe(true)
    const text = decodeURIComponent(url.split('?text=')[1])
    expect(text).toContain('Product: 65 inch LG NANO 4K UHD AI NU86 Smart TV 2026')
    expect(text).toContain('Model: 65NU865BPSA')
    expect(text).toContain('RM 40 / month')
    expect(text).toContain('Nama: Aisyah')
  })

  it('validates required fields and phone format', () => {
    expect(Object.keys(validateEnquiry(filled))).toEqual([])
    expect(Object.keys(validateEnquiry({ ...filled, name: '', phone: '123', location: '' })).sort()).toEqual(['location', 'name', 'phone'])
    expect(validateEnquiry({ ...filled, phone: '+60 13 909 7196' }).phone).toBeUndefined()
  })

  it('every product has key selling points and a size', () => {
    for (const p of PRODUCTS) {
      expect(p.usp.length, p.model).toBeGreaterThan(0)
      expect(p.size.trim(), p.model).not.toBe('')
    }
  })

  it('monthly prices are plausible and a promo price sits below the regular price', () => {
    for (const p of PRODUCTS) {
      const h = headline(p)
      if (!h) continue
      expect(h.price, p.model).toBeLessThanOrEqual(400) // RM3,000 once slipped in: that was a purchase price
      expect(h.price, p.model).toBeLessThanOrEqual(h.regular)
    }
  })

  const byModel = (m: string) => PRODUCTS.find((p) => p.model === m)!
  const D = (s: string) => new Date(`${s}T12:00:00`)

  it('picks the cheapest first-12-month offer: RM8 for 12 months on the WD516AN purifier', () => {
    const h = headline(byModel('WD516AN'), D('2026-12-23'))!
    expect(h).toMatchObject({ price: 8, months: 12, regular: 70, plan: '7-year plan', total12: 96 })
    expect(h.service).toMatch(/Self Service/)
  })

  it('ignores an offer after its last day and falls back to the next best price', () => {
    const tv = byModel('50NU865BPSA')
    expect(headline(tv, D('2026-12-30'))!.price).toBe(30) // 50% off first 9 months, valid to 31 Dec
    const after = headline(tv, D('2027-01-02'))!
    expect(after.price).toBeGreaterThan(30)
    expect(after.label).toBeNull()
    expect(headline(byModel('WD516AN'), D('2027-04-02'))!).toMatchObject({ price: 70, label: null }) // Q1 promo over
  })

  it('first 12 months = promo months at the promo price, the rest at the regular price', () => {
    const h = headline(byModel('50NU865BPSA'), D('2026-12-30'))!
    expect(h.total12).toBe(30 * 9 + 60 * 3)
    expect(headline(byModel('A9X-RSTEAM'))).toMatchObject({ price: 30, regular: 130, months: 7, total12: 30 * 7 + 130 * 5 }) // LG-only price
    expect(headline(byModel('STAGE301'))).toBeNull()
  })

  it('sorts the cheapest first-year cost first and unpriced products last', () => {
    const sorted = [...PRODUCTS].sort(byCheapest(D('2026-12-23')))
    expect(headline(sorted[0], D('2026-12-23'))!.total12).toBeLessThanOrEqual(headline(sorted[1], D('2026-12-23'))!.total12)
    expect(headline(sorted[sorted.length - 1], D('2026-12-23'))).toBeNull()
  })

  it('products without a listed price say so instead of inventing one', () => {
    const e = enquiryFromProduct(PRODUCTS.find((p) => !p.monthly)!)
    expect(e.model).toMatch(/\S/)
    expect(e.monthly).toBe('Monthly price on request')
  })
})
