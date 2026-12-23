import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ChevronLeft, ChevronRight, ExternalLink, Eye, LayoutGrid, MessageCircle, Rows3, Ruler, Search } from 'lucide-react'
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from '../data/products'
import { byCheapest, headline, offerLine, planLine, thenLine } from '../data/pricing'
import { LG_TOTAL_PRODUCTS, SITE } from '../data/site'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { CategoryIcon } from './CategoryIcon'
import { btn, Container, Dialog, Reveal, SectionHead } from './ui'

const norm = (s: string) => s.toLowerCase().replace(/[\s\-_.]/g, '')

function ProductArt({ p, big }: { p: Product; big?: boolean }) {
  const h = headline(p)
  const tag = h?.plan ? h.label : p.label // priced from the price list: show its offer, else LG's own label
  return (
    <div className="relative aspect-square overflow-hidden rounded-2xl bg-soft">
      {p.image ? (
        <img src={p.image} alt={p.name} loading="lazy" draggable={false} className="size-full object-contain p-4 mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div className="grid size-full place-items-center transition-transform duration-500 group-hover:scale-105">
          <div className="grid aspect-square w-[58%] place-items-center rounded-[28%] bg-white shadow-[0_16px_40px_-18px_rgba(0,0,0,.35)]">
            <CategoryIcon id={p.category} size={96} className="size-[55%]" />
          </div>
        </div>
      )}
      {tag && (
        <span className={`absolute left-3 top-3 max-w-[85%] rounded-full bg-white px-3 py-1 font-semibold text-brand shadow-sm ${big ? 'text-sm' : 'text-xs'}`}>{tag}</span>
      )}
    </div>
  )
}

function Price({ p }: { p: Product }) {
  const h = headline(p)
  if (!h) return <p className="text-base font-semibold text-ink">Monthly price on request</p>
  const promo = h.price < h.regular || h.months === null
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-3xl font-extrabold tracking-tight text-brand">RM {h.price}</span>
        <span className="text-sm font-medium text-mute">/ month</span>
        {h.price < h.regular && h.months !== null && <span className="text-sm text-mute line-through">RM {h.regular}</span>}
      </p>
      {promo && offerLine(h) && <p className="text-sm font-semibold text-ink">{offerLine(h)}</p>}
      <p className="mt-0.5 text-xs text-mute">{[thenLine(h), planLine(h)].filter(Boolean).join(' · ')}</p>
      <p className="mt-2 rounded-lg bg-brand/10 px-2.5 py-1.5 text-xs font-semibold text-ink">
        First 12 months: RM {h.total12.toLocaleString('en-MY')} <span className="font-normal text-mute">(about RM {h.avg12} / month)</span>
      </p>
    </div>
  )
}

function ProductCard({ p, className = '' }: { p: Product; className?: string }) {
  const { openOrder, openDetail } = useActions()
  const cat = CATEGORIES.find((c) => c.id === p.category)!
  return (
    <article className={`group flex flex-col rounded-[var(--radius-card)] border border-line bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(0,0,0,.4)] ${className}`}>
      <ProductArt p={p} />
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs font-medium text-mute">{cat.single}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug">{p.name}</h3>
        <p className="mt-1 text-sm text-mute">Model: <span className="font-medium text-ink">{p.model ?? 'To be confirmed'}</span></p>
        <p className="mt-2 flex items-start gap-1.5 text-sm"><Ruler size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-brand" /><span><span className="text-mute">Size: </span><span className="font-medium">{p.size}</span></span></p>
        <ul className="mt-2 min-h-[4.5rem] space-y-1 text-xs text-mute" aria-label="Key features">
          {p.usp.slice(0, 3).map((u) => <li key={u} className="flex gap-1.5"><Check size={14} strokeWidth={2} className="mt-px shrink-0 text-brand" /><span className="line-clamp-2">{u}</span></li>)}
        </ul>
        <div className="mt-3 min-h-[8.5rem]"><Price p={p} /></div>
        {!headline(p)?.plan && <p className="mt-2 text-xs text-mute">{p.coverage ? `Care and warranty: ${p.coverage}` : 'Subscription term: confirm with MOFAZZ'}</p>}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <button onClick={() => openDetail(p)} className={`${btn.base} ${btn.line} px-3 py-2.5`}><Eye size={16} strokeWidth={1.75} />Details</button>
          <button onClick={() => openOrder(p)} className={`${btn.base} ${btn.red} px-3 py-2.5`}>Order now</button>
        </div>
      </div>
    </article>
  )
}

