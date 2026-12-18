# ChAMP Calendar Starter

Starter สำหรับ Sprint 0 ของ ChAMP Dev: แต่ละคนทำ **เว็บปฏิทิน (Calendar)** ของตัวเองครบทั้งระบบ ตั้งแต่หน้าเว็บ, API, ฐานข้อมูล, login, AI จนถึง deploy จริงด้วยบริการฟรีที่ไม่ต้องใช้บัตร

ไม่มีสอนเป็นคาบ ทุกอย่างอยู่ใน repo นี้: อ่าน → ทำทีละขั้น → เปิด PR → คุยกับพี่

| อ่านอะไร | เมื่อไร |
|---|---|
| [docs/steps/README.md](docs/steps/README.md) | โจทย์ทั้งหมดและลำดับขั้น |
| [GUIDELINE.md](GUIDELINE.md) | กฎการเขียนโค้ดที่ต้องทำตาม (มีตัวอย่างผิด/ถูก) |
| [GLOSSARY.md](GLOSSARY.md) | เจอคำที่ไม่รู้จัก |
| [AGENTS.md](AGENTS.md) | ถ้าใช้ AI ช่วยเขียนโค้ด (Antigravity, Copilot ฯลฯ) จะอ่านไฟล์นี้ |
| [docs/git-workflow.md](docs/git-workflow.md) | branch, PR, rebase และวิธีกู้เมื่อพัง |

## ในนี้มีอะไร

```
apps/web   หน้าเว็บ   Next.js + Tailwind + next-intl (ไทย/อังกฤษ)   → deploy ที่ Vercel
apps/api   API หลัก   NestJS + Prisma + Postgres                   → deploy ที่ Render (Docker)
apps/ai    AI service FastAPI (Python) เรียก Gemini                 → deploy ที่ Render (Docker)
```

Starter มีแค่ **โครงและตัวอย่าง** (module `Note`) ส่วน login, ปฏิทิน, AI และทุกหน้าของโจทย์ เราเขียนเองทั้งหมด

## เริ่มต้น: สร้าง repo ของตัวเองจาก template

1. กดปุ่ม **Use this template → Create a new repository** ที่หน้า repo นี้
   - Owner: บัญชีของตัวเอง, ชื่อ: `champ-calendar` (หรือชื่ออื่นก็ได้)
   - **Private** (ค่าตั้งต้นของงานนี้)
2. Clone repo ของตัวเองลงเครื่อง
3. **ทำเหมือน repo เป็น public เสมอ**: ห้าม commit ไฟล์ `.env` หรือ key ใด ๆ เด็ดขาด ถึง repo จะ private แต่ key ที่หลุดเข้า git แล้วอยู่ในประวัติตลอด และวันหนึ่งเราอาจเปิด repo เป็น portfolio
4. **ไม่ต้องตั้ง branch protection** (repo private แบบฟรีตั้งไม่ได้) check `rules` และ `secrets` (และ `ci` ที่เราเขียนเองในขั้น 6) รันทุก PR อยู่แล้ว กฎคือ **merge เมื่อ check เขียวทุกตัวเท่านั้น** และห้าม push เข้า `main` ตรง ไม่มีอะไรบล็อก แต่พี่ดูจากประวัติ PR ได้

