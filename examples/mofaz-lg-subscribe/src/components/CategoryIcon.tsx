import type { CategoryId } from '../data/products'
import { CATEGORY_ICON } from './icons'

const B = import.meta.env.BASE_URL
// The icons LG Malaysia uses on its LG Subscribe category bar. LG has none for massage chairs, so that one stays a line icon.
const LG_ICON: Partial<Record<CategoryId | 'all', string>> = {
  all: 'all', refrigerators: 'refrigerators', 'washer-dryers': 'washer-dryers', washtower: 'washer-dryers',
  'residential-air-conditioners': 'residential-air-conditioners', 'water-purifiers': 'water-purifiers', 'air-purifiers': 'air-purifiers',
  tvs: 'tvs', soundbars: 'soundbars', 'portable-speakers': 'portable-speakers', 'vacuum-cleaners': 'vacuum-cleaners',
  styler: 'styler', dehumidifiers: 'dehumidifiers', dishwashers: 'dishwashers', 'microwave-ovens': 'microwave-ovens',
}

export function CategoryIcon({ id, size = 24, className = '' }: { id: CategoryId | 'all'; size?: number; className?: string }) {
  const file = LG_ICON[id]
  if (file) return <img src={`${B}lg/icons/${file}.svg`} width={size} height={size} alt="" draggable={false} className={`shrink-0 ${className}`} />
  const Fallback = CATEGORY_ICON[id as CategoryId]
  return <Fallback size={size} strokeWidth={1.5} className={`shrink-0 ${className}`} />
}
