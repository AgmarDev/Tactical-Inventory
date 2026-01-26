## 🔗 Live Demo
🚀 **Check out the live project:** [tactical-inventory.vercel.app](https://tactical-inventory.vercel.app/)

---

## 🛠 Tech Stack
* **Framework:** Next.js 15 (App Router, Server Actions)
* **Language:** TypeScript (Strict Mode)
* **Database:** PostgreSQL (Cloud: Neon) & Prisma ORM
* **Authentication:** Auth.js v5 (NextAuth) — route protection via Middleware
* **Validation:** Zod — strict data schema validation
* **Styling:** Tailwind CSS (Dark Tactical UI)

## 🚀 Preview & Performance

| Interface | Lighthouse Audit |
|---|---|
| ![Main Screen](https://github.com/user-attachments/assets/e0bee3a9-c0bf-4645-b5f6-d240e45bae88) | ![Lighthouse]((https://github.com/user-attachments/assets/a89ddb77-223d-487c-be31-75aabdee0269)) |

### Key Highlights:
* **SEO 100/100**: Perfect indexing and metadata structure.
* **Modern UI**: Dark-themed military aesthetic using Tailwind CSS.
* **Accessibility**: High standard of web accessibility (93+ score).


## 🔑 Key Features
* **Full-stack Architecture:** Leverages Server Components to minimize client-side bundle size and Server Actions for seamless database interactions without a separate API layer.
* **Efficient Data Management:** Real-time data updates using Next.js `revalidatePath` after mutations.
* **Edge-level Security:** Private routes are protected at the Edge Runtime level using Middleware; unauthorized users are automatically redirected to the `/login` page.
* **Type Safety:** End-to-end type safety from the database schema to the UI components.

## ⚙️ Local Development
To run this project locally, follow these steps:

1. **Install dependencies:** `npm install`
2. **Environment Variables:** Create a `.env` file and provide values for `DATABASE_URL`, `AUTH_SECRET`, `AUTH_GITHUB_ID`, and `AUTH_GITHUB_SECRET`.
3. **Database Setup:** Run migrations with `npx prisma migrate dev`
4. **Start Development Server:** `npm run dev`
