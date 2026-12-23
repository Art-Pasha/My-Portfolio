# Портфолио и резюме — Pavlo Artemenko

Сайт-портфолио и интерактивное резюме на **Next.js (App Router) + React 19 + TypeScript**, готовое к бесплатному деплою на **Vercel**.

- Двуязычный интерфейс и PDF-резюме (**EN / UA**) с сохранением выбранного языка.
- Мгновенное скачивание PDF-резюме через `@react-pdf/renderer` (с поддержкой кириллицы, украинских букв и фото профиля) прямо из данных сайта.
- Градиентная палитра в цветах камуфляжа **KorbenDallas & Amway921 (ББ 2021)** (розово-малиновый + светло-зелёный на контрастной тёмной базе).
- Гумовый адаптивный дизайн от **320 px** до ПК без горизонтального скролла.

---

## Как обновлять сайт БЕЗ редактирования кода

Все данные сайта и PDF-резюме хранятся в одном файле — **`content/portfolio.json`**. После изменения и пуша в GitHub (`main`) Vercel автоматически обновит сайт за ~1 минуту.

### 1. Поменять контакты (email, телефон, Telegram, LinkedIn, GitHub)
Откройте `content/portfolio.json` (локально или прямо на сайте GitHub через кнопку ✏️ **Edit**) и отредактируйте блок `"contacts"`:
```json
"contacts": {
  "email": "artemnko67@gmail.com",
  "phone": "+38 098 315 33 86",
  "telegram": "https://t.me/PashaArtem",
  "telegramHandle": "@PashaArtem",
  "linkedin": "https://www.linkedin.com/in/pasha-artemenko-8a3a64413/",
  "github": "https://github.com/Art-Pasha",
  "githubHandle": "Art-Pasha"
}
```
Новые контакты автоматически обновятся и на сайте, и внутри скачиваемого PDF.

### 2. Поменять фото профиля
- **Самый простой способ:** замените файл `public/images/avatar.jpg` на новое фото с тем же именем.
- **Альтернатива:** загрузите новый файл в `public/images/` (например, `public/images/photo-2026.jpg`) и укажите путь `"avatar": "/images/photo-2026.jpg"` в `content/portfolio.json`.

Новое фото сразу появится и в разделе «Обо мне», и в PDF-резюме.

### 3. Добавить новый проект (с превью-картинкой)
1. Положите картинку-превью (`.png`, `.jpg`, `.webp` или `.svg`, желательно `16:10`) в папку `public/images/projects/`.
2. Добавьте новый объект в массив `"projects"` в `content/portfolio.json`:
```json
{
  "id": "my-new-project",
  "title": { "en": "Project Name", "ua": "Назва проєкту" },
  "role": { "en": "Frontend Developer", "ua": "Frontend розробник" },
  "summary": { "en": "Short English description.", "ua": "Короткий опис українською." },
  "categories": ["nextjs", "react"],
  "techStack": ["Next.js", "TypeScript"],
  "liveUrl": "https://my-project.vercel.app",
  "githubUrl": "https://github.com/Art-Pasha/my-new-project",
  "previewImage": "/images/projects/my-new-project.png",
  "featured": false,
  "year": "2026"
}
```
Доступные `categories`: `"fullstack"`, `"nextjs"`, `"react"`, `"team"`, `"vanilla"` (новые категории можно добавить в массив `"projectCategories"`).

### 4. Обновить навыки, образование или «Обо мне»
Отредактируйте соответствующие массивы в разделах `"profile"` и `"resume"` файла `content/portfolio.json`.

---

## Локальный запуск и проверка (Windows PowerShell)

```powershell
npm.cmd install
npm.cmd run dev        # http://localhost:3000
npm.cmd test           # тесты Vitest (валидация данных, переводы, PDF)
npx.cmd tsc --noEmit   # проверка типов TypeScript
npm.cmd run lint       # проверка ESLint
npm.cmd run build      # финальная production-сборка для Vercel
```

---

## Деплой на Vercel

1. Запушьте репозиторий в `https://github.com/Art-Pasha/My-Portfolio.git`.
2. На [vercel.com](https://vercel.com) выберите **Add New → Project**, подключите репозиторий `Art-Pasha/My-Portfolio` и нажмите **Deploy** (дополнительные переменные окружения и базы данных не нужны).
