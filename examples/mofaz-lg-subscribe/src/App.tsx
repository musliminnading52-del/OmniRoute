import { useCallback, useMemo, useState } from 'react'
import { PRIVACY, TERMS } from './data/content'
import type { CategoryId, Product } from './data/products'
import { ActionsCtx, type Actions } from './ctx'
import { Catalogue, ProductModal } from './components/Catalogue'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { OrderModal } from './components/OrderModal'
import { Benefits, Contact, Faq, FloatingWhatsApp, Footer, Promotions, Shop } from './components/Sections'
import { CareService, CategoryTiles, HowToSubscribe, LgTabs, ThreeBenefits, WhatIs } from './components/Home'
import { Dialog } from './components/ui'

export default function App() {
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [order, setOrder] = useState<{ open: boolean; product: Product | null }>({ open: false, product: null })
  const [detail, setDetail] = useState<Product | null>(null)
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)

  const actions = useMemo<Actions>(() => ({
    openOrder: (product) => setOrder({ open: true, product }),
    openDetail: setDetail,
    openLegal: setLegal,
    goCategory: (c, focusSearch) => {
      setCategory(c)
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
      if (focusSearch) setTimeout(() => document.getElementById('product-search')?.focus({ preventScroll: true }), 500)
    },
  }), [])
  const closeOrder = useCallback(() => setOrder((o) => ({ ...o, open: false })), [])
  const closeDetail = useCallback(() => setDetail(null), [])
  const closeLegal = useCallback(() => setLegal(null), [])

  return (
    <ActionsCtx.Provider value={actions}>
      <a href="#catalogue" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">Skip to products</a>
      <Header />
      <main>
        <Hero />
        <LgTabs />
        <HowToSubscribe />
        <WhatIs />
        <ThreeBenefits />
        <CategoryTiles />
        <Catalogue category={category} setCategory={setCategory} />
        <CareService />
        <Benefits />
        <Promotions />
        <Faq />
        <Shop />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ProductModal p={detail} onClose={closeDetail} />
      <OrderModal open={order.open} product={order.product} onClose={closeOrder} />
      <Dialog open={!!legal} onClose={closeLegal} title={legal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}>
        <h2 className="pr-10 text-2xl font-bold">{legal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}</h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-mute">
          {(legal === 'terms' ? TERMS : PRIVACY).map((t) => <p key={t}>{t}</p>)}
          <p className="text-xs">General wording for a small business site. Have it reviewed before relying on it.</p>
        </div>
      </Dialog>
    </ActionsCtx.Provider>
  )
}
