import spaffy01 from '../assets/web/spaffy-01.webp'
import spaffy02 from '../assets/web/spaffy-02.webp'
import spaffy03 from '../assets/web/spaffy-03.webp'
import spaffy04 from '../assets/web/spaffy-04.webp'
import spaffy05 from '../assets/web/spaffy-05.webp'
import spaffy06 from '../assets/web/spaffy-06.webp'
import spaffy07 from '../assets/web/spaffy-07.webp'
import spaffy08 from '../assets/web/spaffy-08.webp'
import spaffy09 from '../assets/web/spaffy-09.webp'
import spaffy10 from '../assets/web/spaffy-10.webp'
import spaffy11 from '../assets/web/spaffy-11.webp'
import spaffy12 from '../assets/web/spaffy-12.webp'
import spaffy13 from '../assets/web/spaffy-13.webp'
import settings01 from '../assets/web/spaffy-settings-01.webp'
import settings02 from '../assets/web/spaffy-settings-02.webp'
import settings03 from '../assets/web/spaffy-settings-03.webp'
import settings04 from '../assets/web/spaffy-settings-04.webp'
import settings05 from '../assets/web/spaffy-settings-05.webp'
import settings06 from '../assets/web/spaffy-settings-06.webp'
import settings07 from '../assets/web/spaffy-settings-07.webp'
import m52 from '../assets/web/m52-01.webp'
import arena01 from '../assets/web/smartarena-01.webp'
import arena02 from '../assets/web/smartarena-02.webp'
import ads01 from '../assets/web/ads-01.webp'
import ads02 from '../assets/web/ads-02.webp'
import ads03 from '../assets/web/ads-03.webp'
import ads04 from '../assets/web/ads-04.webp'
import banners01 from '../assets/web/banners-01.webp'
import type { Localized } from '../i18n'
import type { WorkImage } from './content'

export interface WebProject {
  title: Localized
  role: Localized
  desc: Localized[]
  result: Localized
  tools: string | Localized
  steps: (Localized & { head?: Localized })[]
  /** тёмные макеты: светлые точки галереи */
  dark?: boolean
  imgs?: WebImage[]
  /** несколько отдельных галерей в одном кейсе, переключаются вкладками */
  parts?: { label: Localized; imgs: WebImage[] }[]
}

export type WebImage = WorkImage & { caption: Localized }

export const webHead = {
  eyebrow: { ru: 'Портфолио', en: 'Portfolio' },
  h2: { ru: 'Веб и UI', en: 'Web & UI' },
}

