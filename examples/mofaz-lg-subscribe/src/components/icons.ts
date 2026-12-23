import {
  Armchair, Brush, Coins, Droplets, Fan, Layers, MessageCircle, Microwave, Refrigerator, Search, Shirt, ShieldCheck,
  SlidersHorizontal, Sparkles, Speaker, Truck, Tv, UserCheck, Utensils, Volume2, WashingMachine, Waves, Wind, Wrench, type LucideIcon,
} from 'lucide-react'
import type { CategoryId } from '../data/products'

export const CATEGORY_ICON: Record<CategoryId, LucideIcon> = {
  refrigerators: Refrigerator,
  'washer-dryers': WashingMachine,
  washtower: Layers,
  'residential-air-conditioners': Fan,
  'water-purifiers': Droplets,
  'air-purifiers': Wind,
  tvs: Tv,
  soundbars: Speaker,
  'portable-speakers': Volume2,
  'vacuum-cleaners': Brush,
  styler: Shirt,
  dehumidifiers: Waves,
  dishwashers: Utensils,
  'microwave-ovens': Microwave,
  'massage-chairs': Armchair,
}

export const ICONS: Record<string, LucideIcon> = {
  coins: Coins, sparkles: Sparkles, wrench: Wrench, shield: ShieldCheck, sliders: SlidersHorizontal,
  message: MessageCircle, search: Search, check: UserCheck, truck: Truck,
}
