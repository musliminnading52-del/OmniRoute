import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, MessageCircle, Search, X } from 'lucide-react'
import { CATEGORIES, type CategoryId } from '../data/products'
import { SITE } from '../data/site'
import { GENERAL_MESSAGE, waUrl } from '../lib/whatsapp'
import { useActions } from '../ctx'
import { btn, Container } from './ui'

const NAV: { label: string; cat?: CategoryId | 'all'; href?: string }[] = [
  { label: 'Home', href: '#home' },
  { label: 'All Products', cat: 'all' },
  { label: 'Refrigerator', cat: 'refrigerators' },
  { label: 'Washing Machine', cat: 'washing-machines' },
  { label: 'WashTower', cat: 'washtower' },
  { label: 'Air Conditioner', cat: 'air-conditioners' },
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

  const link = 'group relative whitespace-nowrap py-2 text-sm font-medium text-ink/80 transition hover:text-ink'
  const underline = 'absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100'

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-[0_1px_0_var(--color-line),0_8px_24px_-12px_rgba(0,0,0,.15)]' : ''}`}>
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3" aria-label={`${SITE.brand}, home`}>
          <span className="grid size-10 place-items-center rounded-xl bg-brand text-lg font-black text-white">M</span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight">MOFAZ</span>
            <span className="block text-[11px] font-medium text-mute">LG Subscribe · Kipmall Bangi</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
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
              <a
                key={n.label} className={link} href={n.href ?? '#catalogue'}
                onClick={n.cat ? (e) => { e.preventDefault(); goCategory(n.cat!) } : undefined}
              >
                {n.label}<span className={underline} />
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-1.5">
          <button aria-label="Search products" onClick={() => goCategory('all', true)} className="grid size-11 place-items-center rounded-full transition hover:bg-soft">
            <Search size={20} strokeWidth={1.75} />
          </button>
          <a aria-label="Chat on WhatsApp" href={waUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full text-wa transition hover:bg-soft">
            <MessageCircle size={20} strokeWidth={1.75} />
          </a>
          <span className="hidden sm:block"><button onClick={() => openOrder(null)} className={`${btn.base} ${btn.red}`}>Order now</button></span>
          <button aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full transition hover:bg-soft xl:hidden">
            {open ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile" className="overflow-hidden border-t border-line bg-white xl:hidden"
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25 }}
          >
            <Container className="flex flex-col py-3">
              {NAV.map((n) => (
                <a
                  key={n.label} href={n.href ?? '#catalogue'} className="border-b border-line/70 py-3.5 text-base font-medium"
                  onClick={(e) => { setOpen(false); if (n.cat) { e.preventDefault(); goCategory(n.cat) } }}
                >
                  {n.label}
                </a>
              ))}
              <button onClick={() => { setOpen(false); openOrder(null) }} className={`${btn.base} ${btn.red} mt-4`}>Order now</button>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
