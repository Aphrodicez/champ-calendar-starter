# Deploy

ทุกเจ้าใช้แบบฟรี (เช็กล่าสุด ธ.ค. 2026 เงื่อนไขอาจเปลี่ยน) Neon และ Vercel ไม่ต้องใช้บัตร ส่วน **Render ขอบัตรเพื่อยืนยันตัวตน** ตอนกด deploy (กันเงิน $1 ชั่วคราว ไม่ได้ตัดเงินจริง แผน Free ไม่เสียเงิน) ใครไม่มีบัตรให้บอกพี่

> **Render: ตรง Instance Type ต้องเลือก `$0 / month` (0.1 CPU, 512 MB) ทุกครั้ง** พอใส่บัตรแล้ว Render จะแสดงแผนเสียเงิน ($7, $25, ...) ให้เลือกด้วย ถ้าเลือกผิดจะโดนเก็บเงินทุกเดือน เช็กปุ่ม Deploy ว่าขึ้น `$0 / month` ก่อนกด
>
> **ผูกบัตรแล้วอย่าเพิ่งเอาออกจนกว่าจะจบ workshop** ถ้าเอาออก Render จะไม่ให้เพิ่มบัตรใหม่จนถึงวันที่ 1 ของเดือนถัดไป หน้า Add Card จะขึ้นแค่ `Internal Server Error` ส่วนสาเหตุจริงอยู่ในแถบแดงที่หน้า Projects ("Payment method removed")

ทำตามลำดับ: สุ่มค่าลับ → Neon → Render (AI) → Render (API) → Vercel

## 0. สุ่มค่าลับของตัวเอง

`AI_SHARED_SECRET` และ `JWT_SECRET` ไม่มีใครแจกให้ ต้องสุ่มเอง รันคำสั่งนี้ **2 ครั้ง** ได้ค่าละตัว:

```bash
openssl rand -hex 32
```

- `AI_SHARED_SECRET`: รหัสที่ API ใช้แสดงตัวกับ AI ต้องใส่**ค่าเดียวกัน**ทั้งสอง service
- `JWT_SECRET`: ใช้เซ็น token ตอน login ใส่เฉพาะ API
- ใช้คนละค่ากับ `.env` ในเครื่อง และห้าม commit หรือส่งในแชต เก็บไว้ใน password manager
- ถ้าหลุด ให้สุ่มใหม่แล้วแก้ใน Render ได้เลย (เปลี่ยน `JWT_SECRET` แล้วทุกคนต้อง login ใหม่)

## 1. Postgres: Neon

1. สมัคร neon.tech ด้วย GitHub สร้าง project (region Singapore)
2. ก็อป connection string แบบ **direct** (ปิดตัวเลือก Connection pooling) ไว้ใช้เป็น `DATABASE_URL` ของ API: `prisma migrate deploy` ต้องใช้แบบ direct ถ้าใช้แบบ pooled อาจค้างตอน migrate

## 2. AI: Render

1. render.com → New → Web Service → เลือก repo ของเรา
2. Root Directory: `apps/ai`, Runtime: Docker, Instance Type: **`$0 / month`**
3. Environment: `AI_SHARED_SECRET` (จากข้อ 0), `GEMINI_API_KEY` (จาก Google AI Studio ในขั้น 5)
4. Health Check Path: `/health`
5. จด URL ไว้ เช่น `https://xxx-ai.onrender.com`

## 3. API: Render

1. New → Web Service → repo เดิม
2. Root Directory: `apps/api`, Runtime: Docker, Instance Type: **`$0 / month`** (Dockerfile ใช้ stage สุดท้าย `production` ให้เอง)
3. Environment:
   - `DATABASE_URL` = ของ Neon
   - `WEB_URL` = URL ของ Vercel: ยังไม่มีให้ใส่ `https://example.com` ไปก่อน (เว้นว่างไม่ได้ แอปจะไม่เปิด) แล้วค่อยแก้หลังข้อ 4
   - `AI_URL` = URL ของ AI จากข้อ 2
   - `AI_SHARED_SECRET` = ค่าเดียวกับข้อ 2
   - `JWT_SECRET` (จากข้อ 0) และตัวอื่นที่เพิ่มเอง
4. Health Check Path: `/health`
5. Container จะรัน `prisma migrate deploy` ก่อนเปิดแอปทุกครั้ง
6. Seed บน production: ไม่ต้อง (หรือรันจากเครื่องโดยชี้ `DATABASE_URL` ไป Neon ชั่วคราว **ระวัง**)

