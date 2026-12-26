# Glossary: คำที่ต้องรู้

## 10 คำแรกสำหรับ Mini

| คำ | ความหมาย |
|---|---|
| Repo | โฟลเดอร์โปรเจกต์ที่เก็บโค้ด คู่มือ และประวัติการเปลี่ยนแปลง |
| Terminal / Git Bash | หน้าต่างที่เราพิมพ์คำสั่งให้เครื่องทำงาน |
| Node.js / npm | Node รันโปรแกรม JavaScript ส่วน npm ดาวน์โหลดเครื่องมือและเรียกคำสั่งของโปรเจกต์ |
| Frontend | ส่วนที่ผู้ใช้มองเห็นและกดได้ อยู่ใน `apps/ui` |
| Backend | โปรแกรมใน `apps/api` ที่รับคำขอ ตรวจเงื่อนไข และจัดการข้อมูล |
| API | ข้อตกลงว่าหน้าเว็บต้องขออะไรแบบไหนและจะได้อะไรกลับมา |
| Database / PostgreSQL | ที่เก็บนัดซึ่งยังจำข้อมูลได้แม้เราจะปิดเว็บ |
| Prisma / Migration | Prisma ช่วยคุยกับฐานข้อมูล ส่วน migration คือไฟล์บอกวิธีเปลี่ยนโครงสร้างตาราง |
| Docker | เครื่องมือที่เปิดฐานข้อมูลตามที่พี่เตรียมไว้ในเครื่องของเรา |
| Git / Pull Request (PR) | Git บันทึกการแก้ไข ส่วน PR คือคำขอให้พี่ตรวจงานก่อนรวมเข้ากับงานหลัก |

[กลับไปทำทีละขั้น](docs/mini.md) · คำอื่นด้านล่างเปิดค้นเมื่อต้องใช้เท่านั้น

## Mini · ตามคำขอหนึ่งครั้ง

1. **Client Component** รับข้อมูลในฟอร์มและเรียก `/backend/events` ผ่าน rewrite ดู [LoginForm](apps/ui/src/components/LoginForm.tsx) เป็นตัวอย่างการส่งค่ากลับไป parent
2. **Authentication** ระบุตัวผู้ใช้จาก JWT ใน cookie ผ่าน [Guard](apps/api/src/auth/auth.guard.ts) แล้ว `@CurrentUser()` ส่งผู้ใช้ที่ตรวจแล้วให้ controller
3. **DTO** กำหนดรูปแบบข้อมูลเข้า เช่น [CredentialsDto](apps/api/src/auth/credentials.dto.ts) และ ValidationPipe ปฏิเสธ field นอกเหนือจากที่กำหนด
4. **Authorization** ตรวจใน service ว่าผู้ใช้นั้นมีสิทธิ์ทำรายการนี้หรือไม่ เปรียบเทียบ user.id กับเจ้าของใน DB
5. **Migration** คือชุดคำสั่งเปลี่ยน schema ที่ commit ร่วมกับโค้ด ดู [ตาราง User](apps/api/prisma/migrations/20261226000100_mini_users/migration.sql)
6. **Fixture** เตรียมสถานะเริ่มต้นของ test เช่น [loginAs](apps/ui/e2e/auth.ts) ใช้สร้าง session แยกสำหรับ A และ B

**ทำไมต้องรู้ชื่อ:** ถ้ารู้ว่าสิ่งที่เห็นเรียกว่าอะไร จะค้นเจอ ถามคนในทีมรู้เรื่อง และสั่ง AI ได้แม่นกว่ามาก เช่น "ทำ bottom sheet สำหรับแก้ event บนมือถือ" ได้ผลตรงกว่า "ทำกล่องเด้งจากข้างล่าง"

คำที่มี 📁 คือมีตัวอย่างอยู่ใน repo นี้

## UI (สิ่งที่เห็นบนจอ)

