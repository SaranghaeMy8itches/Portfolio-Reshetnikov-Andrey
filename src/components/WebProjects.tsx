import { useState } from 'react'
import type { CSSProperties } from 'react'
import { useLang } from '../i18n'
import { ui } from '../data/content'
import { webHead, webProjects, type WebProject } from '../data/web'
import { Gallery } from './Gallery'
import { Process } from './Process'

function CaseCard({ project, index }: { project: WebProject; index: number }) {
  const { lang } = useLang()
  const [slide, setSlide] = useState(0)
  const [part, setPart] = useState(0)
  const imgs = project.parts ? project.parts[part].imgs : project.imgs!

  return (
    <article className={project.dark ? 'case case-dark' : 'case'} data-speed={70} data-rot={index % 2 ? -0.8 : 0.8}>
      <figure className="case-visual">
        {project.parts && (
          <div
            className="case-tabs"
            style={{ '--tab': part, '--tabs': project.parts.length } as CSSProperties}
          >
            {project.parts.map((p, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === part}
                onClick={() => {
                  setPart(i)
                  setSlide(0)
                }}
              >
                {p.label[lang]} <span>{p.imgs.length}</span>
              </button>
            ))}
            <i aria-hidden="true" />
          </div>
        )}
        <div className="case-frame">
          {/* key: у каждой вкладки своя галерея, начинается с первого кадра */}
          <Gallery key={part} imgs={imgs} onChange={setSlide} />
        </div>
        <figcaption aria-live="polite">
          {imgs.length > 1 && (
            <span className="case-count">
              {slide + 1} / {imgs.length}
            </span>
          )}
          {imgs[slide].caption[lang]}
        </figcaption>
      </figure>
      <div className="work-body case-body">
        <h3>{project.title[lang]}</h3>
        <p className="case-role">
          <b>{ui.role[lang]}:</b> {project.role[lang]}
        </p>
        {project.desc.map((d, i) => (
          <p key={i}>{d[lang]}</p>
        ))}
        <p className="case-meta">
          <b>{ui.result[lang]}:</b> {project.result[lang]}
        </p>
        <p className="case-meta">
          <b>{ui.tools[lang]}:</b> {typeof project.tools === 'string' ? project.tools : project.tools[lang]}
        </p>
        <Process>
          <ol>
            {project.steps.map((s, i) => (
              <li key={i}>
                {s.head && <strong className="case-step">{s.head[lang]}</strong>}
                {s[lang]}
              </li>
            ))}
          </ol>
        </Process>
      </div>
    </article>
  )
}

export function WebProjects() {
  const { lang } = useLang()
  return (
    <section id="web">
      <div className="wrap">
        <span className="eyebrow">{webHead.eyebrow[lang]}</span>
        <h2>{webHead.h2[lang]}</h2>
        <div className="case-list">
          {webProjects.map((p, i) => (
            <CaseCard key={i} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
