# ขั้น 0: Setup

**เป้าหมาย:** รันทั้งระบบในเครื่องได้ และเข้าใจโครงของ repo

## ทำอะไร

1. ลงเครื่องมือตาม "สิ่งที่ต้องลงในเครื่อง" ใน [README](../../README.md) จนคำสั่งใน "เช็กว่าครบ" ผ่านทุกตัว (Windows ใช้ Git Bash) แล้วทำตาม "เริ่มต้น: สร้าง repo ของตัวเองจาก template"
2. ทำตาม "รันในเครื่อง" ใน README: เปิด Postgres, API และหน้าเว็บ ให้เห็นหน้า `/notes` แล้วลองเปิด AI ด้วย ต้องเห็น `{"status":"ok"}` ที่ http://localhost:8000/health (ปิดได้เลย ใช้อีกทีขั้น 5)
3. อ่านโค้ด module ตัวอย่าง `apps/api/src/notes` ตามลำดับ: `notes.controller.ts` → `notes.service.ts` → `dto/create-note.dto.ts` → `prisma/schema.prisma`
4. ลองยิง API เอง: `curl localhost:3001/notes` และ `curl -X POST localhost:3001/notes -H 'Content-Type: application/json' -d '{"title":"test"}'`
5. ลองยิงแบบผิด: ส่ง `{"title": 5}` หรือ `{"title":"x","hack":1}` ดูว่าได้อะไร
6. รัน test ทุกตัว: `npm test` (api), `pytest` (ai หลัง `source .venv/bin/activate` หรือบน Windows `source .venv/Scripts/activate`), `npm test` และ `npx playwright test` (ui)
   - Playwright จะขึ้น error สีแดง `ECONNREFUSED ...:9` ทั้งที่ผ่าน เป็นเรื่องปกติ มาจาก test ที่จงใจจำลองตอน API ล่ม ให้ดูบรรทัดสรุปท้ายสุด ถ้ามีแต่ `passed` ไม่มี `failed` คือผ่าน (แต่ถ้าเป็น `ECONNREFUSED ...:3001` แปลว่ายังไม่ได้เปิด API)
7. เปิด branch `step-0`, แก้ README ของตัวเองเล็กน้อย (เช่น ใส่ชื่อ) แล้วเปิด PR เข้า `main` **ของตัวเอง** ดูว่า check `rules` ผ่าน

## Checklist

- [ ] คำสั่งใน "เช็กว่าครบ" ของ README ผ่านทุกตัว
- [ ] check `rules` และ `secrets` เขียวบน PR แรก แล้วค่อย merge (ทุก PR หลังจากนี้ก็เหมือนกัน)
- [ ] ถ้าใช้ `gh` และเพิ่ม remote `upstream` แล้ว: รัน `gh repo set-default` ตาม [git-workflow](../git-workflow.md#รับของใหม่จาก-starter)

## ตอบใน PR

1. request `POST /notes` เดินผ่านไฟล์ไหนบ้าง ตามลำดับ
2. ทำไมส่ง `{"title":"x","hack":1}` แล้วได้ 400
3. ตอนรันทั้งระบบมีอะไรทำงานอยู่บ้าง แต่ละตัวอยู่พอร์ตไหน และตัวไหนอยู่ใน Docker