| คำ | ความหมาย |
|---|---|
| **Navbar** 📁 | แถบเมนูด้านบน (`apps/ui/src/components/Navbar.tsx`) |
| **Hamburger menu** 📁 | ปุ่ม ☰ บนมือถือ กดแล้วเมนูโผล่ |
| **Sidebar** | แถบเมนูด้านข้าง มักอยู่บน desktop |
| **Modal / Dialog** | กล่องที่ลอยกลางจอ บังเนื้อหาข้างหลัง ต้องปิดก่อนทำอย่างอื่น |
| **Bottom sheet** | แผ่นที่เลื่อนขึ้นจากขอบล่าง ใช้แทน modal บนมือถือ |
| **Toast** | ข้อความเล็ก ๆ เด้งขึ้นมาแล้วหายเอง เช่น "บันทึกแล้ว" |
| **Dropdown** | กดแล้วมีรายการให้เลือกลงมา |
| **Tabs** | แถบสลับมุมมอง เช่น เดือน / รายการ |
| **Card** 📁 | กล่องสี่เหลี่ยมที่รวมข้อมูล 1 ชิ้น (โน้ตแต่ละอันในหน้า Notes) |
| **Badge / Chip** | ป้ายเล็ก ๆ เช่น ชื่อ event ในช่องวันที่ |
| **Empty state** 📁 | หน้าตาตอนไม่มีข้อมูล ("ยังไม่มีโน้ต") |
| **Skeleton** 📁 | กล่องเทากะพริบระหว่างโหลด (`notes/loading.tsx`) |
| **Spinner** | วงกลมหมุนระหว่างรอ |
| **Banner** 📁 | แถบแจ้งเตือนเต็มความกว้าง (`WakeBanner.tsx`) |
| **Form / Input / Label** | ฟอร์ม, ช่องกรอก, ข้อความกำกับช่อง |

## Layout

| คำ | ความหมาย |
|---|---|
| **Responsive** 📁 | หน้าเปลี่ยนตามขนาดจอ |
| **Breakpoint** 📁 | ความกว้างที่ layout เปลี่ยน เช่น `md:` ของ Tailwind = 768px |
| **Mobile-first** | เขียนสำหรับจอเล็กก่อน แล้วค่อยเพิ่มสำหรับจอใหญ่ (แบบที่ Tailwind ทำ) |
| **Viewport** | พื้นที่ที่มองเห็นใน browser |
| **Flexbox** 📁 | จัดของเรียงแถวเดียว (แนวนอนหรือตั้ง) |
| **Grid** 📁 | จัดของเป็นตาราง เหมาะกับปฏิทิน 7 คอลัมน์ |

## Frontend

| คำ | ความหมาย |
|---|---|
| **Component** 📁 | ชิ้นส่วน UI ที่ใช้ซ้ำได้ |
| **Props** | ค่าที่ส่งเข้า component |
| **Children** 📁 | เนื้อหาที่ซ้อนอยู่ใน component (`layout.tsx` รับ `children`) |
| **State** 📁 | ค่าที่เปลี่ยนได้และทำให้หน้าวาดใหม่ (`open` ใน Navbar) |
| **Hook** 📁 | ฟังก์ชัน `use...` ของ React เช่น `useState`, `useEffect` |
| **Route** | URL แต่ละหน้า (`/notes`) |
| **Layout** 📁 | โครงที่หลายหน้าใช้ร่วมกัน (`app/layout.tsx`) |
| **Server Component** 📁 | component ที่รันบน server ของ Next ดึงข้อมูลได้ตรง (`notes/page.tsx`) |
| **Client Component** 📁 | component ที่รันใน browser มี `'use client'` บนสุด ใช้ state/คลิกได้ |
| **Hydration** | ตอนที่ React ใน browser "ปลุก" HTML จาก server ให้กดได้ |
| **Lazy load** | โหลดของเมื่อจำเป็น เช่น รูปที่ยังไม่เลื่อนถึง |
| **i18n** 📁 | ทำให้เว็บรองรับหลายภาษา (`messages/*.json`) |
| **Proxy / Rewrite** 📁 | Next ส่งต่อ `/backend/...` ไปที่ API (`next.config.ts`) |

