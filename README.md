## 🔗 Live Demo
🚀 **Проект доступен в лайве:** [tactical-inventory.vercel.app](https://tactical-inventory.vercel.app/)

---

## 🛠 Tech Stack
* **Framework:** Next.js 15 (App Router, Server Actions)
* **Language:** TypeScript (Strict Mode)
* **Database:** PostgreSQL (Cloud: Neon) & Prisma ORM
* **Auth:** Auth.js v5 (NextAuth) — защита роутов через Middleware
* **Validation:** Zod — строгая валидация схем данных
* **Styling:** Tailwind CSS (Dark Tactical UI)

## 🔑 Key Features
* **Full-stack Architecture:** Использование Server Components для минимизации клиентского бандла и Server Actions для работы с базой данных без API-слоя.
* **Real-time Revalidation:** Автоматическое обновление данных на странице после мутаций с помощью `revalidatePath`.
* **Middleware Security:** Все приватные страницы защищены на уровне Edge Runtime, неавторизованные пользователи перенаправляются на `/login`.

## ⚙️ Local Development (Optional)
Для тех, кто хочет запустить проект локально:

1. **Установка зависимостей:** `npm install`
2. **Настройка переменных окружения:** Создайте `.env` с ключами `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GITHUB_ID` и `AUTH_GITHUB_SECRET`.
3. **Миграции БД:** `npx prisma migrate dev`
4. **Запуск:** `npm run dev`
