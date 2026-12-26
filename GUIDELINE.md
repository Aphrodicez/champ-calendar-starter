# Guideline: กฎการเขียนโค้ด

> สำหรับ Mini ให้ใช้ [โจทย์ 16 ขั้น](docs/mini.md) ส่งงาน 5 รอบ A–E ใช้ AuthModule และ Mini CI ที่ให้มา ข้ามหัวข้อ AI ตารางเดือน และ cloud

กฎพวกนี้คือสิ่งที่ทีมจริงคาดหวัง บางข้อมี lint หรือ CI จับให้ บางข้อพี่ดูตอน review ทุกข้อมีเหตุผลอยู่ ถ้าไม่เห็นด้วย เปิด issue คุยได้

## 1. MVC: Controller → Service → DB

**Controller** รับ request แล้วส่งต่อ **Service** ทำ business logic และคุยกับ DB ผ่าน Prisma

```ts
// ❌ ผิด: Controller เรียก Prisma และมี logic เอง
@Post()
async create(@Body() dto: CreateEventDto) {
  if (dto.endAt < dto.startAt) throw new BadRequestException();
  return this.prisma.event.create({ data: dto });
}

// ✅ ถูก: Controller ส่งต่ออย่างเดียว
@Post()
create(@Body() dto: CreateEventDto, @CurrentUser() user: User) {
  return this.events.create(user.id, dto);
}
```

**ทำไม:** logic ที่อยู่ใน Service ใช้ซ้ำได้ (ทั้งจากปุ่มบนเว็บและจาก AI) และเขียน unit test ได้โดยไม่ต้องยิง HTTP
**ใครจับ:** lint ห้าม import Prisma ในไฟล์ `*.controller.ts`

## 2. ข้อมูลเข้า API ต้องผ่าน DTO

ทุก body, param และ query มี DTO ที่ใส่ validation (`class-validator`) ระบบตั้ง `ValidationPipe` ไว้แล้วให้ **ปฏิเสธฟิลด์ที่ไม่รู้จัก** (ได้ 400)

**ทำไม:** ข้อมูลจาก browser เชื่อไม่ได้ ใครก็ยิงอะไรมาก็ได้ ข้อมูลจาก AI ก็เชื่อไม่ได้เหมือนกัน

## 3. ห้ามใช้ `any`

ใช้ type จริง หรือ `unknown` แล้วตรวจก่อนใช้

**ทำไม:** `any` ปิดการตรวจของ TypeScript บั๊กจะไปโผล่ตอนรันแทนตอนเขียน
**ใครจับ:** lint ทั้ง `apps/api` และ `apps/ui`

## 4. อ่าน env ที่เดียว

API อ่าน `process.env` ได้เฉพาะใน `apps/api/src/config/` ที่อื่นรับค่าผ่าน `ENV` ที่ inject มา เพิ่มตัวแปรใหม่ต้องใส่ทั้งใน schema ของ `env.ts` และใน `.env.example`

**ทำไม:** แอปเช็ก env ครบตั้งแต่ตอนเปิด ขาดตัวไหนบอกชื่อชัด ๆ ไม่ไปพังกลางทาง
**ใครจับ:** lint (`node/no-process-env`)

## 5. ห้าม commit secret

`.env`, API key, รหัสผ่าน, token ห้ามอยู่ใน git **ทำเหมือน repo เป็น public เสมอ** แม้ตั้งเป็น private ถ้าหลุดไปแล้ว การลบใน commit ใหม่ไม่ช่วย ต้อง **เปลี่ยน key ทิ้งทันที**

ค่าลับปลอมใน test ให้เขียนแบบที่ดูออกว่าปลอม เช่น `'x'.repeat(32)` ไม่อย่างนั้น gitleaks จะคิดว่าเป็น key จริง (`gitleaks:allow` ใช้ได้เฉพาะค่าปลอมใน test ห้ามใช้ซ่อนของจริง)

**ใครจับ:** gitleaks ใน CI

## 6. `/health` ห้ามแตะ DB หรือ AI

