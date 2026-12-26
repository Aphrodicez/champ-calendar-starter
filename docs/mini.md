# ChAMP Calendar Mini · คู่มือนักเรียน

ทำคนเดียว สร้างรายการนัดส่วนตัวที่เพิ่ม อ่าน แก้ไข และลบได้ ข้อมูลอยู่ใน PostgreSQL คนอื่นเข้าถึงนัดเราไม่ได้ ใช้หน้าเดียวทั้งมือถือและ desktop

**หยุดเมื่อครบ 30 ชม.** นับตั้งแต่ setup รวมการอ่าน ทำ PR และแก้บั๊ก ใช้ 26 ชม. ตามตาราง เก็บ 4 ชม. ไว้แก้ปัญหา เมื่อหมดเวลาของขั้นให้ส่งสิ่งที่ลองและ error ที่ลบข้อมูลลับแล้วให้พี่ช่วย ถ้าครบ 30 ชม. ส่งงานเท่าที่ทำได้พร้อมบอกจุดที่ติด ไม่ต้องทำชดเชย

| ขั้น | ชั่วโมง | ส่งอะไรใน PR |
|---|---:|---|
| 1 เปิดระบบ | 1–2 | ผลทดสอบตั้งต้นและเส้นทางของ GET /notes |
| 2 ฐานข้อมูลและ API | 3–9 | migration, DTO, service และ 4 endpoints |
| 3 หน้า agenda | 10–17 | รูป 375px และ 1280px พร้อมการเพิ่ม แก้ ลบ |
| 4 ผู้ใช้และสิทธิ์ | 18–22 | login, reload, logout และหลักฐานแยก A/B |
| 5 ทดสอบและสาธิต | 23–26 | tests, CI, production build และสาธิต |
| สำรอง | 27–30 | แก้ปัญหาของขั้นก่อนหน้าเท่านั้น |

ควรรู้ JavaScript/TypeScript เบื้องต้น, async/await, React props และ state, HTML forms, HTTP/JSON, ตารางและ ID, Git และ terminal ถ้ายังไม่เคยเขียนโปรแกรม ให้ขอชุดฝึกแบบมีพี่ช่วยตาม [คู่มือพี่](mini-staff.md) ก่อนเริ่ม

## 1 · เปิดระบบ (2 ชม.)

ให้พี่แจก template จากสาขา **mini** แล้วใช้ main ของตัวเองเป็นฐาน ตรวจว่ามีไฟล์นี้ก่อนเริ่ม ทำหนึ่ง branch และหนึ่ง PR ต่อขั้น rebase จาก main ก่อน review แล้ว squash merge ถ้าใช้ Windows ให้เปิด Git Bash ใช้ Node.js 24, Git, Docker Desktop และ OpenSSL เปิด Docker Desktop ก่อน

จากราก repo ในเครื่องใหม่ ใช้ฐานข้อมูลฝึกแยกจากงานจริง ถ้ามี .env อยู่แล้วตรวจว่า DATABASE_URL ชี้ PostgreSQL ในเครื่องและพอร์ตตรงกับ DB_PORT อย่าเขียนทับไฟล์เดิม

```bash
bash scripts/mini-check.sh
test -f .env || cp .env.example .env
docker compose up -d --wait
(cd apps/api && npm ci && npm run db:deploy && npm run db:seed)
(cd apps/ui && npm ci && npx playwright install chromium)
```

Terminal A จากราก repo เปิด API โดยสุ่มคีย์ไว้ใน shell เท่านั้น (สุ่มใหม่เมื่อเปิด terminal ใหม่ ต้อง login ใหม่)

```bash
cd apps/api
export JWT_SECRET="$(openssl rand -hex 32)"
npm run start:dev
```

Terminal B จากราก repo เปิดเว็บ

```bash
cd apps/ui
npm run dev
```

