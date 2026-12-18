# Deploy

ทุกเจ้าใช้แบบฟรี **ไม่ต้องใช้บัตร** (เช็กล่าสุด ธ.ค. 2026 เงื่อนไขอาจเปลี่ยน)

ทำตามลำดับ: Neon → Render (AI) → Render (API) → Vercel

## 1. Postgres: Neon

1. สมัคร neon.tech ด้วย GitHub สร้าง project (region Singapore)
2. ก็อป connection string แบบ **direct** (ปิดตัวเลือก Connection pooling) ไว้ใช้เป็น `DATABASE_URL` ของ API: `prisma migrate deploy` ต้องใช้แบบ direct ถ้าใช้แบบ pooled อาจค้างตอน migrate

## 2. AI: Render

1. render.com → New → Web Service → เลือก repo ของเรา
2. Root Directory: `apps/ai`, Runtime: Docker, Instance: Free
3. Environment: `AI_SHARED_SECRET` (สุ่มยาว ๆ), `GEMINI_API_KEY`
4. Health Check Path: `/health`
5. จด URL ไว้ เช่น `https://xxx-ai.onrender.com`

## 3. API: Render

1. New → Web Service → repo เดิม
2. Root Directory: `apps/api`, Runtime: Docker, Instance: Free (Dockerfile ใช้ stage สุดท้าย `production` ให้เอง)
3. Environment:
   - `DATABASE_URL` = ของ Neon
   - `WEB_URL` = URL ของ Vercel: ยังไม่มีให้ใส่ `https://example.com` ไปก่อน (เว้นว่างไม่ได้ แอปจะไม่เปิด) แล้วค่อยแก้หลังข้อ 4
   - `AI_URL` = URL ของ AI จากข้อ 2
   - `AI_SHARED_SECRET` = ค่าเดียวกับข้อ 2
   - `JWT_SECRET` และตัวอื่นที่เพิ่มเอง
4. Health Check Path: `/health`
5. Container จะรัน `prisma migrate deploy` ก่อนเปิดแอปทุกครั้ง
6. Seed บน production: ไม่ต้อง (หรือรันจากเครื่องโดยชี้ `DATABASE_URL` ไป Neon ชั่วคราว **ระวัง**)

> Render ฟรีให้ชั่วโมงรวม 750 ชม./เดือน ต่อ workspace ใช้ร่วมกันทั้ง API และ AI ทั้งสองตัวหลับเมื่อไม่มีคนใช้ จึงไม่เกิน

## 4. Web: Vercel

> repo ต้องอยู่ใน**บัญชีส่วนตัว**: Vercel แบบฟรี deploy อัตโนมัติจาก repo private ที่อยู่ใน organization ไม่ได้

1. vercel.com → Add New Project → repo ของเรา
2. Root Directory: `apps/web`
3. Environment: `API_URL` = URL ของ API จากข้อ 3
4. Deploy แล้วเอา URL ไปใส่ `WEB_URL` ของ API

## Auto deploy

ทุกเจ้าต่อกับ GitHub: merge เข้า `main` → deploy เอง ใน Render ตั้ง "Auto-Deploy: After CI checks pass" ได้ ให้รอ CI ของเราผ่านก่อน

## ตรวจหลัง deploy

```bash
curl https://<api>.onrender.com/health
curl https://<ai>.onrender.com/health
```

แล้วเปิดเว็บจริง สมัคร → login → เพิ่ม event → ใช้ AI
