# PROGRESS.md

## Текущий статус
- **Этап:** Завершены задачи `T1`, `T2`, `T3`, `T4` (база проекта, данные, дизайн-система ББ 2021, фото, превью и шрифты).
- **Следующая задача:** `T5` — система локализации `EN / UA`, контекст языка и адаптивная шапка (Header) от `320px`.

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

## Принятые решения по ходу
1. **Хранение данных без кода:** все контакты, резюме, проекты и путь к фото вынесены в `content/portfolio.json` — редактирование не требует правки `.tsx`.
2. **Локальные шрифты для PDF:** `Noto Sans` хранится локально в `public/fonts/`, чтобы генерация PDF на `EN` и `UA` не зависела от сторонних CDN.
3. **Изображения без лимитов Vercel:** в `next.config.ts` включено `images: { unoptimized: true }` для бесплатной работы на Vercel и простой подмены `avatar.jpg` / превью.
4. **Git-контроль:** локальный репозиторий привязан к `https://github.com/Art-Pasha/My-Portfolio.git`; перед каждой новой задачей сохраняется отдельный коммит рабочего состояния.
