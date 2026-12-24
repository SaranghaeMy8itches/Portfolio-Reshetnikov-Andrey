import { useEffect, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { useLang } from '../i18n'
import type { Localized } from '../i18n'
import type { WorkImage } from '../data/content'

type Img = WorkImage & { caption?: Localized }

export function Lightbox({ imgs, index, onGo, onClose, title }: {
  title?: string
  imgs: Img[]
  index: number
  onGo: (n: number) => void
  onClose: () => void
}) {
  const { lang } = useLang()
  const [zoom, setZoom] = useState(false)
  const x0 = useRef<number | null>(null)
  const y0 = useRef(0)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const im = imgs[index]
  const many = imgs.length > 1
  const tall = Boolean(im.scroll)

  const go = (n: number) => {
    setZoom(false)
    onGo(n)
  }

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeBtn.current?.focus()
    return () => {
      document.documentElement.style.overflow = overflow
      before?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && many) go(index - 1)
      if (e.key === 'ArrowRight' && many) go(index + 1)
    }
    // capture: сработает раньше stopPropagation внутри портала
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  })

  const onTouchStart = (e: TouchEvent) => {
    x0.current = e.touches.length === 1 ? e.touches[0].clientX : null
    y0.current = e.touches[0].clientY
  }
  const onTouchEnd = (e: TouchEvent) => {
    if (x0.current === null || zoom || !many) return
    const dx = e.changedTouches[0].clientX - x0.current
    const dy = e.changedTouches[0].clientY - y0.current
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? index + 1 : index - 1)
    x0.current = null
  }

  return createPortal(
    // события портала всплывают по React-дереву: не пускаем их обратно в галерею
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? im.alt}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => { e.stopPropagation(); onTouchStart(e) }}
      onTouchEnd={(e) => { e.stopPropagation(); onTouchEnd(e) }}
    >
      <div className={'lb-stage' + (zoom ? ' is-zoom' : '') + (tall ? ' is-tall' : '')} onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={index} src={im.src} alt={im.alt} onClick={() => setZoom((z) => !z)} />
      </div>
      <button ref={closeBtn} className="lb-btn lb-close" type="button" aria-label={lang === 'ru' ? 'Закрыть' : 'Close'} onClick={onClose}>&#10005;</button>
      <div className="lb-bar">
        {many && <button className="lb-btn" type="button" aria-label={lang === 'ru' ? 'Назад' : 'Previous'} onClick={() => go((index - 1 + imgs.length) % imgs.length)}>&#8249;</button>}
        <span>
          {many && `${index + 1} / ${imgs.length} · `}
          {im.caption ? im.caption[lang] : title ?? im.alt}
        </span>
        {many && <button className="lb-btn" type="button" aria-label={lang === 'ru' ? 'Вперёд' : 'Next'} onClick={() => go((index + 1) % imgs.length)}>&#8250;</button>}
      </div>
    </div>,
    document.body,
  )
}
