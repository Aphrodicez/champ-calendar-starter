# ขั้น 4: Sign up / Login

**เป้าหมาย:** แต่ละคนเห็นและแก้ได้เฉพาะ event ของตัวเอง

อ่าน [docs/session-token-jwt.md](../session-token-jwt.md) ก่อน

## เตรียม: ลง package

ใน `apps/api`:

```bash
npm install @nestjs/jwt cookie-parser
npm install -D @types/cookie-parser
```

- `@nestjs/jwt`: สร้างและตรวจ token
- `cookie-parser`: ให้อ่าน cookie ได้จาก `req.cookies` เปิดใช้ด้วย `app.use(cookieParser())` ใน `src/configure-app.ts`
- `bcryptjs`: ลงไว้แล้วตั้งแต่ขั้น 2

## เตรียม: เพิ่ม `JWT_SECRET`

ค่าลับที่ API ใช้เซ็น token เป็นตัวแปรใหม่ที่ starter ยังไม่มี ต้องเพิ่มเอง:

1. สุ่มค่าด้วย `openssl rand -hex 32` แล้วใส่ใน `.env` (ไฟล์ที่ก็อปไว้ตั้งแต่ขั้น 0 ไม่ได้อัปเดตเอง): `JWT_SECRET=<ค่าที่สุ่มได้>`
2. ใส่ชื่อตัวแปรใน `.env.example` พร้อมค่าตัวอย่าง **ห้ามใส่ค่าจริง** เพราะไฟล์นี้ commit
3. เพิ่มใน `apps/api/src/config/env.ts`: `JWT_SECRET: z.string().min(32)` และเพิ่มค่าปลอมใน `env.spec.ts` (เช่น `'x'.repeat(32)`)
4. รัน `docker compose up -d --build api` ให้ container ได้ package ใหม่และอ่าน `.env` ใหม่ (`docker compose restart` ไม่ทำให้ทั้งสองอย่าง)

ไม่ต้องแก้ `docker-compose.yml` เพราะส่งทุกตัวใน `.env` เข้า container ให้อยู่แล้ว ตอน deploy ค่อยสุ่มอีกค่าใส่ใน Render

## ทำอะไร

1. Module `auth` และ `users`
   - `POST /auth/signup` (อีเมล + รหัสผ่านอย่างน้อย 8 ตัว) → hash ด้วย `bcryptjs` cost 12
   - `POST /auth/login` → ถูกต้องแล้วออก JWT ใส่ cookie ชื่อ `access_token` (ใช้ชื่อเดียวกันตอนตั้ง, ใน Guard, ตอน logout และใน `src/proxy.ts`) แบบ `httpOnly`, `sameSite: 'lax'`, `secure` เมื่อเป็น production **ห้ามส่ง token ใน response body** (JavaScript ในหน้าเว็บจะอ่านได้ `httpOnly` ก็ไม่ช่วยอะไร)
     - รู้ว่าเป็น production จาก `NODE_ENV`: เพิ่มใน `src/config/env.ts` ว่า `NODE_ENV: z.enum(['development', 'test', 'production']).default('development')` แล้วใช้ `secure: env.NODE_ENV === 'production'` ไม่ต้องใส่ใน `.env` หรือ Render เพราะ `Dockerfile` ตั้งเป็น `production` ให้ตอน deploy แล้ว
   - `POST /auth/logout` → ลบ cookie
   - `GET /auth/me` → ข้อมูลคนที่ login **ไม่มี `passwordHash`**
2. Guard ที่อ่าน JWT จาก cookie **หรือ** header `Authorization: Bearer` (ไว้ทดสอบใน Swagger/Postman)
   - ตรวจ token ผ่านแล้ว Guard เก็บคนที่ login ไว้ที่ `req.user = { id: payload.sub }`
   - `@CurrentUser()` ที่เห็นใน GUIDELINE ยังไม่มีใน starter ให้สร้างเองที่ `src/auth/current-user.decorator.ts`:

   ```ts
   import { createParamDecorator, type ExecutionContext } from '@nestjs/common';

   export type AuthUser = { id: number };

   // ใช้ได้เฉพาะ endpoint ที่มี Guard เพราะ Guard เป็นคนใส่ req.user
   export const CurrentUser = createParamDecorator((_data: unknown, context: ExecutionContext) => {
     return context.switchToHttp().getRequest<{ user: AuthUser }>().user;
   });
   ```

   ใน controller: `create(@Body() dto: CreateEventDto, @CurrentUser() user: AuthUser)` แล้วส่ง `user.id` ให้ service (import แบบ `import { CurrentUser, type AuthUser } from ...`)
