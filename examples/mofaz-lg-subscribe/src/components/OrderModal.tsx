import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Check, MessageCircle } from 'lucide-react'
import type { Product } from '../data/products'
import { buildOrderMessage, DURATIONS, enquiryFromProduct, validateEnquiry, waUrl, type Enquiry } from '../lib/whatsapp'
import { btn, Dialog } from './ui'

const GENERAL: Product = { id: 'general', category: 'refrigerators', name: 'General LG Subscribe enquiry', model: 'To be confirmed', usp: [], size: '', sizeFrom: 'name' }

export function OrderModal({ product, open, onClose }: { product: Product | null; open: boolean; onClose: () => void }) {
  const p = product ?? GENERAL
  const [form, setForm] = useState<Enquiry>(() => enquiryFromProduct(p))
  const [errors, setErrors] = useState<ReturnType<typeof validateEnquiry>>({})
  const [sent, setSent] = useState<string | null>(null)

  useEffect(() => {
    if (open) { setForm(enquiryFromProduct(p)); setErrors({}); setSent(null) }
  }, [open, p.id])

  const set = (k: keyof Enquiry) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateEnquiry(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    const url = waUrl(buildOrderMessage(form))
    // Opened inside the click handler so mobile browsers do not treat it as a blocked popup.
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(url)
  }

  const field = 'w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-brand'
  const ro = 'w-full rounded-xl border border-line bg-soft px-4 py-3 text-sm text-ink/80'
  const Err = ({ id, msg }: { id: string; msg?: string }) => msg ? <p id={id} role="alert" className="mt-1 text-xs font-medium text-brand">{msg}</p> : null

  return (
    <Dialog open={open} onClose={onClose} title="Order enquiry via WhatsApp">
      <h2 className="pr-10 text-2xl font-bold">Order via WhatsApp</h2>
      <p className="mt-1 text-sm text-mute">This sends an enquiry to MOFAZZ. It is not a payment or a confirmed subscription.</p>

      {sent ? (
        <div className="mt-6 rounded-2xl bg-soft p-6 text-center" role="status">
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 380, damping: 14 }} className="mx-auto mb-3 grid size-14 place-items-center rounded-full bg-wa text-white"><Check size={28} strokeWidth={2.5} /></motion.span>
          <p className="font-semibold">WhatsApp should have opened with your message.</p>
          <p className="mt-1 text-sm text-mute">Press send in WhatsApp to reach MOFAZZ. Nothing is sent until you do.</p>
          <a href={sent} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} mt-5`}><MessageCircle size={18} strokeWidth={1.75} />Open WhatsApp again</a>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className="mb-1 block text-sm font-medium">Selected product</span><input readOnly value={form.product} className={ro} /></label>
          <label><span className="mb-1 block text-sm font-medium">Model number</span><input readOnly value={form.model} className={ro} /></label>
          <label><span className="mb-1 block text-sm font-medium">Monthly subscription</span><input readOnly value={form.monthly} className={ro} /></label>
          <label>
            <span className="mb-1 block text-sm font-medium">Your name *</span>
            <input value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby="e-name" className={`${field} ${errors.name ? 'border-brand' : 'border-line'}`} />
            <Err id="e-name" msg={errors.name} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Phone number *</span>
            <input value={form.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="012 345 6789" aria-invalid={!!errors.phone} aria-describedby="e-phone" className={`${field} ${errors.phone ? 'border-brand' : 'border-line'}`} />
            <Err id="e-phone" msg={errors.phone} />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Preferred subscription duration</span>
            <select value={form.duration} onChange={set('duration')} className={`${field} border-line`}>{DURATIONS.map((d) => <option key={d}>{d}</option>)}</select>
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Location / area *</span>
            <input value={form.location} onChange={set('location')} autoComplete="address-level2" placeholder="Bangi, Kajang…" aria-invalid={!!errors.location} aria-describedby="e-loc" className={`${field} ${errors.location ? 'border-brand' : 'border-line'}`} />
            <Err id="e-loc" msg={errors.location} />
          </label>
          <label className="sm:col-span-2"><span className="mb-1 block text-sm font-medium">Additional message (optional)</span><textarea value={form.note} onChange={set('note')} rows={3} className={`${field} border-line`} /></label>
          <button type="submit" className={`${btn.base} ${btn.wa} py-3.5 sm:col-span-2`}><MessageCircle size={18} strokeWidth={1.75} />Continue to WhatsApp</button>
        </form>
      )}
    </Dialog>
  )
}
