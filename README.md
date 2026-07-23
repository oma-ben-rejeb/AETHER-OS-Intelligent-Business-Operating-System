# AETHER OS — Intelligent Business Operating System

A full-stack, AI-ready, cinematic business operating system built with Next.js, React, TypeScript and Node.js.

## Highlights

- Next.js App Router
- React + TypeScript
- Node.js + Express API
- Three.js / React Three Fiber
- Framer Motion
- Recharts
- Zustand
- JWT authentication
- Role-based access
- AI Copilot demo
- Executive analytics
- Organization modules
- Projects, teams, notifications and reports
- Responsive premium UI
- Monorepo structure

## Run

```bash
npm install
npm run dev
```

Open:

- Web: http://localhost:3000
- API: http://localhost:4000

## Demo account

- Email: admin@aether.demo
- Password: admin123

## Important

The AI Copilot uses a local intelligent demo engine so it works without external credentials. Replace the provider inside `apps/api/src/ai.ts` to connect OpenAI or another model.

For production:
- Replace JSON persistence with PostgreSQL + Prisma
- Add a strong JWT secret
- Configure OAuth
- Add rate limiting
- Configure production logging
- Add cloud storage
- Connect a billing provider
