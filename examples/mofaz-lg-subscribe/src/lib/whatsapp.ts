import { SITE } from '../data/site'
import type { Product } from '../data/products'
import { headline, planLine, thenLine } from '../data/pricing'

export const DURATIONS = ['Not sure yet, please advise', '3 years', '5 years', '7 years'] as const

export type Enquiry = {
  name: string
  phone: string
  product: string
  model: string
  monthly: string
  duration: string
  location: string
  note: string
}

export const waUrl = (text: string) => `https://wa.me/${SITE.whatsappIntl}?text=${encodeURIComponent(text)}`

export const GENERAL_MESSAGE = 'Hi MOFAZZ, saya berminat untuk LG Subscribe. Boleh bantu saya?'

const monthlyText = (p: Product) => {
  const h = headline(p)
  if (!h) return 'Monthly price on request'
  const first = h.months ? `RM ${h.price} / month for the first ${h.months} months` : `RM ${h.price} / month`
  return [first, thenLine(h), planLine(h) && `(${planLine(h)})`].filter(Boolean).join(', ').replace(', (', ' (') + `. First 12 months: RM ${h.total12}`
}

export const enquiryFromProduct = (p: Product): Enquiry => ({
  name: '',
  phone: '',
  product: p.name,
  model: p.model,
  monthly: monthlyText(p),
  duration: DURATIONS[0],
  location: '',
  note: '',
})

export const buildOrderMessage = (e: Enquiry) =>
  [
    'Hi MOFAZZ, saya berminat untuk LG Subscribe.',
    `Product: ${e.product}`,
    `Model: ${e.model}`,
    `Monthly Subscription: ${e.monthly}`,
    `Subscription Duration: ${e.duration}`,
    `Nama: ${e.name.trim()}`,
    `Lokasi: ${e.location.trim()}`,
    `No. Telefon: ${e.phone.trim()}`,
    ...(e.note.trim() ? [`Mesej: ${e.note.trim()}`] : []),
    'Saya ingin mendapatkan maklumat lanjut dan membuat semakan kelayakan.',
    'Terima kasih.',
  ].join('\n')

// Accepts 01x-xxxxxxx style mobile numbers, with or without +60 / 60 and separators.
const MY_MOBILE = /^(?:\+?60|0)1\d{8,9}$/

export const validateEnquiry = (e: Enquiry) => {
  const errors: Partial<Record<'name' | 'phone' | 'location', string>> = {}
  if (e.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!MY_MOBILE.test(e.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter a Malaysian mobile number, for example 012 345 6789.'
  if (e.location.trim().length < 2) errors.location = 'Enter your area, for example Bangi or Kajang.'
  return errors
}