เปิด [หน้าแรก](http://localhost:3000) และ [โน้ต](http://localhost:3000/notes) ตรวจ [health](http://localhost:3001/health) จากนั้นรันใน Terminal C จากราก repo

```bash
(cd apps/api && npm test)
(cd apps/ui && npm test && npx playwright test)
```

ถ้าเชื่อมต่อไม่ได้ ตรวจ docker compose ps และพอร์ต 5433, 3001, 3000, 3100 อย่าเปิด server ซ้ำ หลังลง package หรือแก้ .env ให้หยุด process ที่เกี่ยวข้องด้วย Ctrl+C แล้วเปิดใหม่ หาก migration ขอ reset ให้หยุดและถามพี่ก่อน ระวังข้อมูลหาย

**อธิบายใน PR** ตาม GET /notes จาก [Server Component](../apps/ui/src/app/notes/page.tsx) ผ่าน [Notes module](../apps/api/src/notes) ไปถึงตาราง Note ต่างจากการเรียกผ่าน browser อย่างไร

## 2 · ฐานข้อมูลและ API (7 ชม.)

ใช้ 2 ชม. ทำ schema และ migration, 3.5 ชม. ทำ CRUD, 1.5 ชม. ตรวจข้อมูลและลอง API

1. ใน [schema.prisma](../apps/api/prisma/schema.prisma) เพิ่ม Event ที่มี id แบบ Int อัตโนมัติ, title String, startAt และ endAt DateTime, location String? และ userId Int ผูก relation กับ User พร้อมฝั่งย้อนกลับ User หนึ่งคนมีหลาย Event
2. รัน `npm run db:migrate -- --name add_events` ใน apps/api ตรวจ migration และ commit ด้วย
3. เริ่มที่ [EventsModule](../apps/api/src/events/events.module.ts) ลงทะเบียน controller และ service แล้ว import ใน AppModule ทำตาม Notes แยก DTO ของ body และ params ห้าม Prisma ใน controller
4. ใช้ `@UseGuards(AuthGuard)` ที่ controller และรับ `@CurrentUser() user: PublicUser` ตาม [ตัวอย่าง me](../apps/api/src/auth/auth.controller.ts) ส่ง user.id ให้ service ตั้งแต่แรก ห้ามรับ userId จาก body
5. ใช้บัญชีฝึก **a@example.com** และ **b@example.com** รหัสเดียวกันคือคำว่า `demo` ติดกันสามครั้ง เฉพาะในเครื่อง ลองผ่าน [loginAs](../apps/ui/e2e/auth.ts) หรือ HTTP client ที่เก็บ cookie ได้

| Method | Path | ผลที่ต้องได้ |
|---|---|---|
| GET | /events | 200 array เฉพาะเจ้าของ เรียง startAt จากน้อยไปมาก |
| POST | /events | 201 event ใหม่ กำหนดเจ้าของจาก session |
| PATCH | /events/:id | 200 event หลังเปลี่ยนเฉพาะ field ที่ส่ง |
| DELETE | /events/:id | 204 ไม่มี body |

ตัวอย่าง JSON สำหรับ POST

```json
{"title":"ติวคณิต","startAt":"2026-12-21T02:00:00.000Z","endAt":"2026-12-21T03:00:00.000Z","location":"201"}
```

ตรวจ title หลัง trim ต้องไม่ว่าง, id เป็นจำนวนเต็มบวก, เวลา ISO UTC ลงท้าย Z ใช้ DTO และ class-validator ข้อมูลผิดตอบ 400 INVALID_INPUT เช็ก endAt หลัง startAt และวันเดียวกันตาม [sameBangkokDay](../apps/api/src/events/bangkok.ts) ใน service ถ้า PATCH เวลาเดียวให้เทียบกับค่าที่เหลือจาก DB ผิดช่วงตอบ 400 INVALID_RANGE ไม่พบตอบ 404 EVENT_NOT_FOUND คนอื่นแก้หรือลบตอบ 403 FORBIDDEN ส่ง error แบบ `{ "code": "INVALID_RANGE" }`

**อธิบายใน PR** ทำไมต้องเทียบเวลาใน service และทำไมต้องมี foreign key

## 3 · หน้า agenda (8 ชม.)

ใช้ 3 ชม. ทำรายการและฟอร์ม, 3.5 ชม. ต่อ API และ 1.5 ชม. ตรวจสถานะกับขนาดจอ

- สร้าง `apps/ui/src/app/agenda/page.tsx` และลิงก์จากหน้าแรก ใช้ Client Component สำหรับ state และ event handlers
- ก่อนต่อ login ในขั้น 4 ใช้ `await loginAs(page.request, 'a')` ใน Playwright ก่อน page.goto หรือส่ง POST /backend/auth/login จากหน้า localhost ผ่าน DevTools ด้วยบัญชีฝึกเท่านั้น
- เรียก `/backend/events` จาก browser แสดงตามวัน ใช้ [thai-date.ts](../apps/ui/src/lib/thai-date.ts) สำหรับ groupByDay, formatDay, formatTime, toLocalInput และ toUtc รับ datetime-local ละเอียดถึงนาที แสดงเวลาไทยทั้งสองภาษา
- ใช้ [Field, Button และสถานะ](../apps/ui/src/components/Fields.tsx) ทำฟอร์มเดียวสำหรับเพิ่มและแก้ไข ยืนยันก่อนลบ ตรวจ response.ok ก่อนอัปเดตรายการ หลัง reload ต้องยังเห็นผล
- ใน useEffect ใช้ active flag กับผล fetch ใน .then แสดง Loading, Empty, ErrorMessage ใช้ข้อความ Events และ Errors ใน messages ทั้งสองภาษา ถ้าไม่รู้จัก code ใช้ UNKNOWN
- ทดสอบจอ 375px และ 1280px สลับภาษา ลองเวลาที่ UTC อยู่วันก่อนหน้า

**อธิบายใน PR** state ไหนอยู่แค่ในฟอร์ม ข้อมูลไหนต้องอยู่ใน DB

## 4 · ผู้ใช้และสิทธิ์ (5 ชม.)

ใช้ 2 ชม. เชื่อม [LoginForm](../apps/ui/src/components/LoginForm.tsx) และ session, 1.5 ชม. ตรวจสิทธิ์ใน service, 1.5 ชม. ทดสอบสองบัญชี

| Browser path | ผล |
|---|---|
| POST /backend/auth/login | ส่ง email กับ password ได้ 200 พร้อม id, email และ httpOnly cookie |
| GET /backend/auth/me | 200 ได้ผู้ใช้ปัจจุบัน หรือ 401 ถ้าไม่มี session |
| POST /backend/auth/logout | 204 ล้าง cookie แล้วให้หน้าเว็บล้าง user และรายการ |
| POST /backend/auth/register | มีให้แล้ว ส่ง email กับ password ยาวอย่างน้อย 8 ตัวอักษร ไม่ต้องสร้างหน้าสมัคร |

อ่าน me ตอนโหลดหน้า แสดงฟอร์มเมื่อยังไม่ได้ login แสดงข้อผิดพลาดเมื่อกรอกผิดและป้องกันกดซ้ำ ใช้ cookie ผ่าน rewrite ไม่เก็บ JWT ใน localStorage ถ้า session หมดอายุให้กลับไป login และล้างรายการเก่า ตรวจสิทธิ์ใน service ทุกครั้งที่แก้หรือลบ

**อธิบายใน PR** 401 ต่างจาก 403 อย่างไร ทำไมซ่อนปุ่มอย่างเดียวไม่พอ

## 5 · ทดสอบและสาธิต (4 ชม.)

เพิ่มเอง 5 กรณี ใช้ 1.5 ชม. สำหรับ unit tests และ 1 ชม. สำหรับ Playwright

- API Vitest สองกรณี ปฏิเสธช่วงเวลาผิดตอน PATCH และห้ามแก้ข้อมูลคนอื่น ดู [ตัวอย่าง mock Prisma](../apps/api/src/notes/notes.service.spec.ts)
- UI Vitest หนึ่งกรณี ตรวจ validation หรือเวลาเพิ่มเติมจากตัวอย่าง
- Playwright หนึ่ง flow ผ่านหน้าเว็บ login → เพิ่ม → reload → แก้ → ลบ
- Playwright อีกหนึ่ง flow ใช้ page.request เป็น A และ request เป็น B ตาม [ตัวอย่าง](../apps/ui/e2e/auth.spec.ts) ให้ A สร้างนัด ตรวจ B ไม่เห็นใน GET และ PATCH กับ DELETE ของ B ได้ 403 ทั้งคู่ ตรวจข้อมูล A ยังอยู่แล้วลบด้วย A

รันชุดทดสอบขั้น 1 อีกครั้ง จากนั้นหยุด dev server ทั้งสองด้วย Ctrl+C ก่อน build ใช้ terminal A เดิมที่มี JWT_SECRET และ B เดิม

```bash
# A ใน apps/api
npm run test:e2e && npm run build && npm run start:prod
```

```bash
# B ใน apps/ui
npm run build && npm start
```

ใช้ 45 นาทีลอง login และสร้างนัดใน production mode ตรวจ [Mini CI](../.github/workflows/ci.yml) ที่ PR แล้วใช้ 45 นาทีเขียนวิธีรันและสาธิต อธิบายว่า secret อยู่ไหน ทำไมต้องใช้ db:deploy ก่อนเริ่ม API และสาธิตแก้โค้ดเล็ก ๆ ให้พี่ดู

**นอกขอบเขต** ตารางรายเดือน, all-day, ข้ามวัน, แจ้งเตือนเวลาชน, Swagger, Python, Gemini และ cloud deploy ไม่มีคะแนนบังคับ ไม่ต้องเปิดบัญชีหรือใช้บัตร ถ้าอยากฝึกเพิ่มหลังจบ ลองใช้ JSON ตัวอย่างเป็นข้อมูลจำลองให้ตรวจและยืนยันก่อนบันทึก ดูคำศัพท์ใน [GLOSSARY](../GLOSSARY.md)
