import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BENEFITS, FAQ } from '../data/content'
import { PRODUCTS, CATEGORIES, type Product } from '../data/products'
import { byCheapest, headline, niceDate, offerLine, planLine, thenLine } from '../data/pricing'
import { SITE } from '../data/site'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { ICONS } from './icons'
import { Navigation } from 'lucide-react'
import { btn, Container, Reveal, SectionHead } from './ui'

export function Benefits() {
  return (
    <section className="bg-white py-16 sm:py-24" id="why">
      <Container>
        <SectionHead title="Why subscribe through MOFAZZ" text="Some benefits come from the LG programme and some from MOFAZZ’s own assistance. Each card says which." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b, n) => {
            const Icon = ICONS[b.icon]
            return (
              <Reveal key={b.title} delay={(n % 3) * 0.06}>
                <div className="group h-full rounded-[var(--radius-card)] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-26px_rgba(0,0,0,.35)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white"><Icon size={24} strokeWidth={1.75} /></span>
                  <h3 className="mt-5 text-lg font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{b.text}</p>
                  <p className="mt-4 text-xs font-medium text-mute">{b.source === 'lg' ? 'LG programme' : 'MOFAZZ assistance'}</p>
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

// The three cheapest deals, one per category, picked from the live prices: they change as offers end.
export function Promotions() {
  const { openOrder, goCategory } = useActions()
  const deals = useMemo(() => {
    const seen = new Set<string>()
    const out: Product[] = []
    for (const p of [...PRODUCTS].sort(byCheapest())) {
      if (!headline(p)?.plan || seen.has(p.category)) continue
      seen.add(p.category)
      out.push(p)
      if (out.length === 3) break
    }
    return out
  }, [])
  return (
    <section id="promotions" className="bg-ink py-20 text-white">
      <Container>
        <Reveal className="mb-10 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Special LG Subscribe promotions</h2>
          <p className="mt-3 leading-relaxed text-white/70">The cheapest deals right now. Promotions change without notice, so confirm the current terms with MOFAZZ before you apply.</p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {deals.map((p, n) => {
            const h = headline(p)!
            const cat = CATEGORIES.find((c) => c.id === p.category)!
            return (
              <Reveal key={p.id} delay={n * 0.08}>
                <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-5 text-ink">
                  <div className="flex items-center gap-4">
                    <div className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-soft">
                      {p.image ? <img src={p.image} alt="" loading="lazy" className="size-full object-contain p-1 mix-blend-multiply" /> : <span className="text-xs font-bold text-brand">{cat.single}</span>}
                    </div>
                    <div><h3 className="font-semibold leading-snug">{p.name}</h3><p className="mt-1 text-xs text-mute">{p.model}</p></div>
                  </div>
                  <p className="mt-5 text-4xl font-extrabold text-brand">RM {h.price}<span className="text-base font-medium text-mute"> / month</span></p>
                  <p className="text-sm font-semibold">{offerLine(h)}</p>
                  <p className="text-xs text-mute">{[thenLine(h), planLine(h)].filter(Boolean).join(' · ')}</p>
                  <p className="mt-4 text-sm font-medium">{h.until ? `Valid until ${niceDate(h.until)}.` : 'Confirm the end date with MOFAZZ.'}</p>
                  <p className="mt-2 text-xs leading-relaxed text-mute">Subject to an eligibility check and LG Subscribe terms. First 12 months: RM {h.total12.toLocaleString('en-MY')} in total.</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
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
    <section id="faq" className="bg-beige py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead title="Questions we hear most" text="Short answers. Anything marked to confirm depends on the product, so ask MOFAZZ." />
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
                      <p className="pb-5 text-sm leading-relaxed text-mute">{f.a}{'confirm' in f && f.confirm && <span className="ml-2 rounded-full bg-brand/10 px-2.5 py-0.5 text-xs font-semibold text-brand">To confirm with MOFAZZ</span>}</p>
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

const B = import.meta.env.BASE_URL

export function Shop() {
  const { agent } = SITE
  return (
    <section id="store" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHead title="Visit our store" text="See the appliances in person at the LG Subscribe store in KipMall Bangi, and meet the MOFAZZ agent who will look after your application." />
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <figure className="overflow-hidden rounded-[var(--radius-card)] bg-beige">
              <img src={`${B}shop/store.webp`} alt="LG Subscribe store at Lot L2-33A, Level 2, KipMall Bangi, showing refrigerators, a massage chair, water purifiers and washers" loading="lazy" width={1360} height={765} className="aspect-[16/9] w-full object-cover" />
              <figcaption className="flex flex-wrap items-center justify-between gap-3 p-5">
                <span className="text-sm"><span className="block font-semibold">{SITE.location}</span><span className="text-mute">{SITE.directions}</span></span>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.red} py-2.5`}><Navigation size={16} strokeWidth={1.75} />Get directions</a>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-beige">
              <img src={`${B}shop/agent.webp`} alt="MOFAZZ LG Subscribe agent in a red MOFAZZ jacket beside an LG Subscribe sign" loading="lazy" width={1024} height={1535} className="aspect-[4/3] w-full object-cover object-[50%_28%]" />
              <div className="flex flex-1 flex-col p-5">
                {agent.name && <p className="text-lg font-bold">{agent.name}</p>}
                <p className={agent.name ? 'text-sm text-mute' : 'text-lg font-bold'}>{agent.role}</p>
                <p className="mt-1 flex items-center gap-2 text-sm"><img src={`${B}lg/icons/call.svg`} width={22} height={22} alt="" />{SITE.whatsappDisplay}</p>
                <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} mt-5 w-full`}><MessageCircle size={18} strokeWidth={1.75} />Chat with your agent</a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

export function Contact() {
  const socials = SITE.socials.filter((s) => s.href)
  return (
    <section id="contact" className="bg-beige2 py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Have questions? Let’s talk on WhatsApp.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-mute">Tell MOFAZZ which product you like. You get a reply with the current price, eligibility steps and installation details.</p>
          <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} mt-7 px-8 py-4`}><MessageCircle size={20} strokeWidth={1.75} />WhatsApp {SITE.whatsappDisplay}</a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[var(--radius-card)] bg-white p-7">
            <h3 className="text-lg font-bold">{SITE.brand.toUpperCase().replace(' LG SUBSCRIBE', '')} LG Subscribe Kipmall Bangi</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin size={20} strokeWidth={1.75} className="shrink-0 text-brand" /><span>{SITE.location}<br /><a className="inline-block py-2 font-medium text-brand underline" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions on Google Maps</a></span></li>
              <li className="flex gap-3"><Phone size={20} strokeWidth={1.75} className="shrink-0 text-brand" /><a href={`tel:+${SITE.whatsappIntl}`} className="inline-block py-2 font-medium">{SITE.whatsappDisplay}</a></li>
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
    <footer className="bg-ink pb-36 pt-14 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="text-xl font-extrabold">MOFAZZ</p>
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
          <p>MOFAZZ is a sales and customer assistance channel. It is not the official LG corporate website. LG and product names belong to LG Electronics.</p>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>© {new Date().getFullYear()} MOFAZZ LG Subscribe Kipmall Bangi</span>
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
    <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" aria-label="Chat with MOFAZZ on WhatsApp"
      className="wa-pulse fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-wa p-4 text-sm font-semibold text-white shadow-xl sm:px-5 sm:py-3.5 transition hover:bg-wa-dark sm:bottom-20 sm:right-6">
      <MessageCircle size={22} strokeWidth={1.75} /><span className="max-sm:sr-only">WhatsApp MOFAZZ</span>
    </a>
  )
}
