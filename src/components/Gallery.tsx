import { useRef, useState } from 'react'
import type { KeyboardEvent, TouchEvent } from 'react'
import type { WorkImage } from '../data/content'
import { Lightbox } from './Lightbox'
import { useLang } from '../i18n'

export function Gallery({ imgs, onChange, title }: { imgs: WorkImage[]; onChange?: (index: number) => void; title?: string }) {
  const { lang } = useLang()
  const [i, setI] = useState(0)
  const x0 = useRef<number | null>(null)
  const y0 = useRef(0)
  const [full, setFull] = useState(false)
  const swiped = useRef(false)
  const count = imgs.length
  const go = (n: number) => {
    const next = ((n % count) + count) % count
    setI(next)
    onChange?.(next)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if ((e.key === 'Enter' || e.key === ' ') && !(e.target as HTMLElement).closest('button')) {
      e.preventDefault()
      setFull(true)
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(i - 1)
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(i + 1)
    }
  }
  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    x0.current = e.touches[0].clientX
    y0.current = e.touches[0].clientY
    swiped.current = false
  }
  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (x0.current === null) return
    const dx = e.changedTouches[0].clientX - x0.current
    const dy = e.changedTouches[0].clientY - y0.current
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      swiped.current = true
      go(dx < 0 ? i + 1 : i - 1)
    }
    x0.current = null
  }

  return (
    <div
      className="gallery"
      data-gallery
      tabIndex={0}
      onKeyDown={onKey}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="gallery-track"
        style={{ transform: `translateX(${-i * 100}%)` }}
        onClick={() => {
          if (!swiped.current) setFull(true)
          swiped.current = false
        }}
      >
        {imgs.map((im, n) =>
          im.scroll ? (
            // высокий макет: прокручивается внутри рамки, а не обрезается
            <div key={n} className="gal-scroll" tabIndex={n === i ? 0 : -1}>
              <img src={im.src} alt={im.alt} loading="lazy" />
            </div>
          ) : (
            <img key={n} className={im.cls} src={im.src} alt={im.alt} loading="lazy" />
          ),
        )}
      </div>
      {count > 1 && (
        <>
          <button
            className="gal-btn gal-prev"
            type="button"
            aria-label={lang === 'ru' ? 'Предыдущее изображение' : 'Previous image'}
            onClick={(e) => {
              e.stopPropagation()
              go(i - 1)
            }}
          >
            &#8249;
          </button>
          <button
            className="gal-btn gal-next"
            type="button"
            aria-label={lang === 'ru' ? 'Следующее изображение' : 'Next image'}
            onClick={(e) => {
              e.stopPropagation()
              go(i + 1)
            }}
          >
            &#8250;
          </button>
          <div className="gal-dots" role="tablist" aria-label={lang === 'ru' ? 'Слайды' : 'Slides'}>
            {imgs.map((_, n) => (
              <button
                key={n}
                type="button"
                role="tab"
                aria-label={(lang === 'ru' ? 'Слайд ' : 'Slide ') + (n + 1)}
                aria-selected={n === i}
                onClick={(e) => {
                  e.stopPropagation()
                  go(n)
                }}
              />
            ))}
          </div>
        </>
      )}
      <span className="gal-full" aria-hidden="true">&#10530;</span>
      {full && <Lightbox title={title} imgs={imgs} index={i} onGo={go} onClose={() => setFull(false)} />}
    </div>
  )
}
