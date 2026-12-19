# ขั้น 2: ฐานข้อมูล

**เป้าหมาย:** ออกแบบตาราง `User` กับ `Event` ที่สัมพันธ์กัน และมีข้อมูลตั้งต้นให้พัฒนาต่อ

## ทำอะไร

1. ใน `apps/api` รัน `npm install bcryptjs` (ใช้ hash รหัสผ่านใน seed และในขั้น 4 มี type ให้แล้ว ไม่ต้องลง `@types/bcryptjs`)
2. เพิ่ม model ใน `apps/api/prisma/schema.prisma`
   - `User`: `id`, `email` (unique), `passwordHash`, `createdAt`
   - `Event`: `id`, `title`, `startAt`, `endAt`, `allDay`, `location?`, `description?`, `userId` → `User`, `createdAt`, `updatedAt`
   - `id` เป็นเลขแบบเดียวกับ `Note`: `Int @id @default(autoincrement())`
   - เวลาเป็น `DateTime` (Prisma เก็บเป็น UTC)
3. สร้าง migration: `npm run db:migrate -- --name add_user_event` (สร้าง Prisma client ใหม่ให้ด้วย)
4. แก้ `prisma/seed.ts` ให้มี 2 user (A, B) และ event ของแต่ละคน **ใช้ upsert** รันซ้ำได้
   - รหัสผ่านใน seed ต้อง hash ด้วย `bcryptjs` เหมือนของจริง (เป็นรหัสทดสอบเท่านั้น)
   - ใช้อีเมล `a@example.com` กับ `b@example.com` และรหัสทดสอบอย่างน้อย 8 ตัว (ขั้น 3 และ 4 ใช้ต่อ)
   - user ใช้ upsert ด้วย `email` ได้เลย ส่วน event ไม่มีฟิลด์ที่ไม่ซ้ำ ให้กำหนด `id` เองแล้ว upsert ด้วย `id` แบบ `Note` (ถ้าใช้ `create` รันซ้ำจะได้ event ซ้ำ)
   - ตารางไหนกำหนด `id` เอง ต้องเรียก `setval` ของตารางนั้นด้วย (ดูท้าย `seed.ts`) เปลี่ยนชื่อ `"Note"` เป็น `"Event"` หรือ `"User"` ไม่อย่างนั้นเพิ่มแถวใหม่แล้วจะเจอ `Unique constraint failed on the constraint: ...` ใน log ของ API
5. รัน `docker compose up -d --build api` แล้วดู `docker compose logs api` ว่าเปิดได้ไม่มี error
   - ต้องมี `--build` เพราะเพิ่งลง package ใหม่ และ container รัน seed ทุกครั้งที่เปิด ถ้าไม่ build จะขึ้นว่าหา `bcryptjs` ไม่เจอ
   - ครั้งต่อไปที่แก้แค่ตาราง ไม่ได้ลง package ใช้ `docker compose restart api` ก็พอ
6. ลอง `npm run db:reset` แล้ว seed ใหม่ **รันเองในเทอร์มินัล** ถ้าให้ AI รัน Prisma จะไม่ยอม (กันไม่ให้ AI ล้าง DB)

## Checklist

- [ ] migration อยู่ใน git
- [ ] seed รัน 2 รอบติดกันได้ไม่ error ไม่มีข้อมูลซ้ำ
- [ ] ดูข้อมูลได้ด้วย `npx prisma studio` (ถ้า browser ไม่เปิดเองหรือขึ้น error `xdg-open` ให้ใช้ `npx prisma studio --browser none` แล้วเปิดลิงก์ที่มันแสดงเอง)

## ตอบใน PR

1. migration กับ seed ต่างกันอย่างไร ตอน deploy ใช้ตัวไหน
2. ถ้าลบ user ที่มี event อยู่ ควรเกิดอะไรขึ้น เลือก `onDelete` แบบไหน เพราะอะไร
3. ทำไมใช้ SQL (Postgres) กับโจทย์นี้ ไม่ใช้ NoSQL