## Backend

| คำ | ความหมาย |
|---|---|
| **API / Endpoint** 📁 | ที่อยู่ให้โปรแกรมอื่นเรียก เช่น `GET /notes` |
| **Controller** 📁 | รับ request ส่งต่อ service |
| **Service** 📁 | business logic และคุยกับ DB |
| **Module** 📁 | กลุ่ม controller + service ของเรื่องเดียวกันใน Nest |
| **DTO** 📁 | รูปร่างข้อมูลที่ยอมรับ พร้อมกฎตรวจ (`dto/create-note.dto.ts`) |
| **Validation** 📁 | ตรวจว่าข้อมูลถูกต้องก่อนใช้ |
| **Dependency Injection** 📁 | Nest สร้าง service แล้วส่งให้ตาม constructor |
| **Middleware** | โค้ดที่รันก่อนถึง controller ทุก request |
| **Guard** | ตัวตัดสินว่า request นี้ผ่านได้ไหม (ใช้ทำ auth) |
| **Cron / Interval** 📁 | งานที่รันตามเวลา (`ai-wake.service.ts`) |
| **Swagger / OpenAPI** | หน้าเอกสาร API ที่กด "Try it out" ยิงได้จริง |

## HTTP

| คำ | ความหมาย |
|---|---|
| **Method** | `GET` อ่าน / `POST` สร้าง / `PATCH` แก้บางส่วน / `PUT` แทนทั้งก้อน / `DELETE` ลบ |
| **Status code** | 200 ok, 201 สร้างแล้ว, 204 ไม่มีเนื้อหา, 400 ข้อมูลผิด, 401 ยังไม่ login, 403 ไม่มีสิทธิ์, 404 ไม่เจอ, 409 ชนกัน, 429 ยิงถี่เกิน, 500 server พัง, 503 ยังไม่พร้อม |
| **Header** | ข้อมูลกำกับ request/response เช่น `Content-Type`, `Authorization` |
| **Body** | เนื้อหาของ request/response (มักเป็น JSON) |
| **Query / Param** | `?from=2026-12-01` / `/events/:id` |
| **CORS** | กฎของ browser ที่กันเว็บโดเมนหนึ่งเรียก API อีกโดเมน ([docs/cors-and-proxy.md](docs/cors-and-proxy.md)) |
| **Timeout** | เลิกรอเมื่อเกินเวลาที่กำหนด |

## Auth

| คำ | ความหมาย |
|---|---|
| **Authentication** | พิสูจน์ว่า **เป็นใคร** (login) → พังได้ 401 |
| **Authorization** | ตัดสินว่า **ทำอะไรได้** (แก้ของคนอื่นได้ไหม) → พังได้ 403 |
| **Hash** | แปลงรหัสผ่านทางเดียว ย้อนกลับไม่ได้ (`bcryptjs`) |
| **Salt** | ค่าสุ่มที่ผสมก่อน hash ให้รหัสเดียวกันได้ hash ไม่เหมือนกัน |
| **Session / Token / JWT** | วิธีจำว่าใคร login อยู่ ดู [docs/session-token-jwt.md](docs/session-token-jwt.md) |
| **Cookie / httpOnly** | ข้อมูลที่ browser ส่งไปกับทุก request / แบบที่ JavaScript อ่านไม่ได้ |
| **OAuth** | login ผ่านเจ้าอื่น เช่น "เข้าด้วย Google" |

## Database

