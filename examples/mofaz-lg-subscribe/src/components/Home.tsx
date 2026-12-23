import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { STEPS } from '../data/content'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { fromPrices } from '../data/pricing'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { CategoryIcon } from './CategoryIcon'
import { ICONS } from './icons'
import { btn, Container, Reveal } from './ui'

const B = import.meta.env.BASE_URL

const TABS = [
  { id: 'how', label: 'Subscription Service' },
  { id: 'care', label: 'Care Service' },
  { id: 'faq', label: 'How to Subscribe & FAQ' },
] as const

// Tab strip under the hero, as on the LG Subscribe page. The active tab follows the section in view.
export function LgTabs() {
  const [active, setActive] = useState<string>(TABS[0].id)
  useEffect(() => {
    const els = TABS.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-label="Sections" className="bg-white">
      <Container className="grid grid-cols-3">
        {TABS.map((t) => (
          <a key={t.id} href={`#${t.id}`} aria-current={active === t.id}
            className={`border-b-4 py-5 text-center text-sm font-semibold transition sm:py-7 sm:text-xl ${active === t.id ? 'border-brand text-ink' : 'border-transparent text-mute hover:text-ink'}`}>
            {t.label}
          </a>
        ))}
      </Container>
    </nav>
  )
}

export function HowToSubscribe() {
  const { openOrder } = useActions()
  return (
    <section id="how" className="bg-dark py-16 text-white sm:py-24">
      <Container>
        <Reveal><h2 className="text-center text-3xl font-bold sm:text-5xl">How to Subscribe</h2></Reveal>
        <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px bg-white/25 md:block" aria-hidden="true" />
          {STEPS.map((s, n) => {
            const Icon = ICONS[s.icon]
            return (
              <Reveal key={s.title} delay={n * 0.08}>
                <li className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                  <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-full bg-brand text-white ring-8 ring-dark"><Icon size={26} strokeWidth={1.75} /></span>
                  <div><h3 className="text-lg font-semibold">Step {n + 1}: {s.title}</h3><p className="mt-1 text-sm leading-relaxed text-white/70">{s.text}</p></div>
                </li>
              </Reveal>
            )
          })}
        </ol>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <button onClick={() => openOrder(null)} className={`${btn.base} ${btn.red} px-10 py-4`}>Subscribe Now</button>
          <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} px-8 py-4`}><MessageCircle size={18} strokeWidth={1.75} />WhatsApp MOFAZZ</a>
        </div>
      </Container>
    </section>
  )
}

export function WhatIs() {
  return (
    <section id="subscription" className="bg-beige py-16 sm:py-24">
      <Container className="text-center">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-5xl">What is LG Subscribe ?</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg">LG Subscribe is a household appliance subscription service that allows you to complete your home in a cost-effective way. A wide range of appliances from refrigerators to TVs are available to subscribe, making your place truly feel like a home.</p>
        </Reveal>
        <div className="no-scrollbar -mx-5 mt-12 flex justify-start gap-4 overflow-x-auto px-5 sm:mx-0 sm:justify-center sm:px-0" aria-label="Examples of LG Subscribe appliances">
          {(['refrigerators', 'washer-dryers', 'air-purifiers', 'tvs', 'water-purifiers'] as const).map((c, n) => {
            const p = PRODUCTS.find((x) => x.category === c && x.image)
            const shapes = ['rounded-[48%_52%_50%_50%/55%_45%_55%_45%]', 'rounded-t-[999px] rounded-b-[2rem]', 'rounded-[2rem]', 'rounded-[999px]', 'rounded-b-[999px] rounded-t-[2rem]']
            return (
              <div key={c} className={`grid size-40 shrink-0 place-items-center overflow-hidden bg-white sm:size-52 ${shapes[n]}`}>
                {p?.image && <img src={p.image} alt={p.name} loading="lazy" draggable={false} className="size-full object-contain p-3" />}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

const BENEFITS3 = [
  { n: '01', text: 'First in the market, offering 10 product lines in Malaysia.', img: 'benefit-1.jpg' },
  { n: '02', text: 'Varying hassle free maintenance care service from self-service, regular visit or combine maintenance.', img: 'benefit-2.jpg' },
  { n: '03', text: 'LG ThinQ accessible products to upgrade your lifestyle.', img: 'benefit-3.jpg' },
]
export function ThreeBenefits() {
  return (
    <section className="bg-beige2 py-16 sm:py-24">
      <Container>
        <Reveal><h2 className="text-3xl font-bold sm:text-5xl">3 Benefits of LG Subscribe</h2></Reveal>
        <div className="mt-12 space-y-12 sm:space-y-16">
          {BENEFITS3.map((b, n) => (
            <Reveal key={b.n}>
              <div className={`grid items-center gap-6 md:grid-cols-2 md:gap-14 ${n % 2 ? 'md:[&>div:first-child]:order-2' : ''}`}>
                <div className="overflow-hidden rounded-[2rem]"><img src={`${B}lg/${b.img}`} alt="" loading="lazy" className="aspect-[5/3] w-full object-cover" /></div>
                <div className="md:px-6"><p className="text-5xl font-extrabold sm:text-6xl">{b.n}</p><p className="mt-4 max-w-sm text-lg leading-relaxed sm:text-2xl">{b.text}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

export function CategoryTiles() {
  const { goCategory } = useActions()
  const from = fromPrices(PRODUCTS)
  return (
    <section className="bg-white pt-16 sm:pt-24">
      <Container>
        <Reveal><h2 className="text-3xl font-bold sm:text-5xl">Product Category</h2></Reveal>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          <button onClick={() => goCategory('all')} className="press group flex flex-col items-center gap-3 rounded-2xl bg-beige p-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-beige2">
            <span className="grid size-14 place-items-center rounded-full bg-white"><CategoryIcon id="all" size={34} /></span>All
          </button>
          {CATEGORIES.map((c) => {
            return (
              <button key={c.id} onClick={() => goCategory(c.id)} className="press group flex flex-col items-center gap-3 rounded-2xl bg-beige p-4 text-center text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-beige2">
                <span className="grid size-14 place-items-center rounded-full bg-white transition-transform duration-300 group-hover:scale-110"><CategoryIcon id={c.id} size={34} /></span>{c.label}{from[c.id] !== undefined && <span className="text-xs font-bold text-brand">from RM{from[c.id]} / month</span>}
              </button>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

const CARE = [
  { title: 'Water Purifier Care Service', text: 'Feel safe without worrying about daily water hygiene.', points: ['Self-Service Guide: change the filter yourself, step by step', 'Filter delivery for self-service customers'] },
  { title: 'Air Purifier Care Service', text: 'Clean care from filter replacement to difficult-to-manage corners.', points: ['Filter Replacement', 'Clean Booster Cleaning', 'Total Cleaning', 'Steam Cleaning'] },
  { title: 'More appliances', text: 'Care services also cover the Styler, air conditioner, vacuum, washer, dryer, refrigerator, dehumidifier and dishwasher.', points: ['Services differ by product and plan'] },
]
export function CareService() {
  return (
    <section id="care" className="bg-beige py-16 sm:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-bold sm:text-5xl">Care Easy with LG Subscribe</h2>
          <p className="mt-5 text-base leading-relaxed sm:text-lg">With LG Subscribe, keeping your appliances in top shape is easy. LG’s experts provide regular visitation care services or self-care kits to help you maintain your appliances. The service includes an extended warranty.</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
            {['Filter / consumable replacement', 'Interior / exterior total cleaning', 'Product performance inspection'].map((t) => <li key={t} className="rounded-full bg-white px-4 py-2">{t}</li>)}
          </ul>
        </Reveal>
        <Reveal><h3 className="mt-14 text-2xl font-bold sm:text-3xl">Care Services for LG Subscribe Appliances</h3></Reveal>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {CARE.map((c, n) => (
            <motion.div key={c.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: n * 0.08 }} className="rounded-[var(--radius-card)] bg-white p-6">
              <h4 className="text-lg font-bold">{c.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-mute">{c.text}</p>
              <ul className="mt-4 space-y-2 text-sm">{c.points.map((p) => <li key={p} className="flex gap-2"><ArrowRight size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-brand" />{p}</li>)}</ul>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-sm text-mute">Care terms are set by LG and differ by product. Ask MOFAZZ to confirm what applies to your appliance.</p>
      </Container>
    </section>
  )
}
