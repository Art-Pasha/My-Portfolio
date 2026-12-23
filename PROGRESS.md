# PROGRESS.md

## Текущий статус
- **Этап:** Завершена задача `T10` (генератор PDF-резюме через `@react-pdf/renderer` с поддержкой `EN / UA`, кириллицы и фото профиля).
- **Следующая задача:** `T11` и `T12` — сборка главной страницы, метаданные/favicon, проверка `lint` / `typecheck` / `test` / `build`, проверка адаптивности (`320px–1440px`) и `README.md`.

## Завершённые задачи
- **[Подготовка] Согласование требований и создание документации**
  - Созданы `SPEC.md`, `PLAN.md`, `AGENTS.md`, `PROGRESS.md`.
  - Добавлены 6 проектов владельца с GitHub (`Art-Pasha`): **CredHub**, **RentalCar**, **NoteHub**, **Movie Search App**, **Paws' Hut / Хатинка Лапок**, **Mixture of Enthusiasm**.
- **[T1] Инициализация проекта Next.js + TypeScript**
  - Настроены `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `eslint.config.mjs`, `.gitignore`.
  - Установлены зависимости: Next.js 15, React 19, TypeScript, `@react-pdf/renderer`, `lucide-react`, Vitest.
- **[T2] Единый файл данных `content/portfolio.json` и типизация**
  - Созданы `src/types/portfolio.ts`, `content/portfolio.json` (`EN` + `UA`, контакты с `artemnko67@gmail.com`, 6 проектов, резюме), `src/lib/portfolio.ts` и тесты `tests/portfolio.test.ts`.
- **[T3] Дизайн-система ББ 2021 и fluid-сетка от `320px`**
  - Реализован `src/app/globals.css` в цветах команды KorbenDallas & Amway921 (розово-малиновый `#ff3b8d` + светло-зелёный `#4ade80` на тёмной контрастной базе `#090c11`) с гумовой типографикой `clamp()` и защитой от горизонтального скролла от `320px`.
- **[T4] Медиа-ассеты и шрифты для PDF**
  - Скопировано фото профиля в `public/images/avatar.jpg`.
  - Подготовлены 6 векторных превью в `public/images/projects/`.
  - Загружены локальные шрифты `NotoSans-Regular.ttf` и `NotoSans-Bold.ttf` в `public/fonts/` для гарантированной поддержки кириллицы и украинских букв (`і, ї, є, ґ`) в PDF.
- **[T5] Локализация `EN / UA` и адаптивная шапка (Header)**
  - Созданы словарь `src/lib/i18n.ts`, провайдер `src/components/LanguageProvider.tsx` (сохраняет язык в `localStorage` и синхронизирует `<html lang>`), компонент `src/components/Header.tsx` с мобильным меню от `320px` и тесты `tests/i18n.test.ts`.
- **[T6–T9] Основные UI-секции («Обо мне», «Резюме», «Проекты», «Контакты» + Footer)**
  - Созданы `AboutSection.tsx` (фото в рамке ББ 2021, статус, Summary, сильные стороны), `ResumeSection.tsx` (Tech/Soft Skills, образование, языки), `ProjectsSection.tsx` (6 проектов с картинками-превью, фильтрацией по категориям и кликабельными ссылками Live/GitHub), `ContactsSection.tsx` и `Footer.tsx`.
- **[T10] Генератор PDF-резюме (`@react-pdf/renderer`)**
  - Созданы `src/lib/pdfHelpers.ts`, `src/components/pdf/ResumePdfDocument.tsx`, `src/components/DownloadPdfButton.tsx` (динамический импорт на клиенте, мгновенное скачивание `.pdf`, локальный шрифт `Noto Sans` для кириллицы и украинских символов, синхронизация с `content/portfolio.json` и фото) и тесты `tests/pdf-helpers.test.ts`.

## Принятые решения по ходу
1. **Хранение данных без кода:** все контакты, резюме, проекты и путь к фото вынесены в `content/portfolio.json` — редактирование не требует правки `.tsx`.
2. **Локальные шрифты для PDF:** `Noto Sans` хранится локально в `public/fonts/`, чтобы генерация PDF на `EN` и `UA` не зависела от сторонних CDN.
3. **Изображения без лимитов Vercel:** в `next.config.ts` включено `images: { unoptimized: true }` для бесплатной работы на Vercel и простой подмены `avatar.jpg` / превью.
4. **Git-контроль:** локальный репозиторий привязан к `https://github.com/Art-Pasha/My-Portfolio.git`; перед каждой новой задачей сохраняется отдельный коммит рабочего состояния.
