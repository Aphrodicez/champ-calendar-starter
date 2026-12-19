# ChAMP Calendar Starter

Starter สำหรับ Sprint 0 ของ ChAMP Dev: แต่ละคนทำ **เว็บปฏิทิน (Calendar)** ของตัวเองครบทั้งระบบ ตั้งแต่หน้าเว็บ, API, ฐานข้อมูล, login, AI จนถึง deploy จริงด้วยบริการแบบฟรี

ไม่มีสอนเป็นคาบ ทุกอย่างอยู่ใน repo นี้: อ่าน → ทำทีละขั้น → เปิด PR → คุยกับพี่

| อ่านอะไร                                     | เมื่อไร                                                          |
| -------------------------------------------- | ---------------------------------------------------------------- |
| [docs/steps/README.md](docs/steps/README.md) | โจทย์ทั้งหมดและลำดับขั้น                                         |
| [GUIDELINE.md](GUIDELINE.md)                 | กฎการเขียนโค้ดที่ต้องทำตาม (มีตัวอย่างผิด/ถูก)                   |
| [GLOSSARY.md](GLOSSARY.md)                   | เจอคำที่ไม่รู้จัก                                                |
| [AGENTS.md](AGENTS.md)                       | ถ้าใช้ AI ช่วยเขียนโค้ด (Antigravity, Copilot ฯลฯ) จะอ่านไฟล์นี้ |
| [docs/git-workflow.md](docs/git-workflow.md) | branch, PR, rebase และวิธีกู้เมื่อพัง                            |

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

เปิดลิงก์แล้วทำตามวิธีของ OS ตัวเอง **ดูเวอร์ชันให้ตรงก่อนกดโหลด** หน้าเว็บมักเสนอรุ่นล่าสุด ซึ่งไม่ใช่รุ่นที่เราใช้ ตัวไหนมีอยู่แล้วและเวอร์ชันตรง ไม่ต้องลงใหม่

