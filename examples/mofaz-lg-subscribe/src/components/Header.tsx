import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, MessageCircle, Search, X } from 'lucide-react'
import { CATEGORIES, type CategoryId } from '../data/products'
import { SITE } from '../data/site'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { btn, Container } from './ui'

const NAV: { label: string; cat?: CategoryId | 'all'; href?: string }[] = [
  { label: 'Home', href: '#home' },
  { label: 'All Products', cat: 'all' },
  { label: 'Refrigerator', cat: 'refrigerators' },
  { label: 'Washing Machine', cat: 'washer-dryers' },
  { label: 'WashTower', cat: 'washtower' },
  { label: 'Air Conditioner', cat: 'residential-air-conditioners' },
  { label: 'Water Purifier', cat: 'water-purifiers' },
  { label: 'TV & Audio', cat: 'tvs' },
  { label: 'Contact', href: '#contact' },
]

export function Header() {
  const { goCategory, openOrder } = useActions()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const link = 'group relative whitespace-nowrap py-2 text-sm font-semibold text-ink transition hover:text-brand'
  const underline = 'absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100'

  return (
    <>
      <header className={`sticky top-0 z-50 bg-beige transition-shadow ${scrolled ? 'shadow-[0_8px_24px_-14px_rgba(0,0,0,.35)]' : ''}`}>
        <Container className="flex items-center justify-between gap-2 py-3 xl:pb-0">
          <a href="#home" className="flex items-center gap-2.5" aria-label={`${SITE.brand}, home`}>
            <span className="grid size-9 place-items-center rounded-xl bg-brand text-base font-black text-white">M</span>
            <span className="leading-none">
              <span className="block text-lg font-extrabold tracking-tight">MOFAZZ</span>
              <span className="mt-0.5 hidden text-xs font-medium text-mute sm:block">LG Subscribe · Kipmall Bangi</span>
            </span>
          </a>
            <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
            <a href={SITE.officialUrl} target="_blank" rel="noopener noreferrer" className="mr-1 hidden items-center gap-1 text-xs font-medium text-ink/80 hover:text-ink lg:flex">Official LG Subscribe<ArrowUpRight size={14} strokeWidth={1.75} /></a>
            <button aria-label="Search products" onClick={() => goCategory('all', true)} className="press hidden size-10 place-items-center rounded-full bg-white shadow-sm sm:grid xl:hidden"><Search size={18} strokeWidth={1.75} /></button>
            <a aria-label="Chat on WhatsApp" href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="press hidden size-10 place-items-center rounded-full text-wa hover:bg-white sm:grid xl:hidden"><MessageCircle size={22} strokeWidth={1.75} /></a>
            <button onClick={() => openOrder(null)} className={`${btn.base} ${btn.red} px-4 py-2.5 sm:px-5`}>Order now</button>
          </div>
          <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} className="press grid size-11 place-items-center rounded-full xl:hidden">
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </Container>
        <Container className="hidden h-14 items-center justify-between gap-4 xl:flex">
          <nav aria-label="Main" className="flex items-center gap-5">
            {NAV.map((n) =>
              n.cat === 'all' ? (
                <div key={n.label} className="group/dd relative">
                  <button className={`${link} flex items-center gap-1`} onClick={() => goCategory('all')}>
                    {n.label}<ChevronDown size={14} strokeWidth={2} className="transition group-hover/dd:rotate-180 group-focus-within/dd:rotate-180" />
                    <span className={underline} />
                  </button>
                  <div className="invisible absolute left-1/2 top-full w-72 -translate-x-1/2 translate-y-2 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100">
                    {CATEGORIES.map((c) => (
                      <button key={c.id} onClick={() => goCategory(c.id)} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-soft">{c.label}</button>
                    ))}
                  </div>
                </div>
              ) : (
                <a key={n.label} className={link} href={n.href ?? '#catalogue'} onClick={n.cat ? (e) => { e.preventDefault(); goCategory(n.cat!) } : undefined}>
                  {n.label}<span className={underline} />
                </a>
              ),
            )}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => goCategory('all', true)} className="flex h-10 w-44 items-center gap-2 rounded-full bg-white px-4 text-sm text-mute shadow-sm transition hover:shadow xl:w-10 xl:justify-center xl:px-0 2xl:w-56 2xl:justify-start 2xl:px-4" aria-label="Search products">
              <Search size={18} strokeWidth={1.75} className="shrink-0 text-ink" /><span className="xl:hidden 2xl:inline">Search</span>
            </button>
            <a aria-label="Chat on WhatsApp" href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="press grid size-10 place-items-center rounded-full text-wa transition hover:bg-white"><MessageCircle size={22} strokeWidth={1.75} /></a>
          </div>
        </Container>
        <AnimatePresence>
          {open && (
            <motion.nav aria-label="Mobile" className="overflow-hidden border-t border-beige2 bg-beige xl:hidden" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25 }}>
              <Container className="flex flex-col py-2">
                {NAV.map((n) => (
                  <a key={n.label} href={n.href ?? '#catalogue'} className="border-b border-beige2 py-3.5 text-base font-semibold"
                    onClick={(e) => { setOpen(false); if (n.cat) { e.preventDefault(); goCategory(n.cat) } }}>{n.label}</a>
                ))}
                <button onClick={() => { setOpen(false); goCategory('all', true) }} className="flex items-center gap-2 border-b border-beige2 py-3.5 text-left text-base font-semibold"><Search size={18} strokeWidth={1.75} />Search products</button>
                <a href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center gap-2 border-b border-beige2 py-3.5 text-base font-semibold text-wa"><MessageCircle size={18} strokeWidth={1.75} />WhatsApp MOFAZZ</a>
                <button onClick={() => { setOpen(false); openOrder(null) }} className={`${btn.base} ${btn.red} my-4`}>Order now</button>
              </Container>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <div className="hidden bg-beige2 text-xs text-ink/80 sm:block">
        <Container className="flex h-10 items-center gap-1.5"><a href="#home" className="hover:underline">Home</a><ChevronRight size={14} strokeWidth={1.75} />LG Subscribe</Container>
      </div>
    </>
  )
}
