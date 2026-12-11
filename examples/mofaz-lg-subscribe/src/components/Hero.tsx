import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { CATEGORY_ICON } from './icons'
import { btn, Container } from './ui'

const cheapestTv = Math.min(...PRODUCTS.filter((p) => p.category === 'tvs' && p.monthly).map((p) => p.monthly!))

type Slide = { title: string; text: string; cta: string; cat: 'all' | 'tvs' | 'washing-machines'; icons: (keyof typeof CATEGORY_ICON)[]; tag: string }
const SLIDES: Slide[] = [
  {
    title: 'Upgrade Your Home. Subscribe The Smarter Way.',
    text: 'Enjoy premium LG home appliances with affordable monthly subscriptions. Get the products you love without paying the full price upfront.',
    cta: 'Explore products', cat: 'all', icons: ['refrigerators', 'washing-machines', 'tvs'], tag: 'LG home appliances',
  },
  {
    title: `Smart TVs from RM${cheapestTv} a month.`,
    text: 'LG NANO 4K UHD AI NU86 in 50, 55 and 65 inch, with 5 years warranty. Promo price applies to the first 9 months.',
    cta: 'See TVs', cat: 'tvs', icons: ['tvs', 'soundbars', 'tvs'], tag: `From RM${cheapestTv} / month`,
  },
  {
    title: 'Laundry and fridges with up to 7 years care.',
    text: 'Front load washers, washer dryers and a 664L side by side fridge, each with its care period listed.',
    cta: 'See washers', cat: 'washing-machines', icons: ['washing-machines', 'refrigerators', 'washing-machines'], tag: 'Up to 7 years care',
  },
]

export function Hero() {
  const { goCategory } = useActions()
  const reduce = useReducedMotion()
  const [[i, dir], setPage] = useState<[number, number]>([0, 0])
  const [paused, setPaused] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 70])

  const go = (d: number) => setPage(([c]) => [(c + d + SLIDES.length) % SLIDES.length, d])
  useEffect(() => {
    if (paused || reduce) return
    const t = setInterval(() => go(1), 6500)
    return () => clearInterval(t)
  }, [paused, reduce])

  const s = SLIDES[i]
  return (
    <section
      id="home" ref={ref} aria-roledescription="carousel" aria-label="Featured offers"
      className="relative overflow-hidden bg-soft"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    >
      <Container className="relative min-h-[600px] py-12 sm:min-h-[580px] lg:py-0">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={i} custom={dir} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15}
            onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1) }}
            variants={{ in: (d: number) => ({ opacity: 0, x: d * 60 }), on: { opacity: 1, x: 0 }, out: (d: number) => ({ opacity: 0, x: d * -60 }) }}
            initial="in" animate="on" exit="out" transition={{ duration: 0.4, ease: 'easeOut' }}
            aria-live="polite"
            className="grid min-h-[600px] touch-pan-y items-center gap-10 pb-16 lg:min-h-[580px] lg:grid-cols-[1.1fr_1fr] lg:pb-0"
          >
            <div>
              <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand shadow-sm">{s.tag}</span>
              <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{s.title}</h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-mute sm:text-lg">{s.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => goCategory(s.cat)} className={`${btn.base} ${btn.red} px-7 py-3.5`}>{s.cta}</button>
                <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} px-7 py-3.5`}>
                  <MessageCircle size={18} strokeWidth={1.75} />WhatsApp us
                </a>
              </div>
            </div>

            <motion.div style={reduce ? undefined : { y }} className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
              <div className="absolute inset-[6%] rounded-full bg-white" />
              <div className="absolute inset-[18%] rounded-full bg-brand/10" />
              {s.icons.map((k, n) => {
                const Icon = CATEGORY_ICON[k]
                const pos = ['left-0 top-[8%] size-[44%]', 'right-0 top-[30%] size-[48%]', 'bottom-0 left-[14%] size-[38%]'][n]
                return (
                  <motion.div
                    key={n} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + n * 0.1 }}
                    className={`absolute grid place-items-center rounded-[28%] bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,.35)] ring-1 ring-line ${pos}`}
                  >
                    <Icon className="size-1/2 text-brand" strokeWidth={1} />
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-6 left-5 right-5 flex items-center justify-between sm:left-8 sm:right-8">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
            {SLIDES.map((_, n) => (
              <button
                key={n} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`}
                onClick={() => setPage([n, n > i ? 1 : -1])}
                className={`h-2.5 rounded-full transition-all duration-300 ${n === i ? 'w-8 bg-brand' : 'w-2.5 bg-ink/25 hover:bg-ink/50'}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button aria-label="Previous slide" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full bg-white shadow transition hover:bg-ink hover:text-white"><ChevronLeft size={20} strokeWidth={1.75} /></button>
            <button aria-label="Next slide" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full bg-white shadow transition hover:bg-ink hover:text-white"><ChevronRight size={20} strokeWidth={1.75} /></button>
          </div>
        </div>
      </Container>
    </section>
  )
}
