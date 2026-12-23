# PROGRESS.md

## Текущий статус
- **Этап:** Усі фінальні покращення (`T18–T21`) завершені, перевірені (`26/26` тестів + живий QA у браузері на `1440px` і `320px`) та відправлені в `https://github.com/Art-Pasha/My-Portfolio.git`.
- **Следующая задача:** Готово до фінального деплою на Vercel (додати `ADMIN_PASSWORD` і `GITHUB_TOKEN` у Environment Variables).

## Завершённые задачи
- **[Подготовка] Согласование требований и создание документации**
  - Созданы `SPEC.md`, `PLAN.md`, `AGENTS.md`, `PROGRESS.md`.
  - Собраны 6 проектов владельца с GitHub (`Art-Pasha`): **CredHub**, **RentalCar**, **NoteHub**, **Movie Search App**, **Paws' Hut / Хатинка Лапок**, **Mixture of Enthusiasm**.
- **[T1] Инициализация проекта Next.js + TypeScript**
  - Настроены `package.json`, `tsconfig.json`, `next.config.ts`, `vitest.config.ts`, `eslint.config.mjs`, `.gitignore`.
  - Установлены зависимости: Next.js 15, React 19, TypeScript, `@react-pdf/renderer`, `lucide-react`, Vitest.
- **[T2] Единый файл данных `content/portfolio.json` и типизация**
  - Созданы `src/types/portfolio.ts`, `content/portfolio.json` (`EN` + `UA`, контакты с `artemnko67@gmail.com`, 6 проектов, резюме), `src/lib/portfolio.ts` и тесты `tests/portfolio.test.ts`.
- **[T3] Дизайн-система ББ 2021 и fluid-сетка от `320px`**
  - Реализован `src/app/globals.css` в цветах команды KorbenDallas & Amway921 (розово-малиновый `#ff3b8d` + светло-зелёный `#4ade80` на тёмной контрастной базе `#090c11`) с гумовой типографикой `clamp()` и защитой от горизонтального скролла от `320px`.
- **[T4] Медиа-ассеты и шрифты для PDF**
  - Скопировано фото профиля в `public/images/avatar.jpg`.
  - Подготовлены 6 превью в `public/images/projects/`.
  - Загружены локальные шрифты `NotoSans-Regular.ttf` и `NotoSans-Bold.ttf` в `public/fonts/` для гарантированной поддержки кириллицы и украинских букв (`і, ї, є, ґ`) в PDF.
- **[T5] Локализация `EN / UA` и адаптивная шапка (Header)**
  - Созданы `src/lib/i18n.ts`, `src/components/LanguageProvider.tsx`, `src/components/Header.tsx` (с мобильным меню от `320px`) и `tests/i18n.test.ts`.
- **[T6–T9] Основные UI-секции («Обо мне», «Резюме», «Проекты», «Контакты» + Footer)**
  - Созданы `AboutSection.tsx`, `ResumeSection.tsx`, `ProjectsSection.tsx`, `ContactsSection.tsx`, `Footer.tsx`.
- **[T10] Генератор PDF-резюме (`@react-pdf/renderer`)**
  - Созданы `src/lib/pdfHelpers.ts`, `src/components/pdf/ResumePdfDocument.tsx`, `src/components/DownloadPdfButton.tsx` и тесты `tests/pdf-helpers.test.ts`.
- **[T11] Интеграция страницы, проверка сборки и живой QA в браузере (`320px–1440px`)**
  - Собраны `PortfolioApp.tsx`, `layout.tsx`, `page.tsx`, `icon.svg`.
  - `npm.cmd test`: 12/12 тестов пройдено.
  - `npx.cmd tsc --noEmit`: 0 ошибок.
  - `npm.cmd run lint`: 0 ошибок и предупреждений.
  - `npm.cmd run build`: успешная production-сборка (First Load JS `111 kB`).
  - Проверка в браузере на `1440px`, `768px` и `320px`: 0 ошибок консоли, 0 битых запросов, 0 горизонтального скролла, рабочее мобильное меню, рабочее переключение `EN / UA`, фильтрация 6 проектов (`All` → `Fullstack` → `Team Projects` → `All`) и реальное скачивание `Pavlo-Artemenko-Resume-UA.pdf` (218 КБ) и `Pavlo-Artemenko-Resume-EN.pdf` (212 КБ).
- **[T12] Документация владельца (`README.md`)**
  - Написана пошаговая инструкция по замене контактов, фото профиля, добавлению проектов и деплою на Vercel без редактирования кода.
- **[Дополнение 1] Добавлен финальный командный проект Travel Ukraine**
  - Создано превью `public/images/projects/travel-ukraine.svg`, добавлена запись в `content/portfolio.json` (`EN` и `UA`: адаптивный футер + редактирование профиля: аватар, имя, почта, пароль), обновлены `SPEC.md` и тесты `tests/portfolio.test.ts`.
