import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BENEFITS, FAQ, PROMOTIONS, STEPS } from '../data/content'
import { PRODUCTS, CATEGORIES, priceLine, promoLine } from '../data/products'
import { SITE } from '../data/site'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { ICONS } from './icons'
import { btn, Container, Reveal, SectionHead } from './ui'

export function Benefits() {
  return (
    <section className="bg-soft py-20" id="why">
      <Container>
        <SectionHead title="Why MOFAZ LG Subscribe" text="Some benefits come from the LG programme and some from MOFAZ’s own assistance. Each card says which." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, n) => {
            const Icon = ICONS[b.icon]
            return (
              <Reveal key={b.title} delay={(n % 3) * 0.06}>
                <div className="group h-full rounded-[var(--radius-card)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-26px_rgba(0,0,0,.35)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white"><Icon size={24} strokeWidth={1.75} /></span>
                  <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{b.text}</p>
                  <p className="mt-4 text-xs font-medium text-mute">{b.source === 'lg' ? 'LG programme' : 'MOFAZ assistance'}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
        <p className="mt-6 text-sm text-mute">Benefits depend on the product and plan. Check the details of each product before you apply.</p>
      </Container>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how" className="py-20">
      <Container>
        <SectionHead title="How LG Subscribe works" />
        <ol className="relative grid gap-8 md:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-line md:block" aria-hidden="true" />
          {STEPS.map((s, n) => {
            const Icon = ICONS[s.icon]
            return (
              <Reveal key={s.title} delay={n * 0.1}>
                <li className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                  <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-brand text-white shadow-lg ring-8 ring-white"><Icon size={24} strokeWidth={1.75} /></span>
                  <div><h3 className="font-semibold">Step {n + 1}: {s.title}</h3><p className="mt-1 text-sm leading-relaxed text-mute">{s.text}</p></div>
                </li>
              </Reveal>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}

export function Promotions() {
  const { openOrder, goCategory } = useActions()
  return (
    <section id="promotions" className="bg-ink py-20 text-white">
      <Container>
        <Reveal className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Special LG Subscribe promotions</h2>
          <p className="mt-3 leading-relaxed text-white/70">Promotions change without notice. Confirm the current terms with MOFAZ before you apply.</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {PROMOTIONS.map((pr, n) => {
            const p = PRODUCTS.find((x) => x.id === pr.productId)
            if (!p) return null
            return (
              <Reveal key={pr.productId} delay={n * 0.08}>
                <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-5 text-ink">
                  <div className="flex items-center gap-4">
                    <div className="grid size-20 shrink-0 place-items-center rounded-2xl bg-soft"><span className="text-xs font-bold text-brand">{CATEGORIES.find((c) => c.id === p.category)!.single}</span></div>
                    <div><h3 className="font-semibold leading-snug">{pr.title}</h3><p className="mt-1 text-xs text-mute">{p.model}</p></div>
                  </div>
                  <p className="mt-5 text-3xl font-extrabold text-brand">{priceLine(p)}</p>
                  <p className="text-xs text-mute">{promoLine(p)}</p>
                  <p className="mt-4 text-sm font-medium">{pr.period}</p>
                  <p className="mt-2 text-xs leading-relaxed text-mute">{pr.terms}</p>
                  <div className="mt-auto flex gap-2 pt-5">
                    <button onClick={() => openOrder(p)} className={`${btn.base} ${btn.wa} flex-1 px-4 py-2.5`}><MessageCircle size={16} strokeWidth={1.75} />Enquire</button>
                    <button onClick={() => goCategory(p.category)} className={`${btn.base} ${btn.line} px-4 py-2.5`}>View range</button>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" className="py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead title="Questions we hear most" text="Short answers. Anything marked to confirm depends on the product, so ask MOFAZ." />
        <div className="divide-y divide-line border-y border-line">
          {FAQ.map((f, n) => {
            const isOpen = open === n
            return (
              <div key={f.q}>
                <h3>
                  <button aria-expanded={isOpen} aria-controls={`faq-${n}`} onClick={() => setOpen(isOpen ? null : n)} className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold transition hover:text-brand">
                    {f.q}<ChevronDown size={20} strokeWidth={1.75} className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${n}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                      <p className="pb-5 text-sm leading-relaxed text-mute">{f.a}{'confirm' in f && f.confirm && <span className="ml-2 rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">To confirm with MOFAZ</span>}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export function Contact() {
  const socials = SITE.socials.filter((s) => s.href)
  return (
    <section id="contact" className="bg-soft py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Have questions? Let’s talk on WhatsApp.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-mute">Tell MOFAZ which product you like. You get a reply with the current price, eligibility steps and installation details.</p>
          <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} mt-7 px-8 py-4`}><MessageCircle size={20} strokeWidth={1.75} />WhatsApp {SITE.whatsappDisplay}</a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[var(--radius-card)] bg-white p-7">
            <h3 className="text-lg font-bold">{SITE.brand.toUpperCase().replace(' LG SUBSCRIBE', '')} LG Subscribe Kipmall Bangi</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin size={20} strokeWidth={1.75} className="shrink-0 text-brand" /><span>{SITE.location}<br /><a className="font-medium text-brand underline" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a></span></li>
              <li className="flex gap-3"><Phone size={20} strokeWidth={1.75} className="shrink-0 text-brand" /><a href={`tel:+${SITE.whatsappIntl}`} className="font-medium">{SITE.whatsappDisplay}</a></li>
            </ul>
            {socials.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.line} px-4 py-2`}>{s.label}</a>)}</div>}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

export function Footer() {
  const { goCategory, openLegal } = useActions()
  const l = 'text-sm text-white/70 transition hover:text-white'
  return (
    <footer className="bg-ink pb-28 pt-14 text-white sm:pb-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="text-xl font-extrabold">MOFAZ</p>
            <p className="text-sm text-white/70">LG Subscribe · Kipmall Bangi</p>
            <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold"><MessageCircle size={18} strokeWidth={1.75} />{SITE.whatsappDisplay}</a>
          </div>
          <nav aria-label="Footer links" className="flex flex-col gap-2">
            <p className="mb-1 text-sm font-semibold">Explore</p>
            <a className={l} href="#home">Home</a><a className={l} href="#how">How it works</a><a className={l} href="#promotions">Promotions</a><a className={l} href="#faq">FAQ</a><a className={l} href="#contact">Contact</a>
          </nav>
          <nav aria-label="Product categories" className="flex flex-col gap-2 md:col-span-2 md:grid md:grid-cols-2">
            <p className="mb-1 text-sm font-semibold md:col-span-2">Categories</p>
            {CATEGORIES.map((c) => <button key={c.id} onClick={() => goCategory(c.id)} className={`${l} text-left`}>{c.label}</button>)}
          </nav>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/60">
          <p>MOFAZ is a sales and customer assistance channel. It is not the official LG corporate website. LG and product names belong to LG Electronics.</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} MOFAZ LG Subscribe Kipmall Bangi</span>
            <button onClick={() => openLegal('privacy')} className="underline hover:text-white">Privacy Policy</button>
            <button onClick={() => openLegal('terms')} className="underline hover:text-white">Terms &amp; Conditions</button>
          </p>
        </div>
      </Container>
    </footer>
  )
}

export function FloatingWhatsApp() {
  return (
    <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label="Chat with MOFAZ on WhatsApp"
      className="wa-pulse fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-wa px-5 py-3.5 text-sm font-semibold text-white shadow-xl transition hover:bg-wa-dark sm:bottom-6 sm:right-6">
      <MessageCircle size={22} strokeWidth={1.75} /><span>WhatsApp MOFAZ</span>
    </a>
  )
}
