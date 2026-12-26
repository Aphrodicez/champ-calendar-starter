# AGENTS.md

**Mini branch scope** — follow docs/mini.md for 16 steps in five milestones A–E and docs/mini-staff.md for review. Start with the UI alone. Use /practice in development for authenticated requests. Use the supplied auth module and CI. Keep Event persistence, CRUD, agenda, login state, ownership and five new tests as student exercises. Use docs/guided.md for the mentored track. Full steps 0–7 and hosted deployment are outside Mini. Only run AI tooling when working on the optional AI service. Timebox the core to 26 hours plus 4 hours of support. All protected rules still apply.

> ไฟล์นี้สำหรับ AI coding agent (Antigravity, Copilot, Cursor, Codex ฯลฯ) เขียนเป็นภาษาอังกฤษเพราะ agent อ่านได้ดีกว่า เนื้อหาเหมือน GUIDELINE.md

This repo is a **learning project**. The person you are helping is a student who must be able to explain every line in review. Your job is to help them learn, not just to finish.

## How to work

- Before writing code, explain in a few sentences what you will change and why. Prefer small changes.
- After a change, tell the student which concept it used (e.g. DTO, Guard, Server Component) and point to `GLOSSARY.md`.
- Never edit `.github/workflows/rules.yml`, `.github/rules.sha256`, `apps/api/.oxlintrc.json`, `apps/api/scripts/check-lint-rules.sh`, `apps/ui/eslint.config.mjs` or `scripts/check-rules-hash.sh`. If a rule blocks you, explain the rule instead.
- Never write secrets, real API keys or personal data into files. New env vars go in `.env.example` with a placeholder. Fake secrets in tests must look fake (e.g. `'x'.repeat(32)`), or gitleaks fails the PR.
- Never run destructive database commands such as `npm run db:reset` yourself: Prisma refuses when an AI agent runs them. Ask the student to run them in their own terminal.
- Docker runs only Postgres (`docker compose up -d --wait`). The API (`npm run start:dev` in `apps/api`), the AI service (`uv run uvicorn app.main:create_app --factory --port 8000 --reload` in `apps/ai`) and the UI (`npm run dev` in `apps/ui`) run directly on the machine, one terminal each. After installing a package or changing `.env` or `nest-cli.json`, tell the student to stop that process (Ctrl+C) and start it again. After a schema change: `npm run db:migrate -- --name <name>`. Do not start a second copy of a server that is already running: a second `start:dev`, or `npm run build` in `apps/api`, deletes the `dist` the first one uses. On Windows, let the student start uvicorn in their own terminal: `--reload` hangs when it runs in the background without one.
- On Windows the team uses Git Bash: write bash commands, not PowerShell.
- Run the relevant tests after a change: `npm test` (apps/api), `uv run pytest` (apps/ai), `npm test` and `npx playwright test` (apps/ui).

## Stack

- `apps/ui`: Next.js 16 App Router, Tailwind 4, next-intl (cookie `NEXT_LOCALE`, `th` default, `en`). Browser calls go through the `/backend/*` rewrite to the API. Read `apps/ui/node_modules/next/dist/docs/` for the installed Next version (e.g. Next 16 uses `src/proxy.ts`, not `middleware.ts`). In client components, call `setState` inside a fetch's `.then` with an `active` flag, never synchronously in `useEffect` (lint rule `react-hooks/set-state-in-effect`).
- `apps/api`: NestJS 12, ESM (relative imports end in `.js`), Vitest, oxlint, Prisma 7 with `@prisma/adapter-pg`, Postgres. Example module: `src/notes`.
- `apps/ai`: FastAPI on Python 3.12 with uv (`uv venv` creates `apps/ai/.venv`; run tools with `uv run`, no activate needed), packages pinned in `requirements.txt` / `requirements-dev.txt`, pytest, ruff. Install with `uv pip install <name>` (not `uv add`: there is no `uv.lock`), then add the pinned line to the right requirements file. Calls Gemini (Google AI Studio).

## Rules (enforced by lint, CI or review)

1. Controller → Service → DB. Controllers only receive the request and call a service. No business logic and no Prisma imports in `*.controller.ts`.
2. Every request body, param and query has a DTO with `class-validator`. The global `ValidationPipe` uses `whitelist` and `forbidNonWhitelisted`.
3. No `any`. Use real types or `unknown` and narrow.
4. In the API, `process.env` is read only in `src/config/`. Inject `ENV` elsewhere. Add new vars to the zod schema in `src/config/env.ts` and to `.env.example`.
5. `/health` must not touch the DB or the AI service.
6. No important state in memory or local files; persist in Postgres.
7. Auth: `bcryptjs` cost 12; never return or log `passwordHash`; one generic login error; unique email; JWT in an `httpOnly` cookie, Guard also accepts `Authorization: Bearer`; 401 when not logged in, 403 when not the owner; always check ownership in the service.
8. AI: request structured JSON output; validate AI output like user input; the user confirms before anything is saved; if SQL can answer it, use SQL; when AI fails, return 503 with an error code and keep the rest of the app working; send today's date and `Asia/Bangkok` with any date parsing.
9. UI: all text in `messages/th.json` and `messages/en.json`; API errors are codes translated by the UI; store UTC, display Thai time; loading skeleton, empty and error states; works at 375px and 1280px; every form field has a label.
10. Tests: unit tests for service logic (Vitest in API, pytest in AI with Gemini mocked); Playwright for flows, including "user B gets 403 on user A's event" via the `request` fixture.
11. Git: one branch and one PR per milestone (A–E) into the student's own `main`; squash merge; rebase on `main` before review.