export const webProjects: WebProject[] = [
  {
    title: { ru: 'SmartArena: интерфейс футбольного тренажёра', en: 'SmartArena: football simulator interface' },
    role: { ru: 'Дизайн интерфейса и визуальная концепция', en: 'Interface design and visual concept' },
    result: {
      ru: 'Приветственный и финальный экраны с анимированными фонами для изогнутой поверхности из сенсорных панелей.',
      en: 'Welcome and final screens with animated backgrounds for a curved surface made of touch panels.',
    },
    tools: { ru: 'Figma, Claude (генерация анимированного фона)', en: 'Figma, Claude (animated background generation)' },
    desc: [
      {
        ru: 'Разработка интерфейса для интерактивного футбольного тренажёра SmartArena.',
        en: 'Interface design for SmartArena, an interactive football training simulator.',
      },
      {
        ru: 'Основной задачей было спроектировать два ключевых экрана: приветственный и прощальный, с учётом нестандартной изогнутой поверхности, состоящей из нескольких сенсорных панелей.',
        en: 'The main task was to design two key screens, welcome and farewell, for an unusual curved surface made up of several touch panels.',
      },
    ],
    steps: [
      {
        ru: 'Изучение конфигурации дисплеев и распределение контента по фронтальной зоне из 4–6 панелей.',
        en: 'Studied the display configuration and distributed content across the front zone of 4–6 panels.',
      },
      {
        ru: 'Формирование визуального направления на основе тёмной цветовой гаммы, неоновых акцентов и технологичной графики. Создание анимированных бэкграундов для каждого экрана.',
        en: 'Defined a visual direction built on a dark palette, neon accents and tech-style graphics. Created animated backgrounds for each screen.',
      },
      {
        ru: 'Разработка приветственного экрана с идентификацией игрока и точкой входа в тренировку, а также прощального экрана с ключевыми показателями.',
        en: 'Designed a welcome screen with player identification and a training entry point, and a farewell screen with key metrics.',
      },
    ],
    dark: true,
    imgs: [
      { src: arena01, cls: 'v v-arena', alt: 'SmartArena: макет тренажёра', caption: { ru: 'Макет тренажёра с интерфейсом', en: 'Mockup of the simulator with the interface' } },
      { src: arena02, cls: 'v v-arena', alt: 'SmartArena: приветственный экран и экран результатов', caption: { ru: 'Сверху приветственный экран, снизу экран результатов', en: 'Welcome screen above, score screen below' } },
    ],
  },
  {
    title: { ru: 'Spaffy: настройки и архивация чатов', en: 'Spaffy: settings and chat archiving' },
    role: { ru: 'UI-дизайн и пользовательские сценарии', en: 'UI design and user flows' },
    result: {
      ru: 'Обновлённый раздел настроек и сценарий архивации чатов: от меню диалога до управления архивом.',
      en: 'A redesigned settings section and a chat archiving flow, from the chat menu to managing the archive.',
    },
    tools: 'Figma, Adobe Illustrator',
    desc: [
      {
        ru: 'Проект по улучшению пользовательского интерфейса образовательной платформы. Основной фокус работы — переработка раздела настроек и расширение функциональности управления чатами.',
        en: 'A project to improve the user interface of an educational platform, focused on redesigning the settings section and extending chat management.',
      },
      {
        ru: 'Задачей было усовершенствовать существующий интерфейс настроек, сделать взаимодействие с параметрами платформы более понятным и последовательным, а также реализовать новый сценарий управления переписками — архивацию чатов.',
        en: 'The task was to refine the existing settings interface, make working with the platform’s options clearer and more consistent, and introduce a new way of managing conversations: chat archiving.',
      },
    ],
    steps: [
      { ru: 'Переработка интерфейса раздела настроек.', en: 'Redesigned the settings section interface.' },
      { ru: 'Улучшение визуальной иерархии и организации элементов.', en: 'Improved the visual hierarchy and organisation of elements.' },
      { ru: 'Проектирование пользовательского сценария архивации чатов.', en: 'Designed the user flow for archiving chats.' },
      { ru: 'Разработка интерфейсов для управления архивированными диалогами.', en: 'Designed screens for managing archived conversations.' },
      { ru: 'Сборка рабочих кликабельных прототипов.', en: 'Built working clickable prototypes.' },
    ],
    parts: [
      {
        label: { ru: 'Настройки', en: 'Settings' },
        imgs: [
          { src: settings01, cls: 'v v-screen', alt: 'Spaffy: Страница настроек целиком: прокрутите вниз', caption: { ru: 'Страница настроек целиком: прокрутите вниз', en: 'The full settings page: scroll down' }, scroll: true },
          { src: settings02, cls: 'v v-screen', alt: 'Spaffy: Изменение почты', caption: { ru: 'Изменение почты', en: 'Changing the email address' } },
          { src: settings03, cls: 'v v-screen', alt: 'Spaffy: Ошибка в адресе: подсказка с нужным форматом', caption: { ru: 'Ошибка в адресе: подсказка с нужным форматом', en: 'Invalid address: a hint shows the expected format' } },
          { src: settings04, cls: 'v v-screen', alt: 'Spaffy: Изменение телефона', caption: { ru: 'Изменение телефона', en: 'Changing the phone number' } },
          { src: settings05, cls: 'v v-screen', alt: 'Spaffy: Изменение пароля', caption: { ru: 'Изменение пароля', en: 'Changing the password' } },
          { src: settings06, cls: 'v v-screen', alt: 'Spaffy: Подтверждение отмены подписки', caption: { ru: 'Подтверждение отмены подписки', en: 'Confirming subscription cancellation' } },
          { src: settings07, cls: 'v v-screen', alt: 'Spaffy: Подтверждение удаления аккаунта', caption: { ru: 'Подтверждение удаления аккаунта', en: 'Confirming account deletion' } },
        ],
      },
      {
        label: { ru: 'Архив чатов', en: 'Chat archive' },
        imgs: [
          { src: spaffy01, cls: 'v v-screen', alt: 'Spaffy: Список чатов с кнопкой «Архив»', caption: { ru: 'Список чатов с кнопкой «Архив»', en: 'Chat list with the Archive button' } },
          { src: spaffy02, cls: 'v v-screen', alt: 'Spaffy: Меню диалога: «В архив»', caption: { ru: 'Меню диалога: «В архив»', en: 'Chat menu: “Move to archive”' } },
          { src: spaffy03, cls: 'v v-screen', alt: 'Spaffy: Чат перемещён в архив, действие можно отменить', caption: { ru: 'Чат перемещён в архив, действие можно отменить', en: 'Chat archived, with an Undo option' } },
          { src: spaffy04, cls: 'v v-screen', alt: 'Spaffy: Диалог в архиве: его можно вернуть в чаты', caption: { ru: 'Диалог в архиве: его можно вернуть в чаты', en: 'Archived chat that can be restored' } },
          { src: spaffy05, cls: 'v v-screen', alt: 'Spaffy: Раздел «Архив»: список диалогов', caption: { ru: 'Раздел «Архив»: список диалогов', en: 'Archive section: chat list' } },
          { src: spaffy06, cls: 'v v-screen', alt: 'Spaffy: Открытый диалог из архива', caption: { ru: 'Открытый диалог из архива', en: 'An archived conversation opened' } },
          { src: spaffy07, cls: 'v v-screen', alt: 'Spaffy: Чат возвращён в основной список', caption: { ru: 'Чат возвращён в основной список', en: 'Chat restored to the main list' } },
          { src: spaffy08, cls: 'v v-screen', alt: 'Spaffy: Пустое состояние архива', caption: { ru: 'Пустое состояние архива', en: 'Empty archive state' } },
          { src: spaffy09, cls: 'v v-screen', alt: 'Spaffy: Архив: фильтр «Ученики»', caption: { ru: 'Архив: фильтр «Ученики»', en: 'Archive: Students filter' } },
          { src: spaffy10, cls: 'v v-screen', alt: 'Spaffy: Фильтр «Учителя»: пустое состояние', caption: { ru: 'Фильтр «Учителя»: пустое состояние', en: 'Teachers filter: empty state' } },
          { src: spaffy11, cls: 'v v-screen', alt: 'Spaffy: Новое сообщение автоматически возвращает чат из архива', caption: { ru: 'Новое сообщение автоматически возвращает чат из архива', en: 'A new message brings the chat back automatically' } },
          { src: spaffy12, cls: 'v v-screen', alt: 'Spaffy: Чат с новым сообщением в основном списке', caption: { ru: 'Чат с новым сообщением в основном списке', en: 'The chat with the new message in the main list' } },
          { src: spaffy13, cls: 'v v-screen', alt: 'Spaffy: Архив после возвращения чата пуст', caption: { ru: 'Архив после возвращения чата пуст', en: 'The archive is empty after the chat returns' } },
        ],
      },
    ],
  },
  {
    title: { ru: 'Instagram Ads: креативы для общепита', en: 'Instagram Ads: food and dining creatives' },
    role: { ru: 'Дизайн рекламных креативов', en: 'Ad creative design' },
    result: {
      ru: 'Креативы для трёх брендов в форматах Stories и Feed, утверждённые и запущенные в рекламу.',
      en: 'Creatives for three brands in Stories and Feed formats, approved and launched as ads.',
    },
    tools: 'Figma, Adobe Photoshop, ChatGPT Images',
    desc: [
      {
        ru: 'Разработка рекламных креативов для трёх проектов из сферы общественного питания: кейтеринга Plateform, азиатского ресторана East 101 и стритфуд-бренда Hungry Angry.',
        en: 'Ad creatives for three food and dining businesses: Plateform catering, the East 101 Asian restaurant and the Hungry Angry street food brand.',
      },
      {
        ru: 'Основная задача — создание визуально привлекательных рекламных материалов для продвижения продуктов и услуг в Meta Ads с адаптацией под форматы Instagram Stories и Feed.',
        en: 'The main task was to create visually appealing materials to promote products and services in Meta Ads, adapted to the Instagram Stories and Feed formats.',
      },
    ],
    steps: [
      { ru: 'Изучение особенностей брендов, рекламируемых продуктов и исходных материалов. Определение акцентов и необходимой информации для каждого рекламного объявления.', en: 'Studied the brands, the advertised products and the source materials, and defined the accents and key information for each ad.' },
      { ru: 'Создание визуальных направлений с учётом специфики каждого бренда: средиземноморская эстетика для кейтеринга, минималистичная графика для East 101 и яркая контрастная стилистика для Hungry Angry.', en: 'Created a visual direction for each brand: a Mediterranean aesthetic for the catering service, minimalist graphics for East 101 and a bright, high-contrast style for Hungry Angry.' },
      { ru: 'Подготовка креативов для Instagram Stories и Feed с учётом особенностей размещения, композиции, читаемости текста и рекламных элементов. Финальная презентация материалов.', en: 'Prepared creatives for Instagram Stories and Feed with attention to placement, composition, text legibility and ad elements, and presented the final materials.' },
    ],
    dark: true,
    imgs: [
      { src: ads01, cls: 'v v-arena v-slides', alt: 'Обзор: три бренда в Feed и Stories', caption: { ru: 'Обзор: три бренда в Feed и Stories', en: 'Overview: three brands in Feed and Stories' } },
      { src: ads02, cls: 'v v-arena v-slides', alt: 'Plateform: итальянский кейтеринг', caption: { ru: 'Plateform: итальянский кейтеринг', en: 'Plateform: Italian catering' } },
      { src: ads03, cls: 'v v-arena v-slides', alt: 'Hungry Angry: шаурма и бургер', caption: { ru: 'Hungry Angry: шаурма и бургер', en: 'Hungry Angry: shawarma and burger' } },
      { src: ads04, cls: 'v v-arena v-slides', alt: 'East 101: суши и горячее блюдо', caption: { ru: 'East 101: суши и горячее блюдо', en: 'East 101: sushi and a hot dish' } },
    ],
  },
  {
    title: { ru: 'Баннеры для Яндекс Директ', en: 'Banners for Yandex Direct' },
    role: { ru: 'Дизайн рекламных баннеров', en: 'Ad banner design' },
    result: {
      ru: 'Запущенная серия баннеров для гостиничного комплекса и стоматологии, адаптированная под разные форматы.',
      en: 'A live banner series for a hotel complex and a dental clinic, adapted to various formats.',
    },
    tools: 'Figma, Adobe Photoshop, Blender',
    desc: [
      {
        ru: 'Разработка серии рекламных баннеров для продвижения гостиничного комплекса River Rock Nord Dombay и стоматологической клиники через Яндекс Директ.',
        en: 'A series of ad banners promoting the River Rock Nord Dombay hotel complex and a dental clinic through Yandex Direct.',
      },
      {
        ru: 'Основная задача — создавать привлекательные рекламные материалы, которые подчёркивают преимущества каждого проекта, доносят ключевые предложения и привлекают внимание потенциальных клиентов.',
        en: 'The main task was to create appealing materials that highlight each project’s strengths, communicate the key offers and catch the attention of potential clients.',
      },
    ],
    steps: [
      { ru: 'Определение визуального направления с учётом специфики каждого проекта, подбор изображений и формирование рекламной композиции.', en: 'Defined a visual direction for each project, selected imagery and built the ad composition.' },
      { ru: 'Создание визуальной иерархии, расстановка акцентов на ключевых преимуществах, услугах и коммерческих предложениях.', en: 'Built a visual hierarchy that highlights key benefits, services and commercial offers.' },
      { ru: 'Переработка композиций под различные пропорции и рекламные форматы с сохранением читаемости и целостности дизайна.', en: 'Adapted the compositions to different proportions and ad formats while keeping the design legible and consistent.' },
    ],
    imgs: [
      { src: banners01, cls: 'v v-banner', alt: 'Баннеры River Rock Nord и стоматологии', caption: { ru: 'Две серии баннеров и примеры размещения', en: 'Two banner series and placement examples' } },
    ],
  },
  {
    title: { ru: 'M52: сайт интернет-провайдера', en: 'M52: internet provider website' },
    role: { ru: 'Front-end разработчик (стажировка)', en: 'Front-end developer (internship)' },
    result: {
      ru: 'Разработаны домашняя страница с тарифами и рабочая анкета для заявок.',
      en: 'Built a home page with pricing plans and a working application form.',
    },
    tools: 'Adobe XD, VS Code, Joomla',
    desc: [
      {
        ru: 'Сайт российской интернет-компании «M52» из Санкт-Петербурга.',
        en: 'The website of M52, a Russian internet company based in St. Petersburg.',
      },
      {
        ru: 'Работал над ним во время стажировки на позиции front-end разработчика (Май\u00a02021 — Янв\u00a02022).',
        en: 'I worked on it during my front-end developer internship (May\u00a02021 — Jan\u00a02022).',
      },
    ],
    steps: [
      { ru: 'Участие во фронтенд-разработке корпоративного сайта интернет-провайдера.', en: 'Contributed to the front-end development of the provider’s corporate website.' },
      { ru: 'Проработка визуального дизайна и пользовательского интерфейса.', en: 'Developed the visual and user interface design.' },
    ],
    imgs: [
      { src: m52, cls: 'v v-screen', alt: 'M52: страница «Для дома»', caption: { ru: 'Страница «Для дома»: прокрутите вниз', en: 'The home internet page: scroll down' }, scroll: true },
    ],
  },
]
