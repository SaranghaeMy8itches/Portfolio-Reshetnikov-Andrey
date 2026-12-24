import { useLang } from '../i18n'
import { ui } from '../data/content'

/** Скачивает резюме на языке сайта. Файлы лежат в папке public. */
export function CvButton() {
  const { lang } = useLang()
  const file = `Andrey_Reshetnikov_CV_${lang.toUpperCase()}.pdf`

  return (
    <a className="cv-btn" href={'/' + file} download={file}>
      {ui.cv[lang]} <span aria-hidden="true">&#8595;</span>
    </a>
  )
}
