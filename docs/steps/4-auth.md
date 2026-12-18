# ขั้น 4: Sign up / Login

**เป้าหมาย:** แต่ละคนเห็นและแก้ได้เฉพาะ event ของตัวเอง

อ่าน [docs/session-token-jwt.md](../session-token-jwt.md) ก่อน

## ทำอะไร

1. Module `auth` และ `users`
   - `POST /auth/signup` (อีเมล + รหัสผ่านอย่างน้อย 8 ตัว) → hash ด้วย `bcryptjs` cost 12
   - `POST /auth/login` → ถูกต้องแล้วออก JWT ใส่ cookie `httpOnly`, `sameSite: 'lax'`, `secure` เมื่อเป็น production
   - `POST /auth/logout` → ลบ cookie
   - `GET /auth/me` → ข้อมูลคนที่ login **ไม่มี `passwordHash`**
2. Guard ที่อ่าน JWT จาก cookie **หรือ** header `Authorization: Bearer` (ไว้ทดสอบใน Swagger/Postman)
3. Events ทั้งหมดต้อง login และ service เช็กว่าเป็นเจ้าของ: ไม่ login → 401, ไม่ใช่ของตัวเอง → 403
4. หน้าเว็บ: หน้า sign up / login, ปุ่ม logout ใน Navbar, ยังไม่ login แล้วเข้า `/calendar` ให้พาไปหน้า login
   - Next 16 ใช้ไฟล์ `src/proxy.ts` (export function `proxy`) แทน `middleware.ts` ที่ tutorial เก่าพูดถึง ดู `node_modules/next/dist/docs/`
   - cookie ปลอมผ่าน proxy ได้ ถ้า API ตอบ 401 หน้าเว็บต้องพาไป login อีกที
   - **login สำเร็จแล้วให้ไปหน้าถัดไปด้วย `window.location.assign('/calendar')` ไม่ใช่ `router.push`** เพราะบน production `<Link>` ใน Navbar โหลด `/calendar` ล่วงหน้าตั้งแต่ยังไม่ login แล้ว Next จำว่าโดนเด้งไป `/login` ถ้าใช้ `router.push` จะ login ผ่านแต่เด้งกลับหน้า login ตอน `npm run dev` จะไม่เห็นบั๊กนี้
5. Swagger: `addBearerAuth()` ก็อป JWT จาก response ของ login (หรือจาก cookie) มาวางที่ปุ่ม Authorize

## กฎ (จาก GUIDELINE)

- ห้ามส่ง/log `passwordHash` หรือรหัสผ่าน
- login ผิดตอบข้อความเดียวกันเสมอ
- อีเมลซ้ำสมัครไม่ได้ (409)

## Checklist

- [ ] Playwright: สมัคร → login → เพิ่ม event → เห็น
- [ ] ลองแบบ production ในเครื่อง: ปิด `npm run dev` ก่อน แล้ว `npm run build && npm start` ใน `apps/web` เปิดหน้า login แล้ว login ต้องไปถึงปฏิทิน
- [ ] Playwright: **B แก้/ลบ event ของ A ได้ 403** (ใช้ `request` ยิงตรง ไม่ใช่กดปุ่ม)
- [ ] Playwright: response ของ `/auth/me` ไม่มี `passwordHash`
- [ ] Swagger: endpoint ที่ต้อง login ไม่ใส่ token ได้ 401 ใส่แล้วได้ 200

## ตอบใน PR

1. hash ย้อนกลับไม่ได้ แล้วตอน login เทียบรหัสได้อย่างไร
2. ทำไมการซ่อนปุ่มลบในหน้าเว็บไม่พอ
3. 401 กับ 403 ต่างกันอย่างไร ยกตัวอย่างจากโค้ดของเรา
4. ทำไมเก็บ JWT ใน cookie แบบ `httpOnly` แทน `localStorage`
