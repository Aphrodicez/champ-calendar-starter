# Mini · ติดตรงไหน เริ่มตรวจทีละจุด

เปิด Git Bash ใหม่ที่รากโปรเจกต์ ใช้ `pwd` ดูตำแหน่ง และ `ls` ดูว่ามี `apps` และ `README.md` หรือไม่
Terminal A เปิดหน้าเว็บ, B เปิด API, C ใช้รันคำสั่งสั้น ๆ อย่าเปิด server ซ้ำ

| อาการ | ลองทำทีละอย่าง |
|---|---|
| ไม่รู้จัก node หรือ npm | เปิด Git Bash ใหม่หลังติดตั้ง ตรวจ `node -v` ให้เป็น v24 ถ้าใช้ nvm และติดตั้ง 24 แล้วใช้ `nvm use 24` |
| npm หา package.json ไม่เจอ | รันใน `apps/ui` สำหรับเว็บ หรือ `apps/api` สำหรับ API |
| เปิดหน้าแรกไม่ได้ | ดู Terminal A ว่ามี error หรือไม่ ถ้า 3000 ถูกใช้ ให้ตรวจว่ามีเว็บเดิมทำงานอยู่ก่อน ใช้ 3000 สำหรับ workshop |
| โน้ตขึ้น error แต่หน้าแรกใช้ได้ | [เปิด health](http://localhost:3001/health) ถ้าไม่เห็น ok ให้ดู Terminal B ถ้าเห็น ok ตรวจฐานข้อมูลต่อ เพราะ health ไม่ได้ตรวจ DB |
| Docker ยังไม่พร้อม | เปิด Docker Desktop รอให้พร้อม แล้วรัน `bash scripts/mini-check.sh` และ `docker compose ps` จากราก ควรเห็น healthy |
| ต่อฐานข้อมูลไม่ได้ | PostgreSQL ใน Docker ใช้ 5432 เครื่องเราใช้ 5433 ตรวจ DB_PORT และพอร์ตใน DATABASE_URL ให้ตรงกัน ใช้เฉพาะข้อมูลฝึกในเครื่อง |
| ไม่มีตารางหรือโน้ต | เมื่อยืนยันว่าเป็นฐานฝึกในเครื่องแล้ว รัน `(cd apps/api && npm run db:deploy && npm run db:seed)` ถ้าถูกขอให้ reset ให้หยุดแล้วเรียกพี่ |
| JWT_SECRET ขาด | ใน B ที่ apps/api ใช้ `export JWT_SECRET="$(openssl rand -hex 32)"` ก่อน `npm run start:dev` ทุกครั้งที่เปิด terminal ใหม่ จากนั้น login ใหม่ |
| /practice ตอบ 401 | ก่อน login ถือว่าถูก ลองเข้าด้วยบัญชีฝึกแล้วตรวจฉันคือใครอีกครั้ง ใช้ localhost ให้เหมือนกันทุกหน้า |
| /practice หรือ /events ตอบ 404 | practice เปิดเฉพาะ npm run dev ส่วน events ต้องเพิ่ม controller และลงทะเบียน EventsModule เองในรอบ B |
| Playwright หา browser ไม่เจอ | รัน `(cd apps/ui && npx playwright install chromium)` ให้ API และฐานข้อมูลเปิดอยู่ พอร์ต 3100 ใช้เฉพาะการจำลอง API ล่ม |
| แก้ package หรือ .env แล้วค่าไม่เปลี่ยน | กด Ctrl+C ที่ process นั้นแล้วเปิดใหม่ ถ้าเปลี่ยนพอร์ต API ต้องกำหนด API_URL ใน Terminal A ด้วย เพราะ Next ไม่อ่าน .env ที่รากโดยตรง |

ยังติดอยู่ให้ส่ง **ขั้นที่ทำ + คำสั่ง + สิ่งที่คาด + error บรรทัดแรก** ให้พี่ ลบคีย์ รหัสผ่าน cookie และข้อมูลส่วนตัวก่อนเสมอ ไม่ส่งไฟล์ .env

[กลับไปคู่มือ](mini.md)
