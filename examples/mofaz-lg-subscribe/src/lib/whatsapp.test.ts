import { describe, expect, it } from 'vitest'
import { PRODUCTS } from '../data/products'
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

  it('products without a listed price say so instead of inventing one', () => {
    const e = enquiryFromProduct(PRODUCTS.find((p) => !p.monthly)!)
    expect(e.model).toMatch(/\S/)
    expect(e.monthly).toBe('Monthly price on request')
  })
})
