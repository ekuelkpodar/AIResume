# ForgeCV (AI Resume Builder)

Monorepo with Next.js web app and Express API scaffold for an AI-powered, ATS-friendly resume builder.

## Stack
- Web: Next.js 14 (App Router), TypeScript, Tailwind, Zustand, React Hook Form, Framer Motion ready.
- API: Express + TypeScript, Prisma-ready (schema stub), BullMQ hooks for background jobs, Redis planned.
- Shared: Zod schema for resume, templates, AI prompt builders, ATS keyword gap helper.

## Structure
- `apps/web` – landing, start page, auth stub, builder UI with live preview, ATS hints, template selector, pricing + billing UI.
- `apps/api` – REST scaffold for resume CRUD/import/export, AI prompt endpoints, billing provider interface.
- `packages/shared` – shared types/schemas, default resume data, templates, billing defaults.

## Running locally
```bash
pnpm install
pnpm dev # runs both apps (adjust scripts or split terminals)
```
Web runs on Next default (localhost:3000). API runs on port 4000.

## Env vars
- `OPENAI_API_KEY` (optional for real AI calls)
- `FEATURES_EU_LIMITS` (true/false) to disable auth-required features in restricted regions.
- `PORT` for API server

## PDF export
`POST /api/resume/:id/export/pdf` returns a stub URL. Replace with Puppeteer/Playwright rendering of resume HTML into PDF and store in S3-compatible storage.

## Import flow
`POST /api/resume/import` accepts PDF/DOCX (4MB) and maps text via a heuristic into summary + employment. Replace with robust parser/OCR as needed.

## Billing
`apps/api/src/routes/billing.ts` exposes a `BillingProvider` interface and Stripe adapter stub. Trial + refund window are configurable via shared defaults displayed in UI.

## Tests (stubs)
Add unit tests for `packages/shared` helpers (schema, ATS gap). Integration: resume save/load, auth. E2E: builder flows (Playwright) covering create, import, apply AI suggestion, export.

## Architecture
```mermaid
graph TD
  A[Next.js Web] -- fetch --> B[Express API]
  B -- share types --> C[Shared Package]
  B -- jobs --> D[BullMQ/Redis]
  B -- storage --> E[S3 compatible]
  B -- PDF export --> F[Puppeteer/Playwright]
  B -- AI --> G[OpenAI-compatible provider]
```