- **[T13] Серверная авторизация владельца и API публикации в GitHub**
  - Реализованы `src/lib/ownerAuth.ts` (timing-safe проверка `ADMIN_PASSWORD`, подписанные `HttpOnly` cookie-сессии), `src/lib/ownerMutations.ts` (валидация и мутации проектов/контактов/фото с лимитом 2 МБ), `src/lib/githubPublish.ts` (коммит через GitHub REST API с локальным dev-режимом), маршруты `/api/owner/session` и `/api/owner/publish`, тесты `tests/owner-auth.test.ts` и `tests/owner-mutations.test.ts`.
- **[T14] UI Режима владельца прямо на сайте**
  - Создан `src/components/OwnerPanelModal.tsx` (вход по паролю + 2 вкладки: создание карточки проекта с загрузкой превью и редактирование контактов + фото профиля).
  - Обновлены `PortfolioApp.tsx` (живое состояние `portfolio`, панель владельца, синхронизация с PDF), `ProjectsSection.tsx` (кнопка `+ Add Project` и удаление карточек только для владельца), `Footer.tsx` (аккуратный вход по иконке замка), `src/lib/i18n.ts` и `globals.css` (адаптация от `320px`).
- **[T15] Проверка Режима владельца в браузере, `README.md` и пуш**
  - Проверен живой сайт на `1440px` и `320px`: 7 проектов (включая **Travel Ukraine**), отклонение неверного пароля (`401`), успешный вход по `ADMIN_PASSWORD` (`200`), обе вкладки редактора (`New Project` и `Contacts & Photo`) без горизонтального скролла на `320px`, кнопки удаления только в режиме владельца, корректный выход (`Log out`).
  - Обновлён `README.md` с 2-минутной инструкцией по созданию Fine-grained `GITHUB_TOKEN` и настройке Vercel.
- **[T16] Перевод PDF-резюме в стандартный ATS-формат**
  - Переписан `src/components/pdf/ResumePdfDocument.tsx` под стандартный одноколоночный ATS-шаблон (белый фон, без фото и цветных сайдбаров, стандартные заголовки секций, кликабельные ссылки, поддержка `EN` и `UA` с кириллицей `Noto Sans`).
  - Исправлены отступы заголовка (`lineHeight` / `marginBottom`) и переноса ссылок (`columnGap` / `rowGap`) после визуальной проверки скачанных PDF.
  - Обновлены `SPEC.md`, `PLAN.md`, `README.md`, `src/lib/i18n.ts`, `src/lib/pdfHelpers.ts` и тесты `tests/pdf-helpers.test.ts` (`21/21` тестов, чистый `next build`).
- **[T17] Предфинальный аудит безопасности, футер и `README.md` для работодателей**
  - Внедрены HTTP-заголовки безопасности в `next.config.ts`, rate limiter (`src/lib/rateLimit.ts`), CSRF-проверка `Origin` (`isSameOriginRequest`), проверка magic bytes для загружаемых изображений (`PNG`/`JPG`/`WEBP`, запрет SVG-скриптов), строгий `new URL()` парсинг и санитизация ошибок GitHub API; добавлены тесты `tests/security.test.ts`.
  - Убран напис из футера (`Footer.tsx`, `i18n.ts`).
  - Переписан `README.md` как презентация для рекрутеров, работодателей и посетителей.
- **[T18–T21] Пакет фінальних покращень (усі 6 ідей)**
  - Замінено прев'ю на 7 реальних скріншотів проєктів (`public/images/projects/*.png|jpg`) і додано детальні Case Study-описи (`challenge`, `contribution`, `highlights`).
  - Розширено Режим власника: 3 вкладки (`Новий/Редагувати проєкт`, `Резюме та навички`, `Контакти і фото`), кнопки `Редагувати` на картках проєктів + серверні дії `update_project` та `update_resume` з тестами.
  - Додано модалку `ProjectDetailModal.tsx` (Case Study) і кнопки копіювання Email / Telegram / телефону в 1 клік у `ContactsSection.tsx`.
  - Додано динамічну OpenGraph-картку (`src/app/opengraph-image.tsx`), `sitemap.ts`, `robots.ts` та `@vercel/analytics/next`.
- **[Правка контенту] Синхронізація навичок та рівня англійської**
  - Оновлено рівень англійської на `Intermediate (B1)` (`EN` та `UA`) і додано `React Hook Form` до `Tech Skills` у `content/portfolio.json` та `SPEC.md`.

## Принятые решения по ходу
1. **Хранение данных без кода:** все контакты, резюме, проекты и путь к фото вынесены в `content/portfolio.json` — редактирование не требует правки `.tsx`.
2. **Локальные шрифты для PDF:** `Noto Sans` хранится локально в `public/fonts/`, чтобы генерация PDF на `EN` и `UA` не зависела от сторонних CDN.
3. **Изображения без лимитов Vercel:** в `next.config.ts` включено `images: { unoptimized: true }` для бесплатной работы на Vercel и простой подмены `avatar.jpg` / превью.
4. **Динамический импорт `@react-pdf/renderer`:** библиотека подгружается только по клику на кнопку скачивания PDF, благодаря чему начальная загрузка сайта остаётся лёгкой (`111 kB`), а SSR Next.js проходит без ошибок.
5. **Git-контроль:** локальный репозиторий привязан к `https://github.com/Art-Pasha/My-Portfolio.git`; все этапы зафиксированы отдельными чистыми коммитами.
