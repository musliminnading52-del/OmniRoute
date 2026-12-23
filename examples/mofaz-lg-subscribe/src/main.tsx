import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import './index.css'

// Ripple on any element with the .press class. Skipped when the visitor prefers reduced motion.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
document.addEventListener('pointerdown', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('.press')
  if (!el || reduceMotion.matches || el.hasAttribute('disabled')) return
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
  const r = el.getBoundingClientRect()
  const d = Math.max(r.width, r.height) * 2
  const dot = document.createElement('span')
  dot.className = 'press-ripple'
  dot.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`
  el.appendChild(dot)
  setTimeout(() => dot.remove(), 650)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)