function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-[var(--radius-card)] border border-line p-4 ${className}`} aria-hidden="true">
      <div className="aspect-square rounded-2xl bg-soft" />
      <div className="mt-4 h-3 w-1/3 rounded bg-soft" /><div className="mt-3 h-4 w-5/6 rounded bg-soft" />
      <div className="mt-3 h-6 w-1/2 rounded bg-soft" /><div className="mt-6 h-10 rounded-full bg-soft" />
    </div>
  )
}

const CARD_W = 'w-[78%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]'

function Slider({ items }: { items: Product[] }) {
  const el = useRef<HTMLDivElement>(null)
  const drag = useRef({ x: 0, left: 0, moved: false, down: false })
  const [pos, setPos] = useState({ active: 0, atStart: true, atEnd: false, ratio: 0, thumb: 1 })

  const measure = useCallback(() => {
    const e = el.current
    if (!e) return
    const max = e.scrollWidth - e.clientWidth
    const ratio = max > 0 ? e.scrollLeft / max : 0
    setPos({ active: Math.round(ratio * (items.length - 1)), atStart: e.scrollLeft < 4, atEnd: e.scrollLeft > max - 4, ratio, thumb: e.clientWidth / e.scrollWidth })
  }, [items.length])
  useEffect(() => { if (el.current) el.current.scrollLeft = 0; measure() }, [items, measure])

  const step = () => {
    const c = el.current?.firstElementChild as HTMLElement | undefined
    return c ? c.offsetWidth + 24 : 300
  }
  const by = (d: number) => el.current?.scrollBy({ left: d * step(), behavior: 'smooth' })
  const to = (n: number) => el.current?.scrollTo({ left: n * step(), behavior: 'smooth' })

  // Mouse drag; touch uses the browser's native swipe and momentum.
  const onMouseDown = (ev: React.MouseEvent) => {
    const e = el.current!
    drag.current = { x: ev.clientX, left: e.scrollLeft, moved: false, down: true }
    e.style.scrollSnapType = 'none'
    e.style.cursor = 'grabbing'
    const move = (m: MouseEvent) => {
      const dx = m.clientX - drag.current.x
      if (Math.abs(dx) > 5) drag.current.moved = true
      e.scrollLeft = drag.current.left - dx
    }
    const up = () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
      e.style.scrollSnapType = ''
      e.style.cursor = ''
      drag.current.down = false
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
  }

  return (
    <div className="relative">
      <div
        ref={el} onScroll={measure} onMouseDown={onMouseDown}
        onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false } }}
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [&_img]:select-none"
        role="region" aria-label="Products, swipe sideways" tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') by(1); if (e.key === 'ArrowLeft') by(-1) }}
      >
        {items.map((p) => <ProductCard key={p.id} p={p} className={`${CARD_W} shrink-0 snap-start`} />)}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        {items.length > 12 ? (
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-ink/15" aria-hidden="true">
            <span className="absolute inset-y-0 rounded-full bg-brand transition-[left] duration-150" style={{ width: `${pos.thumb * 100}%`, left: `${pos.ratio * (1 - pos.thumb) * 100}%` }} />
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Slide position">
            {items.map((p, n) => (
              <button key={p.id} aria-label={`Go to product ${n + 1}`} onClick={() => to(n)}
                className={`relative h-2 rounded-full transition-all duration-300 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] ${n === pos.active ? 'w-7 bg-brand' : 'w-2 bg-ink/20 hover:bg-ink/40'}`} />
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <button aria-label="Previous products" disabled={pos.atStart} onClick={() => by(-1)} className="press grid size-11 place-items-center rounded-full border border-line transition hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit"><ChevronLeft size={20} strokeWidth={1.75} /></button>
          <button aria-label="Next products" disabled={pos.atEnd} onClick={() => by(1)} className="press grid size-11 place-items-center rounded-full border border-line transition hover:bg-ink hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit"><ChevronRight size={20} strokeWidth={1.75} /></button>
        </div>
      </div>
    </div>
  )
}

export function Catalogue({ category, setCategory }: { category: CategoryId | 'all'; setCategory: (c: CategoryId | 'all') => void }) {
  const [query, setQuery] = useState('')
  const [view, setView] = useState<'slide' | 'grid'>('slide')
  const [sort, setSort] = useState<'cheapest' | 'default'>('cheapest')
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 450); return () => clearTimeout(t) }, [])

  const items = useMemo(() => {
    const q = norm(query)
    const list = PRODUCTS.filter((p) => (category === 'all' || p.category === category) && (!q || norm(`${p.name}${p.model ?? ''}${p.label ?? ''}`).includes(q)))
    return sort === 'cheapest' ? [...list].sort(byCheapest()) : list
  }, [category, query, sort])
  const count = (c: CategoryId) => PRODUCTS.filter((p) => p.category === c).length

  const chip = (active: boolean) => `press flex min-h-11 shrink-0 snap-start items-center gap-2 rounded-full border-2 px-4 py-2 text-sm font-medium transition ${active ? 'border-brand bg-brand/10 text-ink' : 'border-line bg-white hover:border-ink'}`
  // On phones the chip row scrolls sideways: keep the selected chip in view.
  const tabs = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const row = tabs.current
    const on = row?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!row || !on || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' })
  }, [category])

  return (
    <section id="catalogue" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHead title="All LG Subscribe Products" text={`Prices shown are the cheapest way to pay in the first 12 months, with LG Subscribe promotions valid ${SITE.promoPeriod}. Tap Order now to enquire on WhatsApp.`} />

        <div ref={tabs} className="no-scrollbar relative -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [mask-image:linear-gradient(to_right,#000_92%,transparent)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 md:[mask-image:none]" role="tablist" aria-label="Product categories">
          <button role="tab" aria-selected={category === 'all'} onClick={() => setCategory('all')} className={chip(category === 'all')}><CategoryIcon id="all" size={22} />All<span className="text-xs opacity-70">{PRODUCTS.length}</span></button>
          {CATEGORIES.map((c) => {
            return (
              <button key={c.id} role="tab" aria-selected={category === c.id} onClick={() => setCategory(c.id)} className={chip(category === c.id)}>
                <CategoryIcon id={c.id} size={22} />{c.label}<span className="text-xs opacity-70">{count(c.id)}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative block sm:w-96">
            <span className="sr-only">Search by model number or name</span>
            <Search size={18} strokeWidth={1.75} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
            <input id="product-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search model number, e.g. 55NU865BPSA"
              className="w-full rounded-full border border-line bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand" />
          </label>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <label className="flex items-center gap-2 text-sm text-mute">
              <span className="sr-only sm:not-sr-only">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as 'cheapest' | 'default')} className="rounded-full border border-line bg-white px-3 py-2 text-sm font-medium text-ink outline-none focus:border-brand">
                <option value="cheapest">Cheapest first</option>
                <option value="default">LG order</option>
              </select>
            </label>
            <p className="text-sm text-mute" aria-live="polite">{items.length} {items.length === 1 ? 'product' : 'products'}</p>
            <div className="flex rounded-full border border-line p-1" role="group" aria-label="Layout">
              {([['slide', Rows3, 'Slider'], ['grid', LayoutGrid, 'Grid']] as const).map(([v, Icon, label]) => (
                <button key={v} aria-pressed={view === v} aria-label={`${label} view`} onClick={() => setView(v)}
                  className={`grid size-9 place-items-center rounded-full transition ${view === v ? 'bg-ink text-white' : 'hover:bg-soft'}`}><Icon size={18} strokeWidth={1.75} /></button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="flex gap-6 overflow-hidden">{[0, 1, 2, 3].map((n) => <Skeleton key={n} className={`${CARD_W} shrink-0`} />)}</div>
          ) : items.length === 0 ? (
            <div className="rounded-[var(--radius-card)] bg-soft p-10 text-center">
              <p className="text-lg font-semibold">No product matches “{query}”.</p>
              <p className="mt-2 text-mute">Check the model number, or ask MOFAZZ. Some LG Subscribe models are not listed here yet.</p>
              <a href={waUrl(`${GENERAL_MESSAGE}\nSaya cari model: ${query}`)} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.wa} mt-5`}><MessageCircle size={18} strokeWidth={1.75} />Ask on WhatsApp</a>
            </div>
          ) : (
            <motion.div key={`${category}-${view}-${query}-${sort}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
              {view === 'slide' ? (
                <Slider items={items} />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
              )}
            </motion.div>
          )}
        </div>
        <Reveal><p className="mt-8 text-sm text-mute">Showing {PRODUCTS.length} of the {LG_TOTAL_PRODUCTS} products LG lists. Ask MOFAZZ about the rest, or see them on the <a className="font-medium text-brand underline" href={SITE.officialUrl} target="_blank" rel="noopener noreferrer">LG Malaysia site</a>.</p></Reveal>
      </Container>
    </section>
  )
}

export function ProductModal({ p, onClose }: { p: Product | null; onClose: () => void }) {
  const { openOrder } = useActions()
  const last = useRef(p)
  if (p) last.current = p
  const x = last.current
  return (
    <Dialog open={!!p} onClose={onClose} title={x?.name ?? 'Product'} wide>
      {x && (
        <div className="grid gap-8 md:grid-cols-2">
          <ProductArt p={x} big />
          <div className="flex flex-col pr-2">
            <p className="text-sm font-medium text-mute">{CATEGORIES.find((c) => c.id === x.category)!.single}</p>
            <h2 className="mt-1 text-2xl font-bold leading-snug">{x.name}</h2>
            <p className="mt-2 text-mute">Model: <span className="font-semibold text-ink">{x.model ?? 'To be confirmed'}</span></p>
            <p className="mt-3 flex items-start gap-2 text-sm"><Ruler size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-brand" /><span><span className="text-mute">Size: </span><span className="font-semibold">{x.size}</span>{x.sizeFrom === 'name' && <span className="block text-xs text-mute">As stated in LG's product name. Ask MOFAZZ for the full dimensions.</span>}</span></p>
            <div className="mt-4"><Price p={x} /></div>
            <ul className="mt-5 space-y-2">
              {x.coverage && <li className="flex gap-2 text-sm"><Check size={18} strokeWidth={2} className="shrink-0 text-brand" />Care and warranty: {x.coverage}</li>}
              {x.label && <li className="flex gap-2 text-sm font-medium"><Check size={18} strokeWidth={2} className="shrink-0 text-brand" />{x.label}</li>}
              {x.usp.map((u) => <li key={u} className="flex gap-2 text-sm"><Check size={18} strokeWidth={2} className="shrink-0 text-brand" />{u}</li>)}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-mute">{headline(x) ? `Prices and promotions follow LG Subscribe terms and need an eligibility check. Other plans and services are available: ask MOFAZZ. Checked ${SITE.pricesCheckedOn}.` : 'MOFAZZ will share the monthly price on WhatsApp.'}</p>
            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <button onClick={() => { onClose(); openOrder(x) }} className={`${btn.base} ${btn.red} flex-1`}>Order now</button>
              {x.sourceUrl && <a href={x.sourceUrl} target="_blank" rel="noopener noreferrer" className={`${btn.base} ${btn.line}`}>LG page<ExternalLink size={16} strokeWidth={1.75} /></a>}
            </div>
          </div>
        </div>
      )}
    </Dialog>
  )
}