> Render ฟรีให้ชั่วโมงรวม 750 ชม./เดือน ต่อ workspace ใช้ร่วมกันทั้ง API และ AI ทั้งสองตัวหลับเมื่อไม่มีคนใช้ จึงไม่เกิน

## 4. UI: Vercel

> repo ต้องอยู่ใน**บัญชีส่วนตัว**: Vercel แบบฟรี deploy อัตโนมัติจาก repo private ที่อยู่ใน organization ไม่ได้

ทำหลัง Render (ข้อ 3) จะได้มี URL ของ API ไปใส่เลย

1. vercel.com → Add New → Project → เลือก repo ของเรา
2. Vercel จะเห็นว่ามีหลายแอป (`ai`, `api`, `ui`) แล้วเสนอ **Services** ให้รวมเป็นโปรเจกต์เดียว **ไม่ต้องใช้** เพราะ `ai` กับ `api` อยู่บน Render แล้ว ให้เลื่อนหาแถว **`ui` (Next.js)** แล้วกด **Import single project** ที่แถวนั้น (ห้ามกดที่ `ai` หรือ `api`)
3. ตรวจในหน้าถัดไป:

| ช่อง | ค่า |
|---|---|
| Root Directory | `apps/ui` |
| Framework Preset | Next.js |
| Build / Install / Output | ปล่อยค่าเดิม |
| Environment Variables | `API_URL` = URL ของ API จากข้อ 3 เช่น `https://xxx-api.onrender.com` (ไม่มี `/` ปิดท้าย) |

4. Deploy แล้วเอา URL ของ Vercel (`https://....vercel.app`) ไปใส่ `WEB_URL` ของ API บน Render
5. Settings → General → Node.js Version ให้เป็น **24** ตรงกับในเครื่อง

> ลืมใส่ `API_URL` หรือใส่ผิด: เว็บขึ้นแต่โหลดข้อมูลไม่ได้ แก้ที่ Settings → Environment Variables แล้วกด **Redeploy** (ค่า env มีผลเฉพาะ deploy ใหม่)

## Auto deploy

ทุกเจ้าต่อกับ GitHub: merge เข้า `main` → deploy เอง ใน Render ตั้ง "Auto-Deploy: After CI checks pass" ได้ ให้รอ CI ของเราผ่านก่อน Render รอ **check ทุกตัว**ของ commit นั้นบน `main` (`rules`, `secrets` และทุก job ใน `ci.yml`) ไม่ต้องเลือกชื่อ ถ้ามีตัวไหนแดงจะไม่ deploy

ถ้า merge แล้วเว็บยังเป็นของเก่า ดู check บน `main` ก่อน แล้วดู Render → service → Events ว่า deploy ล้มไหม (deploy ล้มแล้ว Render จะใช้เวอร์ชันเดิมต่อ) แก้แล้วจะ deploy ใหม่เองได้ที่ **Manual Deploy → Deploy latest commit**

## ตรวจหลัง deploy

```bash
curl https://<api>.onrender.com/health
curl https://<ai>.onrender.com/health
```

แล้วเปิดเว็บจริง สมัคร → login → เพิ่ม event → ใช้ AI

### AI ตอบ 503 บนเว็บจริง

ดู Render → service **API** → Logs ก่อน (ข้อความ log ขึ้นกับที่เราเขียนในขั้น 5):

| AI service ตอบ API ว่า | สาเหตุที่พบบ่อย |
|---|---|
| 404 | `AI_URL` ผิด |
| 401 | `AI_SHARED_SECRET` ของสอง service ไม่ตรงกัน |
| 503 | ไปถึง AI แล้ว แต่ Gemini ไม่ตอบ: ดู Logs ของ service **AI** ต่อ |
| ต่อไม่ได้ / timeout | service AI ยังไม่ Live หรือเพิ่งตื่น |

ถ้า Gemini ตอบ `400 INVALID_ARGUMENT` มักเป็น `GEMINI_API_KEY` ผิดหรือก๊อปมาไม่ครบ, `403` key ไม่มีสิทธิ์, `404` ชื่อ `GEMINI_MODEL` ผิด, `503 UNAVAILABLE` Google ไม่ว่างชั่วคราว ไม่ต้องแก้อะไร รอแล้วลองใหม่ ถ้าเป็นกรณีอื่นให้แก้ env แล้วรอ deploy ใหม่ขึ้น **Live** ก่อนลองอีกครั้ง
