import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useLang } from '../i18n'
import { ui } from '../data/content'

export function Process({ children }: { children: ReactNode }) {
  const { lang } = useLang()
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef<HTMLDivElement>(null)

  // если раскрытый текст не помещается на экране, подвигаем страницу
  useEffect(() => {
    if (!open) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // ждём, пока панель раскроется, чтобы измерить её полную высоту
    const timer = window.setTimeout(() => {
      const el = root.current
      if (!el) return
      const gap = 24
      const rect = el.getBoundingClientRect()
      const nav = document.querySelector('nav')
      const top = Math.max(0, nav ? nav.getBoundingClientRect().bottom : 0) + gap
      const bottom = window.innerHeight - gap
      let delta = 0
      // вниз — не дальше, чем пока кнопка «Процесс» не упрётся в шапку
      if (rect.bottom > bottom) delta = Math.min(rect.bottom - bottom, rect.top - top)
      else if (rect.top < top) delta = rect.top - top
      if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: calm ? 'auto' : 'smooth' })
    }, calm ? 0 : 480)
    return () => window.clearTimeout(timer)
  }, [open])

  return (
    <div ref={root} className={open ? 'proc is-open' : 'proc'}>
      <button type="button" className="proc-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        {ui.process[lang]}
      </button>
      <div className="proc-panel" id={id}>
        <div>{children}</div>
      </div>
    </div>
  )
}
