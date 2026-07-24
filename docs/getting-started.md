# Getting Started

## Prerequisites

- Node.js 20+
- npm

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy environment variables:

   ```bash
   copy .env.example .env
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) — you will be redirected to the login page.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:push` | Push schema to SQLite (future) |
| `npm run db:studio` | Open Prisma Studio (future) |

## Project Status (v0.1)

- Login page UI
- Global theme and responsive layout
- NextAuth, Prisma, and Recharts prepared but not wired