| คำ | ความหมาย |
|---|---|
| **Schema** 📁 | โครงสร้างตาราง (`prisma/schema.prisma`) |
| **Model / Table / Row / Column** | ตาราง / แถว / คอลัมน์ |
| **Primary key** 📁 | คอลัมน์ที่ระบุแถวไม่ซ้ำ (`id`) |
| **Foreign key / Relation** | คอลัมน์ที่ชี้ไปอีกตาราง เช่น `event.userId` |
| **Unique constraint** | DB ห้ามค่าซ้ำ เช่น email |
| **Migration** 📁 | ไฟล์ที่เปลี่ยนโครงสร้าง DB ทีละขั้น (`prisma/migrations`) |
| **Seed** 📁 | ข้อมูลตั้งต้นสำหรับพัฒนา (`prisma/seed.ts`) |
| **ORM** 📁 | ตัวช่วยเขียน query ด้วยโค้ดแทน SQL (Prisma) |
| **Transaction** | หลายคำสั่งที่ต้องสำเร็จพร้อมกันหรือไม่สำเร็จเลย |
| **Index** | ตัวช่วยค้นหาเร็ว |
| **N+1** | query 1 ครั้งได้รายการ แล้ว query อีกครั้งต่อทุกแถว: ช้ามาก |

> **Migration กับ Seed ต่างกัน:** migration เปลี่ยน **โครงสร้าง** (เพิ่มตาราง/คอลัมน์) ส่วน seed ใส่ **ข้อมูล**

## Deploy และระบบ

| คำ | ความหมาย |
|---|---|
| **Environment variable (env)** 📁 | ค่าตั้งที่ต่างกันแต่ละที่ เช่น ที่อยู่ DB (`.env.example`) |
| **Build** | แปลงโค้ดให้พร้อมรันจริง |
| **Container / Image** 📁 | กล่องที่มีแอปพร้อมทุกอย่างที่ต้องใช้ / แม่แบบของกล่อง (`Dockerfile`) |
| **Package manager** 📁 | ตัวลง library ให้โปรเจกต์: npm ฝั่ง Node (`package.json`), uv ฝั่ง Python (`requirements.txt`) |
| **Lockfile / pin เวอร์ชัน** 📁 | จดเวอร์ชันที่ใช้ให้ทุกเครื่องได้ตรงกัน (`package-lock.json`, `fastapi==0.168.3` ใน `requirements.txt`) |
| **Virtual environment (venv)** 📁 | ห้องเก็บ package ของ Python แยกตามโปรเจกต์ อยู่ที่ `apps/ai/.venv` ใช้ผ่าน `uv run` |
| **Docker Compose** 📁 | เปิด container ตามที่เขียนไว้ในไฟล์ (`docker-compose.yml` ของเรามี Postgres) |
| **CI / CD** 📁 | รัน test อัตโนมัติทุก PR / deploy อัตโนมัติเมื่อ merge |
| **Server** | เครื่องที่เปิดรอ request ตลอด (Nest บน Render) |
| **Serverless** | ไม่ต้องดูแลเครื่อง ผู้ให้บริการเปิด-ปิดให้ตามการใช้ (Next บน Vercel) |
| **Cold start** 📁 | ช่วงที่ service เพิ่งตื่น ตอบช้ากว่าปกติ ([docs/cold-start.md](docs/cold-start.md)) |
| **Health check** 📁 | endpoint ไว้เช็กว่ายังมีชีวิต (`/health`) |
| **Staging / Production** | ที่ทดสอบก่อนขึ้นจริง / ของจริงที่ผู้ใช้ใช้ |
| **Log** | ข้อความที่แอปเขียนไว้ดูย้อนหลังว่าเกิดอะไร |

## Git และการทำงานเป็นทีม

