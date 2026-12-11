import { createContext, useContext } from 'react'
import type { CategoryId, Product } from './data/products'

export type Actions = {
  openOrder: (p: Product | null) => void // null = general enquiry
  openDetail: (p: Product) => void
  openLegal: (k: 'privacy' | 'terms') => void
  goCategory: (c: CategoryId | 'all', focusSearch?: boolean) => void
}
export const ActionsCtx = createContext<Actions>(null as unknown as Actions)
export const useActions = () => useContext(ActionsCtx)
