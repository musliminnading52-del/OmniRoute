import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useActions } from '../ctx'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { byCheapest, fromPrices, headline } from '../data/pricing'
import { SITE } from '../data/site'
import { btn, Container } from './ui'

const B = import.meta.env.BASE_URL
// The first slide shows today's cheapest deal, worked out from the live prices, so it never goes stale.
const BEST = [...PRODUCTS].sort(byCheapest())[0]
const BEST_H = headline(BEST)!
const FROM = fromPrices(PRODUCTS)
const cheapText = (['water-purifiers', 'refrigerators', 'washer-dryers', 'air-purifiers'] as const)
  .filter((c) => FROM[c] !== undefined)
  .map((c) => `${CATEGORIES.find((x) => x.id === c)!.label.toLowerCase()} from RM${FROM[c]}`)
  .join(', ')
const SLIDES = [
  {
    id: 'online', bg: '#f1ede6', light: true, cta: 'cheapest',
    title: `RM${BEST_H.price} a month${BEST_H.months ? ` for the first ${BEST_H.months} months` : ''}`,
    text: `Our cheapest LG Subscribe deal. Monthly prices: ${cheapText}. Promotions valid ${SITE.promoPeriod}.`,
  },
  { id: 'thinq', bg: '#ea2a22', light: false, cta: 'order', title: 'Manage your subscription hassle-free with LG ThinQ App!', text: 'Track deliveries, manage your subscription, customize your care service, and check payments history.' },
] as const
const SLIDE_MS = 7000

export function Hero() {
  const { openOrder, goCategory } = useActions()
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const run = playing && !hover && !reduce

  useEffect(() => {
    if (!run) return
    const t = setTimeout(() => setI((c) => (c + 1) % SLIDES.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [run, i])

  const go = (d: number) => setI((c) => (c + d + SLIDES.length) % SLIDES.length)
  const s = SLIDES[i]
  const ink = s.light ? 'text-ink' : 'text-white'

  return (
    <section id="home" aria-roledescription="carousel" aria-label="Featured offers" className="relative overflow-hidden"
      style={{ background: s.bg }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <AnimatePresence mode="wait">
        <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
          drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.12} aria-live="polite"
          onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1) }}
          className="relative touch-pan-y">
          <picture>
            <source media="(max-width: 767px)" srcSet={`${B}lg/promo-${s.id}-m.jpg`} />
            <img src={`${B}lg/promo-${s.id}.jpg`} alt="" draggable={false} fetchPriority="high"
              className="block h-auto w-full select-none md:h-[560px] md:object-cover md:object-[85%_center] lg:h-auto lg:max-h-[640px] lg:min-h-[480px]" />
          </picture>
          <div className="px-5 pb-16 pt-6 sm:px-8 md:absolute md:inset-0 md:flex md:items-center md:p-0">
            <Container className="w-full">
              <div className={`max-w-xl ${ink}`}>
                <h1 className="text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">{s.title}</h1>
                <p className="mt-3 text-base opacity-90 sm:text-lg">{s.text}</p>
                <button onClick={() => (s.cta === 'cheapest' ? goCategory('all') : openOrder(null))} className={`${btn.base} ${btn.red} mt-6 px-7 py-3.5`}>{s.cta === 'cheapest' ? 'See the cheapest deals' : 'Subscribe Now'}</button>
              </div>
            </Container>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <Container className="flex items-center gap-3 pb-4">
          <div className="flex flex-1 gap-1.5" role="tablist" aria-label="Choose slide">
            {SLIDES.map((x, n) => (
              <button key={x.id} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className="group h-9 flex-1 py-4">
                <span className={`relative block h-0.5 overflow-hidden ${s.light ? 'bg-ink/25' : 'bg-white/35'}`}>
                  <span key={`${i}-${run}`} className={`absolute inset-0 origin-left ${s.light ? 'bg-ink' : 'bg-white'}`}
                    style={n < i ? { transform: 'scaleX(1)' } : n === i ? (run ? { animation: `seg ${SLIDE_MS}ms linear forwards` } : { transform: 'scaleX(1)' }) : { transform: 'scaleX(0)' }} />
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center rounded-full bg-black/80 text-white">
            <button aria-label="Previous slide" onClick={() => go(-1)} className="press grid size-9 place-items-center"><ChevronLeft size={18} strokeWidth={1.75} /></button>
            <button aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)} className="press grid size-9 place-items-center">{playing ? <Pause size={16} strokeWidth={1.75} /> : <Play size={16} strokeWidth={1.75} />}</button>
            <button aria-label="Next slide" onClick={() => go(1)} className="press grid size-9 place-items-center"><ChevronRight size={18} strokeWidth={1.75} /></button>
          </div>
        </Container>
      </div>
    </section>
  )
}