> repo ที่สร้างจาก template ไม่ผูกกับ repo ของพี่ ถ้าพี่แก้ starter ทีหลัง ดูวิธีรับของใหม่ใน [docs/git-workflow.md](docs/git-workflow.md#รับของใหม่จาก-starter) ส่วน docs ฉบับล่าสุดอ่านได้เสมอที่ [repo starter](https://github.com/Aphrodicez/champ-calendar-starter)

## สิ่งที่ต้องลงในเครื่อง

- **Node.js 24** (ถ้าใช้ nvm: `nvm install` ที่ root ของ repo จะอ่าน `.nvmrc` ให้)
- **Docker Desktop**
- **uv** สำหรับ Python: `brew install uv` หรือดูที่ docs.astral.sh/uv
- Git และ editor ที่ชอบ

## รันในเครื่อง

ครั้งแรกครั้งเดียว:

```bash
cp .env.example .env                      # คำสั่ง test/migrate/seed ในเครื่องต้องใช้ไฟล์นี้
(cd apps/api && npm install)              # สำหรับรัน test และคำสั่ง db ในเครื่อง
(cd apps/ai && uv sync)
(cd apps/web && npm install && npx playwright install chromium)
```

ทุกครั้งที่ทำงาน:

```bash
docker compose up             # เปิด Postgres + API (:3001) + AI (:8000)
```

อีกหน้าต่างหนึ่ง:

```bash
cd apps/web
npm run dev                   # เปิด http://localhost:3000
```

เปิด http://localhost:3000/notes ต้องเห็นโน้ตตัวอย่าง 3 อัน ลองกดสลับภาษาบน Navbar และย่อจอให้แคบดู hamburger menu

> Postgres ของเราใช้พอร์ต **5433** บนเครื่อง (ไม่ใช่ 5432) กันชนกับ Postgres ที่อาจลงไว้แล้ว

## ปัญหาที่เจอบ่อย

| อาการ | ทำอย่างไร |
|---|---|
| ลง package ใหม่ใน `apps/api` (`npm i ...`) แล้ว container ขึ้น `Cannot find module` | `docker compose up -d --build api` (container ใช้ `node_modules` ใน image ของมันเอง ต้อง build ใหม่) |
| แก้ `schema.prisma` แล้ว API ยังไม่รู้จัก field ใหม่ | `npm run db:migrate -- --name <ชื่อ>` ใน `apps/api` แล้ว `docker compose restart api` |
| AI (Claude Code, Codex ฯลฯ) รัน `npm run db:reset` แล้ว Prisma ไม่ยอม | ตั้งใจให้เป็นแบบนั้น: Prisma กันไม่ให้ AI ล้าง DB เอง ให้รันคำสั่งนี้เองในเทอร์มินัล |
| `gh pr create` ไปเปิด PR ที่ repo starter | `gh repo set-default <ชื่อเรา>/<ชื่อ repo>` (เกิดหลังเพิ่ม remote `upstream`) |
| check `secrets` แดง | ดู [docs/git-workflow.md](docs/git-workflow.md#check-secrets-แดง) |

### คำสั่งที่ใช้บ่อย

| ทำอะไร | ที่ไหน | คำสั่ง |
|---|---|---|
| unit test API | `apps/api` | `npm test` |
| e2e test API | `apps/api` | `npm run test:e2e` (ต้องเปิด Postgres) |
| lint / typecheck API | `apps/api` | `npm run lint` / `npm run typecheck` |
| สร้าง migration | `apps/api` | `npm run db:migrate -- --name <ชื่อ>` |
| ใส่ข้อมูลตั้งต้น | `apps/api` | `npm run db:seed` |
| ล้าง DB ในเครื่อง | `apps/api` | `npm run db:reset` |
| test AI | `apps/ai` | `uv run pytest` |
| lint AI | `apps/ai` | `uv run ruff check` |
| Playwright | `apps/web` | `npx playwright test` (ดูทีละขั้น: `--ui`) |
| อัดคลิกเป็น test | `apps/web` | `npx playwright codegen localhost:3000` |

## ขั้นตอนของ Sprint 0

| ขั้น | ทำอะไร |
|---|---|
| [0](docs/steps/0-setup.md) | สร้าง repo จาก template, รันให้ได้, อ่านโค้ดตัวอย่าง |
| [1](docs/steps/1-pages.md) | หน้าปฏิทินด้วย mock data (responsive, skeleton, ไทย/อังกฤษ) |
| [2](docs/steps/2-database.md) | Model, migration, seed |
| [3](docs/steps/3-events-api.md) | Events API, Swagger, ต่อหน้าเว็บกับ API (เจอ CORS แล้วย้ายไป proxy) |
| [4](docs/steps/4-auth.md) | Sign up / login, JWT, Guard, แก้ได้เฉพาะของตัวเอง |
| [5](docs/steps/5-ai.md) | วางข้อความ → AI ร่าง event ให้ตรวจก่อนบันทึก |
| [6](docs/steps/6-ci-cd-deploy.md) | CI, deploy ขึ้น Vercel + Render + Neon |
| [7](docs/steps/7-wrap-up.md) | คุยจบกับพี่ |

1 ขั้น = 1 branch = 1 PR

## ติดตรงไหน

1. อ่าน error ให้จบ แล้วค้นด้วยข้อความ error
2. ดู [GLOSSARY.md](GLOSSARY.md) และ docs ของขั้นนั้น
3. ถามในกลุ่ม พร้อมแนบ: ทำอะไร, คาดว่าจะเกิดอะไร, เกิดอะไรจริง, error เต็ม ๆ

## CI ของ repo นี้

`.github/workflows/rules.yml` เป็นของพี่: เช็ก lint, กฎของ repo และหา secret ที่หลุดในทุก PR **ห้ามแก้** (มีการเช็ก hash) ถ้าคิดว่ากฎผิด เปิด issue คุยได้เลย

CI ของเราเอง (test, build) เขียนเองใน `ci.yml` ในขั้น 6
