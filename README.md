https://tactical-inventory.vercel.app/

🚀 [Project Name: e.g., Arsenal Hub]
A modern Full-stack web application built with the latest Next.js 15 (App Router). This project is designed for firearm enthusiasts to manage their collections securely.

🛠 Tech Stack
Framework: Next.js 15 (App Router, Server Actions)

Language: TypeScript for complete type safety

Database: PostgreSQL with Prisma ORM

Authentication: Auth.js (NextAuth) with Middleware protection

Validation: Zod for robust server-side and client-side validation

State Management: Zustand for lightweight global state

Styling: Tailwind CSS

🔑 Key Features
Secure Authentication: Implemented via Auth.js with JWT strategy and Middleware to protect private routes.

Type-safe Database Operations: Using Prisma to handle complex relations and ensure data integrity.

Server Actions: Modern data fetching and mutations without manual API routes.

Responsive UI: Optimized for mobile and desktop using Tailwind CSS.

Form Handling: Integrated React Hook Form with Zod schemas for seamless UX and security.

🛡 Security Focus
Server-side Validation: No data reaches the database without being validated by Zod.

CSRF & XSS Protection: Leveraging Next.js built-in security features.

Protected Middleware: Unauthorized users are automatically redirected to the login page.

🚀 Getting Started
Clone the repo:

Bash
git clone https://github.com/your-username/project-name.git
Install dependencies:

Bash
npm install
Set up environment variables (.env):

Code snippet
DATABASE_URL="your-postgresql-url"
AUTH_SECRET="your-secret"
Run migrations:

Bash
npx prisma migrate dev
Start the dev server:

Bash
npm run dev