`/health` ใช้ตรวจว่า API ทำงานอยู่ ต้องตอบเร็วเสมอ ตรวจการเชื่อมต่อฐานข้อมูลแยกด้วยหน้าโน้ต

## 7. ห้ามเก็บข้อมูลสำคัญใน memory หรือไฟล์ในเครื่อง

ข้อมูลที่ต้องอยู่ต่อเก็บใน Postgres เท่านั้น ตัวแปรใน memory หายเมื่อ service หลับหรือ deploy ใหม่

## 8. Auth

- เก็บรหัสผ่านเป็น hash ด้วย **`bcryptjs` cost 12** เท่านั้น ห้ามเขียน hash เอง ห้ามใช้ `md5`/`sha256`
- **ห้ามส่ง `passwordHash` ออกจาก API** ทุก response ที่มีข้อมูล user ต้องตัดฟิลด์นี้ออก
- **ห้าม log รหัสผ่าน** แม้ตอน debug
- Login ผิดตอบข้อความเดียวกันเสมอ ("อีเมลหรือรหัสผ่านไม่ถูกต้อง") ไม่บอกว่าผิดที่ไหน
- อีเมลซ้ำสมัครไม่ได้ (unique constraint)
- JWT เก็บใน cookie แบบ `httpOnly` ส่วน Guard รับ `Authorization: Bearer` ได้ด้วย สำหรับทดสอบ API
- ไม่มีสิทธิ์ (ไม่ login) ตอบ 401 / login แล้วแต่ไม่ใช่ของตัวเอง ตอบ 403
- **ซ่อนปุ่มไม่ใช่การป้องกัน** API ต้องเช็กเจ้าของข้อมูลเองทุกครั้ง

## 9. หน้าเว็บ

- ข้อความทุกตัวบนหน้าอยู่ใน `apps/ui/messages/th.json` และ `en.json` ห้ามเขียนข้อความตรง ๆ ใน component
- API ตอบ error เป็น **รหัส** เช่น `EVENT_NOT_FOUND` แล้วหน้าเว็บแปลเป็นภาษาที่ผู้ใช้เลือก
- เก็บเวลาเป็น **UTC** แสดงเป็น **เวลาไทย**
- ทุกหน้าที่โหลดข้อมูลมี 3 สถานะ: **กำลังโหลด (skeleton)**, **ว่าง**, **error**
- ใช้ได้ทั้งจอ **375px** และ **1280px**
- ดึงข้อมูลใน Client Component: เรียก `setState` ใน `.then` ของ fetch พร้อมตัวแปร `active` กันผลเก่ามาทับ (lint `react-hooks/set-state-in-effect` ไม่ยอมให้ `setState` ตรง ๆ ใน `useEffect` ตามที่ tutorial หลายที่สอน) หรือดึงใน Server Component แทน
- ฟอร์มมี `<label>` ทุกช่อง (Playwright ก็หาจาก label ด้วย)

## 10. Git

- Mini ส่ง 1 รอบ (A–E) = 1 branch = 1 PR เข้า `main` ของ repo ตัวเอง รวม 5 PR สำหรับ 16 ขั้น
- ห้าม push เข้า `main` ตรง และ merge เมื่อ check เขียวทุกตัวเท่านั้น (ไม่มี branch protection บล็อก เป็นกฎที่พี่ตรวจจากประวัติ)
- Merge แบบ **squash**
- ก่อนขอ review ให้ **rebase บน `main`** ล่าสุด
- ดู [docs/git-workflow.md](docs/git-workflow.md)

## 11. ใช้ AI ช่วยเขียนโค้ดได้ แต่...

- **ต้องอธิบายได้ทุกบรรทัด** ตอนคุยจบพี่จะชี้บรรทัดแล้วถาม และให้แก้สด
- AI ต้องทำตามกฎในไฟล์นี้ด้วย (อยู่ใน [AGENTS.md](AGENTS.md) แล้ว)
- ห้ามเอาโค้ดหรือข้อมูลของบริษัทไปใส่ใน AI แบบฟรี ถ้าบริษัทยังไม่อนุญาต
- หากเครื่องมือขอให้ล้างฐานข้อมูล ให้หยุดแล้วถามพี่ก่อน