3. Events ทั้งหมดต้อง login และ service เช็กว่าเป็นเจ้าของ: ไม่ login → 401, ไม่ใช่ของตัวเอง → 403
4. หน้าเว็บ: หน้า `/signup` (สมัครเสร็จพาไป `/login`) และ `/login`, ปุ่ม logout ใน Navbar, ยังไม่ login แล้วเข้า `/calendar` ให้พาไปหน้า login
   - Next 16 ใช้ไฟล์ `src/proxy.ts` (export function `proxy`) แทน `middleware.ts` ที่ tutorial เก่าพูดถึง ดู `node_modules/next/dist/docs/`
   - cookie ปลอมผ่าน proxy ได้ ถ้า API ตอบ 401 หน้าเว็บต้องพาไป login อีกที
   - **login สำเร็จแล้วให้ไปหน้าถัดไปด้วย `window.location.assign('/calendar')` ไม่ใช่ `router.push`** เพราะบน production `<Link>` ใน Navbar โหลด `/calendar` ล่วงหน้าตั้งแต่ยังไม่ login แล้ว Next จำว่าโดนเด้งไป `/login` ถ้าใช้ `router.push` จะ login ผ่านแต่เด้งกลับหน้า login ตอน `npm run dev` จะไม่เห็นบั๊กนี้
   - ถ้าเขียน `window.location.assign('/calendar')` ตรง ๆ lint จะเตือน (warning) ว่าให้ใช้ `useRouter().push()` แทน กรณีนี้เราตั้งใจ ให้แยกเป็นฟังก์ชันเดียว เช่น `hardNavigate(path)` ใน `src/lib/navigate.ts` ที่เรียก `window.location.assign(path)` แล้ว comment เหตุผลไว้
5. Swagger: `addBearerAuth()` เอา JWT มาวางที่ปุ่ม Authorize โดยก็อปจาก cookie: กด login ใน `/docs` แล้วเปิด DevTools → Application → Cookies
   - login ใน `/docs` แล้ว browser ส่ง cookie ให้เอง จึงได้ 200 แม้ยังไม่กด Authorize ถ้าจะลองให้ได้ 401 ให้ logout ก่อน

## กฎ (จาก GUIDELINE)

- ห้ามส่ง/log `passwordHash` หรือรหัสผ่าน
- login ผิดตอบข้อความเดียวกันเสมอ
- อีเมลซ้ำสมัครไม่ได้ (409)

## Checklist

- [ ] Playwright: สมัคร → login → เพิ่ม event → เห็น
- [ ] ลองแบบ production ในเครื่อง: ปิด `npm run dev` ก่อน แล้ว `npm run build && npm start` ใน `apps/ui` เปิดหน้า login แล้ว login ต้องไปถึงปฏิทิน
- [ ] Playwright: **B แก้/ลบ event ของ A ได้ 403** (ใช้ `request` ยิงตรง ไม่ใช่กดปุ่ม โดย login เป็น B ก่อน และ path ต้องขึ้นต้นด้วย `/backend` เช่น `request.patch('/backend/events/1', ...)` ถ้ายิง `/events/1` จะได้ 404 จากหน้าเว็บแทน)
- [ ] Playwright: response ของ `/auth/me` ไม่มี `passwordHash`
- [ ] Swagger: endpoint ที่ต้อง login ไม่ใส่ token ได้ 401 ใส่แล้วได้ 200

## ตอบใน PR

1. hash ย้อนกลับไม่ได้ แล้วตอน login เทียบรหัสได้อย่างไร
2. ทำไมการซ่อนปุ่มลบในหน้าเว็บไม่พอ
3. 401 กับ 403 ต่างกันอย่างไร ยกตัวอย่างจากโค้ดของเรา
4. ทำไมเก็บ JWT ใน cookie แบบ `httpOnly` แทน `localStorage`
