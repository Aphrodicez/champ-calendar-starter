# ขั้น 0: Setup

**เป้าหมาย:** รันทั้งระบบในเครื่องได้ และเข้าใจโครงของ repo

## ทำอะไร

1. ทำตาม "Fork แล้วต้องทำอะไรก่อน" ใน [README](../../README.md) ครบทุกข้อ
2. รัน `docker compose up` และ `npm run dev` ใน `apps/web` ให้เห็นหน้า `/notes`
3. อ่านโค้ด module ตัวอย่าง `apps/api/src/notes` ตามลำดับ: `notes.controller.ts` → `notes.service.ts` → `dto/create-note.dto.ts` → `prisma/schema.prisma`
4. ลองยิง API เอง: `curl localhost:3001/notes` และ `curl -X POST localhost:3001/notes -H 'Content-Type: application/json' -d '{"title":"ลอง"}'`
5. ลองยิงแบบผิด: ส่ง `{"title": 5}` หรือ `{"title":"x","hack":1}` ดูว่าได้อะไร
6. รัน test ทุกตัว: `npm test` (api), `uv run pytest` (ai), `npx playwright test` (web)
7. เปิด branch `step-0`, แก้ README ของตัวเองเล็กน้อย (เช่น ใส่ชื่อ) แล้วเปิด PR เข้า `main` **ของตัวเอง** ดูว่า check `rules` ผ่าน

## Checklist

- [ ] Actions เปิดแล้ว และ check `rules` เขียวบน PR แรก
- [ ] PR อยู่ใน repo ของตัวเอง ไม่ได้ไปโผล่ที่ repo ของพี่
- [ ] Branch protection ของ `main` ตั้งแล้ว

## ตอบใน PR

1. request `POST /notes` เดินผ่านไฟล์ไหนบ้าง ตามลำดับ
2. ทำไมส่ง `{"title":"x","hack":1}` แล้วได้ 400
3. `docker compose up` เปิดอะไรขึ้นมาบ้าง แต่ละตัวอยู่พอร์ตไหน
