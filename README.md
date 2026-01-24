# 🛡️ Tactical Inventory (Arsenal Management)
**Modern Full-stack Web Application built with Next.js 15**

---

## 🚀 Overview
Это высокопроизводительное приложение для управления личным арсеналом, построенное на самом современном стеке. Проект демонстрирует глубокое понимание архитектуры **Server Components**, безопасных мутаций данных через **Server Actions** и надежной аутентификации.



## 🛠 Tech Stack
* **Framework:** Next.js 15 (App Router, Server Actions)
* **Language:** TypeScript (Strict Mode) — полная типобезопасность на уровне сервера и клиента
* **Database:** PostgreSQL (Cloud: Neon) & Prisma ORM
* **Auth:** Auth.js v5 (NextAuth) — защита роутов через Middleware и JWT
* **Validation:** Zod — строгая валидация схем данных
* **Styling:** Tailwind CSS (Dark Tactical UI)

## 🔑 Key Features
* **Secure Authentication:** Реализована авторизация через GitHub с использованием Auth.js. Неавторизованные пользователи автоматически перенаправляются на страницу логина.
* **Server-Side Data Logic:** Весь код работы с БД (`addGear`, `deleteGear`) выполняется строго на сервере, что исключает утечку ключей доступа и данных в браузер.
* **No-API Mutations:** Использование Server Actions позволило отказаться от классических API-эндпоинтов, сделав код чище и быстрее.
* **Instant UI Updates:** Синхронизация состояния базы данных и фронтенда через `revalidatePath` для бесшовного UX.

## 🛡 Security Focus
* **Zod Validation:** Никакие данные не попадают в PostgreSQL без предварительной проверки на сервере.
* **Middleware Protection:** Надежная защита приватных страниц на уровне Edge Runtime.
* **Environment Safety:** Использование защищенных переменных окружения в Vercel для
