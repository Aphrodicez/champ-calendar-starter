# ขั้น 2: ฐานข้อมูล

**เป้าหมาย:** ออกแบบตาราง `User` กับ `Event` ที่สัมพันธ์กัน และมีข้อมูลตั้งต้นให้พัฒนาต่อ

## ทำอะไร

1. เพิ่ม model ใน `apps/api/prisma/schema.prisma`
   - `User`: `id`, `email` (unique), `passwordHash`, `createdAt`
   - `Event`: `id`, `title`, `startAt`, `endAt`, `allDay`, `location?`, `description?`, `userId` → `User`, `createdAt`, `updatedAt`
   - เวลาเป็น `DateTime` (Prisma เก็บเป็น UTC)
2. สร้าง migration: `npm run db:migrate -- --name add_user_event` (สร้าง Prisma client ใหม่ให้ด้วย) แล้ว `docker compose restart api` ให้ container รู้จักตารางใหม่
3. แก้ `prisma/seed.ts` ให้มี 2 user (A, B) และ event ของแต่ละคน **ใช้ upsert** รันซ้ำได้
   - รหัสผ่านใน seed ต้อง hash ด้วย `bcryptjs` เหมือนของจริง (เป็นรหัสทดสอบเท่านั้น)
4. ลอง `npm run db:reset` แล้ว seed ใหม่ **รันเองในเทอร์มินัล** ถ้าให้ AI รัน Prisma จะไม่ยอม (กันไม่ให้ AI ล้าง DB)

## Checklist

- [ ] migration อยู่ใน git
- [ ] seed รัน 2 รอบติดกันได้ไม่ error ไม่มีข้อมูลซ้ำ
- [ ] ดูข้อมูลได้ด้วย `npx prisma studio`

## ตอบใน PR

1. migration กับ seed ต่างกันอย่างไร ตอน deploy ใช้ตัวไหน
2. ถ้าลบ user ที่มี event อยู่ ควรเกิดอะไรขึ้น เลือก `onDelete` แบบไหน เพราะอะไร
3. ทำไมใช้ SQL (Postgres) กับโจทย์นี้ ไม่ใช้ NoSQL
