import {
  Brush, Coins, Droplets, Fan, Layers, MessageCircle, Package, Refrigerator, Search, Shirt, ShieldCheck,
  SlidersHorizontal, Sparkles, Speaker, Truck, Tv, UserCheck, WashingMachine, Wind, Wrench, type LucideIcon,
} from 'lucide-react'
import type { CategoryId } from '../data/products'

export const CATEGORY_ICON: Record<CategoryId, LucideIcon> = {
  refrigerators: Refrigerator,
  'washing-machines': WashingMachine,
  washtower: Layers,
  'air-conditioners': Fan,
  'water-purifiers': Droplets,
  'air-purifiers': Wind,
  tvs: Tv,
  soundbars: Speaker,
  'vacuum-cleaners': Brush,
  styler: Shirt,
  others: Package,
}

export const ICONS: Record<string, LucideIcon> = {
  coins: Coins, sparkles: Sparkles, wrench: Wrench, shield: ShieldCheck, sliders: SlidersHorizontal,
  message: MessageCircle, search: Search, check: UserCheck, truck: Truck,
}
