import { describe, expect, it } from 'vitest'
import { first12, PRODUCTS } from '../data/products'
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

  it('monthly prices are plausible and promo prices sit below the regular price', () => {
    for (const p of PRODUCTS) {
      if (p.monthly) expect(p.monthly, p.model).toBeLessThanOrEqual(400) // RM3,000 once slipped in: that was a purchase price
      if (p.monthly && p.regularMonthly) expect(p.monthly, p.model).toBeLessThan(p.regularMonthly)
    }
  })

  it('first 12 months total = promo months at the promo price, the rest at the regular price', () => {
    const byModel = (m: string) => PRODUCTS.find((p) => p.model === m)!
    expect(first12(byModel('65NU865BPSA'))).toEqual({ total: 40 * 9 + 80 * 3, avg: 50 }) // 9 promo months
    expect(first12(byModel('GC-B257KLJR'))).toEqual({ total: 43 * 12, avg: 43 }) // promo runs all 12 months
    expect(first12(byModel('A9X-RSTEAM'))).toEqual({ total: 30 * 7 + 130 * 5, avg: 72 }) // short 7-month promo
    expect(first12(byModel('TX2522AT9GR'))).toEqual({ total: 100 * 12, avg: 100 }) // no promo
    expect(first12(byModel('STAGE301'))).toBeNull() // no price on LG
  })

  it('products without a listed price say so instead of inventing one', () => {
    const e = enquiryFromProduct(PRODUCTS.find((p) => !p.monthly)!)
    expect(e.model).toMatch(/\S/)
    expect(e.monthly).toBe('Monthly price on request')
  })
})
