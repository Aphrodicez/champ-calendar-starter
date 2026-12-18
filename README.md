# ChAMP Calendar Starter

Starter สำหรับ Sprint 0 ของ ChAMP Dev: แต่ละคนทำ **เว็บปฏิทิน (Calendar)** ของตัวเองครบทั้งระบบ ตั้งแต่หน้าเว็บ, API, ฐานข้อมูล, login, AI จนถึง deploy จริงด้วยบริการแบบฟรี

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
apps/ui    หน้าเว็บ   Next.js + Tailwind + next-intl (ไทย/อังกฤษ)   → deploy ที่ Vercel
apps/api   API หลัก   NestJS + Prisma + Postgres                   → deploy ที่ Render (Docker)
apps/ai    AI service FastAPI (Python) เรียก Gemini                 → deploy ที่ Render (Docker)
```

Starter มีแค่ **โครงและตัวอย่าง** (module `Note`) ส่วน login, ปฏิทิน, AI และทุกหน้าของโจทย์ เราเขียนเองทั้งหมด

## เริ่มต้น: สร้าง repo ของตัวเองจาก template

1. กดปุ่ม **Use this template → Create a new repository** ที่หน้า repo นี้
   - Owner: บัญชีของตัวเอง, ชื่อ: `champ-calendar` (หรือชื่ออื่นก็ได้)
   - **Private** (ค่าตั้งต้นของงานนี้)
2. Clone repo ของตัวเองลงเครื่อง (login GitHub ก่อน ดู [ตั้งค่าครั้งแรก](#ตั้งค่าครั้งแรก-ทุก-os))
3. **ทำเหมือน repo เป็น public เสมอ**: ห้าม commit ไฟล์ `.env` หรือ key ใด ๆ เด็ดขาด ถึง repo จะ private แต่ key ที่หลุดเข้า git แล้วอยู่ในประวัติตลอด และวันหนึ่งเราอาจเปิด repo เป็น portfolio
4. **ไม่ต้องตั้ง branch protection** (repo private แบบฟรีตั้งไม่ได้) check `rules` และ `secrets` (และ `ci` ที่เราเขียนเองในขั้น 6) รันทุก PR อยู่แล้ว กฎคือ **merge เมื่อ check เขียวทุกตัวเท่านั้น** และห้าม push เข้า `main` ตรง ไม่มีอะไรบล็อก แต่พี่ดูจากประวัติ PR ได้

> repo ที่สร้างจาก template ไม่ผูกกับ repo ของพี่ ถ้าพี่แก้ starter ทีหลัง ดูวิธีรับของใหม่ใน [docs/git-workflow.md](docs/git-workflow.md#รับของใหม่จาก-starter) ส่วน docs ฉบับล่าสุดอ่านได้เสมอที่ [repo starter](https://github.com/Aphrodicez/champ-calendar-starter)

## สิ่งที่ต้องลงในเครื่อง

ต้องมี 5 อย่าง: **Git, Node.js 24 (มี npm มาด้วย), Python 3.12 (มี pip และ venv), Docker Desktop** และ editor (แนะนำ VS Code)

> **Windows: ใช้ WSL2 (Ubuntu)** คำสั่งทั้งหมดใน repo นี้เป็นแบบ bash (`cp`, `(cd ... && ...)`, ไฟล์ `.sh`) ใช้ใน PowerShell ไม่ได้
> 1. เปิด PowerShell แบบ Administrator: `wsl --install` แล้วรีสตาร์ทเครื่อง ตั้ง username/password ของ Ubuntu
> 2. ลง Docker Desktop ฝั่ง Windows แล้วเปิด Settings → Resources → WSL integration → เปิด Ubuntu
> 3. ลง VS Code ฝั่ง Windows และ extension **WSL** แล้วเปิดโฟลเดอร์ผ่าน `code .` จากใน Ubuntu
> 4. จากนี้ทำทุกอย่าง**ใน Ubuntu** ตามหัวข้อ "Linux / WSL" ข้างล่าง และ clone repo ไว้ใน Ubuntu (`~/...`) ห้ามไว้ใน `/mnt/c/...` (ช้ามากและ hot reload ไม่ทำงาน)

### macOS

```bash
# Homebrew (ถ้ายังไม่มี): ดูคำสั่งที่ brew.sh
brew install git python@3.12
brew install --cask docker                 # แล้วเปิดแอป Docker ครั้งแรก กดยอมรับเงื่อนไข
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# ปิดแล้วเปิด terminal ใหม่ จากนั้นใน folder ของ repo:
nvm install                                # อ่าน .nvmrc ได้ Node 24
```

### Linux / WSL (Ubuntu)

```bash
sudo apt update && sudo apt install -y git curl
sudo apt install -y python3.12 python3.12-venv   # Ubuntu 24.04 มี 3.12 อยู่แล้ว
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# ปิดแล้วเปิด terminal ใหม่ จากนั้นใน folder ของ repo:
nvm install                                # อ่าน .nvmrc ได้ Node 24
```

Docker: บน WSL ใช้ Docker Desktop ฝั่ง Windows (ข้างบน) ส่วน Linux แท้ลง Docker Engine ตาม docs.docker.com/engine/install แล้วรัน `sudo usermod -aG docker $USER` และ logout/login ใหม่ (ไม่อย่างนั้นต้องใส่ `sudo` ทุกครั้ง)

### ตั้งค่าครั้งแรก (ทุก OS)

```bash
git config --global user.name "ชื่อเรา"
git config --global user.email "อีเมลที่ใช้กับ GitHub"
```

**Login GitHub** (ต้องทำก่อน clone เพราะ repo เป็น private และ GitHub ไม่รับรหัสผ่านใน terminal):

1. เปิด VS Code (Windows: ให้ต่อกับ WSL ก่อน) กด `Cmd/Ctrl+Shift+P` → **Git: Clone** → **Clone from GitHub**
2. กด Allow แล้ว login ใน browser จากนั้นเลือก repo ของตัวเอง
3. หลังจากนี้ใช้ `git push` ใน terminal **ของ VS Code** ได้เลย

ไม่ได้ใช้ VS Code หรือวิธีนี้ไม่ผ่าน: ลง GitHub CLI (cli.github.com) แล้วรัน `gh auth login` เลือก GitHub.com → HTTPS → login ผ่าน browser

### เช็กว่าครบ

```bash
git --version        # มีเลขเวอร์ชันก็พอ
node -v              # ต้องขึ้น v24.x
npm -v               # ต้อง 11 ขึ้นไป
python3.12 --version # ต้องขึ้น 3.12.x
docker --version
docker compose version
docker run --rm hello-world   # ต้องเห็น "Hello from Docker!" ถ้า error ให้เปิดแอป Docker Desktop ก่อน
```

## รันในเครื่อง

ครั้งแรกครั้งเดียว:

```bash
cp .env.example .env                      # คำสั่ง test/migrate/seed ในเครื่องต้องใช้ไฟล์นี้
(cd apps/api && npm install)              # สำหรับรัน test และคำสั่ง db ในเครื่อง
(cd apps/ai && python3.12 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt)
(cd apps/ui && npm install && npx playwright install chromium)
```

> **venv ของ Python:** `.venv` ใน `apps/ai` คือที่เก็บ package ของโปรเจกต์นี้ แยกจากเครื่อง ก่อนรัน `pytest`, `ruff` หรือ `pip install` ทุกครั้งต้องเปิดใช้ก่อน: `cd apps/ai && source .venv/bin/activate` (หน้า terminal จะขึ้น `(.venv)`) ปิด terminal แล้วต้องทำใหม่ ถ้าขึ้น `command not found: pytest` แปลว่ายังไม่ได้ activate

> Linux / WSL: ใช้ `npx playwright install --with-deps chromium` แทน (ลง library ของระบบที่ browser ต้องใช้ จะถาม password ของ Ubuntu) ไม่อย่างนั้น Playwright เปิด browser ไม่ได้

ทุกครั้งที่ทำงาน (เปิดแอป Docker Desktop ก่อน):

```bash
docker compose up             # เปิด Postgres + API (:3001) + AI (:8000) ครั้งแรกนานหลายนาที (โหลดและ build image)
```

อีกหน้าต่างหนึ่ง:

```bash
cd apps/ui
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
| test AI | `apps/ai` | `source .venv/bin/activate` แล้ว `pytest` |
| lint AI | `apps/ai` | `source .venv/bin/activate` แล้ว `ruff check` |
| Playwright | `apps/ui` | `npx playwright test` (ดูทีละขั้น: `--ui`) |
| อัดคลิกเป็น test | `apps/ui` | `npx playwright codegen localhost:3000` |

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