| โปรแกรม                         | เวอร์ชัน | วิธีติดตั้ง                                                                                  | ระวัง                                                                                             |
| ------------------------------- | -------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Git                             | ล่าสุด   | [git-scm.com](https://git-scm.com/downloads)                                                 | Windows จะได้ Git Bash มาด้วย                                                                     |
| Node.js (มี npm มาด้วย)         | **24**   | [nodejs.org](https://nodejs.org/en/download)                                                 | เลือก **v24** เองในช่องเวอร์ชัน ถ้ามี nvm อยู่แล้วให้ลงผ่าน nvm (ดูใต้ [เช็กว่าครบ](#เช็กว่าครบ)) |
| Python (มี pip และ venv มาด้วย) | **3.12** | [Python 3.12.10](https://www.python.org/downloads/release/python-31210/) เลื่อนลงไปที่ Files | อย่ากดปุ่มโหลดหน้าแรกของ python.org จะได้รุ่นใหม่กว่า ส่วน Linux ดู[ข้างล่าง](#linux--wsl-ubuntu) |
| Docker Desktop                  | ล่าสุด   | [docs.docker.com](https://docs.docker.com/get-started/get-docker/)                           | ลงแล้วเปิดแอปและกดยอมรับเงื่อนไขก่อนใช้                                                           |
| VS Code (หรือ editor อื่น)      | ล่าสุด   | [code.visualstudio.com](https://code.visualstudio.com/download)                              |                                                                                                   |

ลงครบแล้วอ่านหัวข้อของ OS ตัวเองต่อ (macOS ไม่มีอะไรเพิ่ม ข้ามไป [ตั้งค่าครั้งแรก](#ตั้งค่าครั้งแรก-ทุก-os) ได้เลย)

### Windows (ใช้ Git Bash)

คำสั่งทั้งหมดใน repo นี้เป็นแบบ bash ใช้ใน PowerShell หรือ CMD ไม่ได้ทุกคำสั่ง ให้ใช้ **Git Bash** ซึ่งมากับ Git

1. รีสตาร์ทเครื่อง แล้วเปิดแอป Docker Desktop ถ้ามันบอกว่า WSL เก่าหรือยังไม่มี ให้เปิด PowerShell แบบ Administrator รัน `wsl --update` แล้วรีสตาร์ทอีกครั้ง (Docker ใช้ WSL อยู่เบื้องหลัง เราไม่ต้องลง Ubuntu)
2. ตั้งให้ VS Code ใช้ Git Bash: กด `Ctrl+Shift+P` → **Terminal: Select Default Profile** → **Git Bash** แล้วเปิด terminal ใหม่ (Terminal → New Terminal) จากนี้รันทุกคำสั่งในนี้
3. ตอน clone เลือกโฟลเดอร์ที่ path เป็นภาษาอังกฤษ ไม่มีเว้นวรรค และ**ไม่อยู่ใน OneDrive** เช่น `C:\dev` (Desktop และ Documents ของหลายเครื่องอยู่ใน OneDrive ทำให้ `npm install` ช้าหรือ error)

คำสั่งที่ต่างจาก Mac มีแค่ของ Python:

| Mac / Linux                 | Windows (Git Bash)              |
| --------------------------- | ------------------------------- |
| `python3.12`                | `py -3.12`                      |
| `.venv/bin/...`             | `.venv/Scripts/...`             |
| `source .venv/bin/activate` | `source .venv/Scripts/activate` |

<details>
<summary>ทางสำรอง: ใช้ WSL2 (ถ้า Git Bash ติดปัญหาที่แก้ไม่ได้ หรือถนัด Linux อยู่แล้ว)</summary>

1. เปิด PowerShell แบบ Administrator: `wsl --install` ([คู่มือ](https://learn.microsoft.com/windows/wsl/install)) แล้วรีสตาร์ทเครื่อง ตั้ง username/password ของ Ubuntu
2. ลง Docker Desktop ฝั่ง Windows แล้วเปิด Settings → Resources → WSL integration → เปิด Ubuntu
3. ลง VS Code ฝั่ง Windows และ extension **WSL** แล้วเปิดโฟลเดอร์ผ่าน `code .` จากใน Ubuntu
4. จากนี้ทำทุกอย่าง**ใน Ubuntu** ตามหัวข้อ "Linux / WSL" ข้างล่าง และ clone repo ไว้ใน Ubuntu (`~/...`) ห้ามไว้ใน `/mnt/c/...` (ช้ามากและ hot reload ไม่ทำงาน)

</details>

### Linux / WSL (Ubuntu)

- **Python:** python.org ไม่มีตัวติดตั้งสำหรับ Linux ให้ใช้ `sudo apt update && sudo apt install -y python3.12 python3.12-venv` (Ubuntu 24.04 มี 3.12 อยู่แล้ว)
- **Docker:** บน WSL ใช้ Docker Desktop ฝั่ง Windows ส่วน Linux แท้ลง [Docker Engine](https://docs.docker.com/engine/install/) แล้วรัน `sudo usermod -aG docker $USER` และ logout/login ใหม่ (ไม่อย่างนั้นต้องใส่ `sudo` ทุกครั้ง)

### ตั้งค่าครั้งแรก (ทุก OS)

```bash
git config --global user.name "ชื่อเรา"
git config --global user.email "อีเมลที่ใช้กับ GitHub"
```

**Login GitHub** (ต้องทำก่อน clone เพราะ repo เป็น private และ GitHub ไม่รับรหัสผ่านใน terminal):

1. เปิด VS Code กด `Cmd/Ctrl+Shift+P` → **Git: Clone** → **Clone from GitHub**
2. กด Allow แล้ว login ใน browser จากนั้นเลือก repo ของตัวเอง
3. หลังจากนี้ใช้ `git push` ใน terminal **ของ VS Code** ได้เลย

ไม่ได้ใช้ VS Code หรือวิธีนี้ไม่ผ่าน: ลง GitHub CLI (cli.github.com) แล้วรัน `gh auth login` เลือก GitHub.com → HTTPS → login ผ่าน browser

### เช็กว่าครบ

```bash
git --version        # มีเลขเวอร์ชันก็พอ
node -v              # ต้องขึ้น v24.x
npm -v               # ต้อง 11 ขึ้นไป
python3.12 --version # ต้องขึ้น 3.12.x (Windows: py -3.12 --version)
docker --version
docker compose version
docker run --rm hello-world   # ต้องเห็น "Hello from Docker!" ถ้า error ให้เปิดแอป Docker Desktop ก่อน
```

**ถ้า `node -v` ไม่ใช่ v24** แปลว่าเครื่องมี Node รุ่นอื่นอยู่ก่อนแล้ว และ terminal ไปเรียกตัวนั้นแทน รัน `nvm version` ดูว่ามี nvm ไหม แล้วทำตามกรณีของตัวเอง:

| เครื่องเรา                      | ทำอย่างไร                                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| Windows ที่มี nvm               | `nvm install 24` แล้ว `nvm use 24`                                                                  |
| Mac / Linux ที่มี nvm           | `nvm install 24` แล้ว `nvm alias default 24` (ไม่อย่างนั้น terminal ที่เปิดใหม่จะกลับไปใช้รุ่นเดิม) |
| ไม่มี nvm (`command not found`) | ถอน Node ตัวเก่าออก แล้วลง Node 24 จาก[ลิงก์ข้างบน](#สิ่งที่ต้องลงในเครื่อง)ใหม่                    |

จากนั้นปิด terminal ทุกอัน (Windows: ปิด VS Code ทุกหน้าต่าง) เปิดใหม่ แล้วเช็ก `node -v` อีกครั้ง ใช้ nvm แล้วอยากกลับไปรุ่นเดิมสำหรับโปรเจกต์อื่น: `nvm use <รุ่นเดิม>`

## รันในเครื่อง

ครั้งแรกครั้งเดียว:

```bash
cp .env.example .env                      # ทุกส่วนอ่านค่าจากไฟล์นี้ไฟล์เดียว
(cd apps/api && npm install)
(cd apps/ui && npm install && npx playwright install chromium)
```

ส่วน Python ใช้บรรทัดของเครื่องตัวเอง:

```bash
# Mac / Linux
(cd apps/ai && python3.12 -m venv .venv && .venv/bin/pip install -r requirements-dev.txt)
```

```bash
# Windows (Git Bash)
(cd apps/ai && py -3.12 -m venv .venv && .venv/Scripts/pip install -r requirements-dev.txt)
```

แล้วเปิดแอป Docker Desktop และสร้างฐานข้อมูล:

```bash
docker compose up -d --wait                              # เปิด Postgres (Docker ใช้แค่ตัวนี้)
(cd apps/api && npm run db:deploy && npm run db:seed)    # สร้างตาราง แล้วใส่ข้อมูลตัวอย่าง
```

> `npm install` อาจขึ้นว่ามี vulnerabilities และแนะนำ `npm audit fix --force` **ไม่ต้องรัน** มันอาจเปลี่ยนเวอร์ชัน package จนโปรเจกต์พัง

> **venv ของ Python:** `.venv` ใน `apps/ai` คือที่เก็บ package ของโปรเจกต์นี้ แยกจากเครื่อง ก่อนรัน `uvicorn`, `pytest`, `ruff` หรือ `pip install` ทุกครั้งต้องเปิดใช้ก่อน: `cd apps/ai && source .venv/bin/activate` (Windows: `source .venv/Scripts/activate`) (หน้า terminal จะขึ้น `(.venv)`) ปิด terminal แล้วต้องทำใหม่ ถ้าขึ้น `command not found: pytest` แปลว่ายังไม่ได้ activate

> Linux / WSL: ใช้ `npx playwright install --with-deps chromium` แทน (ลง library ของระบบที่ browser ต้องใช้ จะถาม password ของ Ubuntu) ไม่อย่างนั้น Playwright เปิด browser ไม่ได้

### ทุกครั้งที่ทำงาน

เปิดแอป Docker Desktop แล้วเปิด Postgres ที่ root ของ repo (ถ้าเปิดอยู่แล้วรันซ้ำได้):

```bash
docker compose up -d --wait
```

แล้วเปิด terminal แยกทีละตัว (VS Code กด `+` ในแถบ terminal) ทุกตัวเริ่มจาก root ของ repo และปล่อยรันค้างไว้:

```bash
# terminal 1: API → http://localhost:3001
cd apps/api
npm run start:dev
```

```bash
# terminal 2: หน้าเว็บ → http://localhost:3000
cd apps/ui
npm run dev
```

```bash
# terminal 3: AI → http://localhost:8000 (ยังไม่ต้องเปิดจนถึงขั้น 5)
cd apps/ai
source .venv/bin/activate        # Windows: source .venv/Scripts/activate
uvicorn app.main:create_app --factory --port 8000 --reload
```

เปิด http://localhost:3000/notes ต้องเห็นโน้ตตัวอย่าง 3 อัน ลองกดสลับภาษาบน Navbar และย่อจอให้แคบดู hamburger menu

แก้โค้ดแล้ว save ทุกตัวอัปเดตเอง แต่ถ้า**ลง package ใหม่ แก้ `.env` หรือแก้ไฟล์ตั้งค่า** ให้กด `Ctrl+C` ใน terminal ของตัวนั้นแล้วรันใหม่

เลิกทำงาน: กด `Ctrl+C` ทุก terminal แล้วรัน `docker compose stop` (ข้อมูลไม่หาย)

> Postgres ของเราใช้พอร์ต **5433** บนเครื่อง (ไม่ใช่ 5432) กันชนกับ Postgres ที่อาจลงไว้แล้ว ถ้าเครื่องเรามีตัวอื่นใช้ 5433 อยู่ด้วย ดู [พอร์ต 5433 ชน](#พอร์ต-5433-ชน)

## ปัญหาที่เจอบ่อย

| อาการ                                                                                                   | ทำอย่างไร                                                                                                                         |
| ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| API ขึ้น `Can't reach database server` หรือ `ECONNREFUSED ...:5433`                                     | เปิดแอป Docker Desktop แล้วรัน `docker compose up -d --wait`                                                                      |
| `P1000: Authentication failed` ตอน `db:deploy` หรือ `port is already allocated` ตอน `docker compose up` | มีโปรแกรมอื่นใช้พอร์ต 5433 อยู่ ดู [พอร์ต 5433 ชน](#พอร์ต-5433-ชน)                                                                |
| `EADDRINUSE` หรือ `address already in use` (พอร์ต 3000, 3001 หรือ 8000)                                 | มีตัวเก่ารันค้างอยู่: กด `Ctrl+C` ใน terminal เก่า ถ้าหาไม่เจอให้ปิด VS Code ทุกหน้าต่างแล้วเปิดใหม่                              |
| API ขึ้น `Cannot find module ...` ที่มีคำว่า `dist`                                                     | เปิด API ซ้ำสองตัว หรือรัน `npm run build` ตอน API เปิดอยู่ (ตัวใหม่ลบ `dist` ของตัวเก่า): กด `Ctrl+C` ให้หมดแล้วเปิดใหม่ตัวเดียว |
| แก้ `.env` หรือลง package ใหม่แล้วไม่มีอะไรเปลี่ยน                                                      | กด `Ctrl+C` แล้วรันตัวนั้นใหม่                                                                                                    |
| ตารางในฐานข้อมูลไม่ตรงกับ `schema.prisma` (เช่น `The table ... does not exist`)                         | `npm run db:migrate -- --name <ชื่อ>` ใน `apps/api` ถ้าเพิ่ง pull migration มา ใช้ `npm run db:deploy`                            |
| AI (Claude Code, Codex ฯลฯ) รัน `npm run db:reset` แล้ว Prisma ไม่ยอม                                   | ตั้งใจให้เป็นแบบนั้น: Prisma กันไม่ให้ AI ล้าง DB เอง ให้รันคำสั่งนี้เองในเทอร์มินัล                                              |
| `gh pr create` ไปเปิด PR ที่ repo starter                                                               | `gh repo set-default <ชื่อเรา>/<ชื่อ repo>` (เกิดหลังเพิ่ม remote `upstream`)                                                     |
| Windows: `python3.12: command not found` หรือ `.venv/bin/activate: No such file`                        | ใช้ `py -3.12` และ `.venv/Scripts/activate` (ดู [Windows](#windows-ใช้-git-bash))                                                 |
| ลง Node 24 แล้วแต่ `node -v` ยังเป็นรุ่นอื่น                                                            | เครื่องมี Node รุ่นอื่นอยู่ก่อน ดูวิธีแก้ใต้ [เช็กว่าครบ](#เช็กว่าครบ)                                                            |
| Windows: ลงโปรแกรมแล้วแต่ขึ้น `command not found`                                                       | ปิด VS Code ทุกหน้าต่างแล้วเปิดใหม่ terminal เก่ายังไม่รู้จักโปรแกรมที่เพิ่งลง                                                    |
| Windows: ส่งภาษาไทยด้วย `curl -d` แล้วในฐานข้อมูลเป็น `???`                                             | เป็นที่ Git Bash ไม่ใช่โค้ดเรา ให้ลองภาษาไทยผ่านหน้าเว็บหรือ Swagger แทน                                                          |
| check `secrets` แดง                                                                                     | ดู [docs/git-workflow.md](docs/git-workflow.md#check-secrets-แดง)                                                                 |

### พอร์ต 5433 ชน

เกิดเมื่อเครื่องมี Postgres อีกตัว (ลงไว้เอง หรือ container ของโปรเจกต์อื่น) ใช้พอร์ต 5433 อยู่ บน Windows `docker compose up` อาจขึ้น `Healthy` ตามปกติ แต่ API ไปคุยกับ Postgres ตัวนั้นแทนของเรา จึงขึ้นว่ารหัสผ่านผิด

ไม่ต้องถอนตัวเดิม ให้ย้ายของเราไปพอร์ต 5434 โดยแก้ 2 ที่ให้เลขตรงกัน:

1. `docker-compose.yml`: `"5433:5432"` → `"5434:5432"` (แก้แค่เลขหน้า)
2. `.env`: ใน `DATABASE_URL` เปลี่ยน `localhost:5433` → `localhost:5434`

แล้วรันที่ root ของ repo:

```bash
docker compose up -d --wait
(cd apps/api && npm run db:deploy && npm run db:seed)
```

ถ้า API เปิดอยู่ ให้กด `Ctrl+C` แล้วรันใหม่

### คำสั่งที่ใช้บ่อย

Windows เปลี่ยน `.venv/bin/activate` เป็น `.venv/Scripts/activate`

| ทำอะไร               | ที่ไหน     | คำสั่ง                                        |
| -------------------- | ---------- | --------------------------------------------- |
| unit test API        | `apps/api` | `npm test`                                    |
| e2e test API         | `apps/api` | `npm run test:e2e` (ต้องเปิด Postgres)        |
| lint / typecheck API | `apps/api` | `npm run lint` / `npm run typecheck`          |
| สร้าง migration      | `apps/api` | `npm run db:migrate -- --name <ชื่อ>`         |
| ใส่ข้อมูลตั้งต้น     | `apps/api` | `npm run db:seed`                             |
| ล้าง DB ในเครื่อง    | `apps/api` | `npm run db:reset`                            |
| test AI              | `apps/ai`  | `source .venv/bin/activate` แล้ว `pytest`     |
| lint AI              | `apps/ai`  | `source .venv/bin/activate` แล้ว `ruff check` |
| Playwright           | `apps/ui`  | `npx playwright test` (ดูทีละขั้น: `--ui`)    |
| อัดคลิกเป็น test     | `apps/ui`  | `npx playwright codegen localhost:3000`       |

## ขั้นตอนของ Sprint 0

| ขั้น                              | ทำอะไร                                                              |
| --------------------------------- | ------------------------------------------------------------------- |
| [0](docs/steps/0-setup.md)        | สร้าง repo จาก template, รันให้ได้, อ่านโค้ดตัวอย่าง                |
| [1](docs/steps/1-pages.md)        | หน้าปฏิทินด้วย mock data (responsive, skeleton, ไทย/อังกฤษ)         |
| [2](docs/steps/2-database.md)     | Model, migration, seed                                              |
| [3](docs/steps/3-events-api.md)   | Events API, Swagger, ต่อหน้าเว็บกับ API (เจอ CORS แล้วย้ายไป proxy) |
| [4](docs/steps/4-auth.md)         | Sign up / login, JWT, Guard, แก้ได้เฉพาะของตัวเอง                   |
| [5](docs/steps/5-ai.md)           | วางข้อความ → AI ร่าง event ให้ตรวจก่อนบันทึก                        |
| [6](docs/steps/6-ci-cd-deploy.md) | CI, deploy ขึ้น Vercel + Render + Neon                              |
| [7](docs/steps/7-wrap-up.md)      | คุยจบกับพี่                                                         |

1 ขั้น = 1 branch = 1 PR

## ติดตรงไหน

1. อ่าน error ให้จบ แล้วค้นด้วยข้อความ error
2. ดู [GLOSSARY.md](GLOSSARY.md) และ docs ของขั้นนั้น
3. ถามในกลุ่ม พร้อมแนบ: ทำอะไร, คาดว่าจะเกิดอะไร, เกิดอะไรจริง, error เต็ม ๆ

## CI ของ repo นี้

`.github/workflows/rules.yml` เป็นของพี่: เช็ก lint, กฎของ repo และหา secret ที่หลุดในทุก PR **ห้ามแก้** (มีการเช็ก hash) ถ้าคิดว่ากฎผิด เปิด issue คุยได้เลย

CI ของเราเอง (test, build) เขียนเองใน `ci.yml` ในขั้น 6