| คำ | ความหมาย |
|---|---|
| **Repo / Clone** | ที่เก็บโค้ด / สำเนาลงเครื่อง |
| **Template / Fork** | สร้าง repo ใหม่จากแม่แบบ (ไม่ผูกกัน) / สำเนาที่ผูกกับ repo ต้นทาง (ใช้ส่ง PR กลับไปโปรเจกต์ open source) |
| **Branch** | เส้นงานแยกจาก `main` |
| **Commit** | บันทึกการเปลี่ยนแปลง 1 ครั้ง |
| **Pull Request (PR)** | ขอรวม branch เข้า `main` พร้อมให้คนรีวิว |
| **Merge / Squash** | รวม / รวมทุก commit เป็นก้อนเดียว |
| **Rebase** | ย้าย commit ของเราไปต่อท้าย `main` ล่าสุด |
| **Merge conflict** | สองฝั่งแก้บรรทัดเดียวกัน git ตัดสินเองไม่ได้ |
| **Upstream** | repo ต้นทางที่เราดึงของใหม่มา |
| **Code review** | คนอื่นอ่านโค้ดก่อนรวม |
| **Ticket / Issue** | งาน 1 ชิ้นที่ต้องทำ |
| **Sprint / Backlog** | รอบทำงาน 1–2 สัปดาห์ / รายการงานที่ยังไม่ได้ทำ |
| **Bug / Hotfix** | ข้อผิดพลาด / แก้ด่วนบน production |

## AI

| คำ | ความหมาย |
|---|---|
| **LLM** | โมเดลภาษา เช่น Gemini, Claude |
| **Prompt** | ข้อความที่ส่งให้ AI |
| **Structured output** | สั่งให้ AI ตอบเป็น JSON ตาม schema |
| **Hallucination** | AI ตอบมั่ว ๆ ด้วยความมั่นใจ |
| **Token** | หน่วยนับข้อความของ AI (คิดเงิน/โควตาตามนี้) |
| **Rate limit / Quota** | จำกัดจำนวนครั้ง / จำนวนที่ใช้ได้ต่อช่วงเวลา |
| **Tool calling / Agent** | AI เลือกเรียกฟังก์ชันของเราเอง |
| **Prompt injection** | ข้อความในข้อมูลที่หลอกให้ AI ทำตาม |

## คำที่ได้ยินในทีมบ่อย

| คำ | ความหมาย |
|---|---|
| **Deploy / Ship** | เอาขึ้นของจริง |
| **Revert** | ย้อน commit ที่ทำพัง |
| **Refactor** | ปรับโค้ดให้ดีขึ้นโดยพฤติกรรมไม่เปลี่ยน |
| **Tech debt** | โค้ดที่ทำแบบรีบไว้ ต้องกลับมาแก้ทีหลัง |
| **Edge case** | กรณีขอบ ๆ ที่ไม่ค่อยเกิดแต่ทำพังได้ |
| **Happy path** | กรณีที่ทุกอย่างเป็นไปตามปกติ |
| **Reproduce (repro)** | ทำให้บั๊กเกิดซ้ำได้ |
| **LGTM** | "Looks good to me" รีวิวผ่าน |
| **WIP** | ยังทำไม่เสร็จ |
| **Blocker** | ติดอยู่ ไปต่อไม่ได้ |
| **Nit** | ติเล็ก ๆ ไม่สำคัญมาก |

## คู่ที่คนชอบสับสน

- **Modal vs Bottom sheet:** ลอยกลางจอ vs เลื่อนขึ้นจากล่าง
- **Hamburger menu vs Sidebar:** ปุ่มเปิดเมนู vs แถบเมนูด้านข้างที่อาจเปิดค้างไว้
- **Migration vs Seed:** โครงสร้าง vs ข้อมูล
- **Authentication vs Authorization:** เป็นใคร (401) vs ทำอะไรได้ (403)
- **Server vs Serverless:** เปิดรอตลอด vs เปิดเมื่อมีคนใช้ (ทั้งคู่มี server จริง แค่ใครดูแล)
- **Server Component vs Client Component:** รันบน server vs รันใน browser
- **Unit test vs E2E test:** ทดสอบฟังก์ชันเดียว vs ทดสอบทั้งระบบผ่าน browser
