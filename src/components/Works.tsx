import { useState } from 'react'
import { useLang } from '../i18n'
import { works, ui, type Work } from '../data/content'
import { Gallery } from './Gallery'
import { Process } from './Process'
import { T } from './T'

function WorkCard({ work }: { work: Work }) {
  const { lang } = useLang()
  const [slide, setSlide] = useState(0)

  return (
    <article className="work" data-speed={work.speed} data-rot={work.rot}>
      <div className="work-visual">
        <Gallery imgs={work.imgs} onChange={setSlide} title={work.title[lang].replace(/<br\s*\/?>/g, ' ')} />
      </div>
      {work.imgs.length > 1 && (
        <p className="work-count" aria-live="polite">
          {slide + 1} / {work.imgs.length}
        </p>
      )}
      <div className="work-body">
        {/* Заголовок может содержать <br> */}
        <T as="h3" className={work.h3Long ? 'h3-long' : undefined} value={work.title} />
        <p>{work.desc[lang]}</p>
        <Process>
          <ol>
            {work.steps.map((s, i) => (
              <li key={i}>{s[lang]}</li>
            ))}
          </ol>
        </Process>
      </div>
    </article>
  )
}

export function Works() {
  const { lang } = useLang()
  return (
    <section id="works">
      <div className="wrap">
        <div className="works-head">
          <div>
            <span className="eyebrow">{ui.works.eyebrow[lang]}</span>
            <h2>{ui.works.h2[lang]}</h2>
          </div>
        </div>
        <div className="works-flow">
          {works.map((w, i) => (
            <WorkCard key={i} work={w} />
          ))}
        </div>
      </div>
    </section>
  )
}
