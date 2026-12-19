# ขั้น 3: Events API + ต่อหน้าเว็บ

**เป้าหมาย:** API ของ event ตามแบบ module `Note` มีเอกสาร Swagger และหน้าเว็บใช้ข้อมูลจริง

> ขั้นนี้ยังไม่มี login ให้ใช้ user A จาก seed ไปก่อน (หา user จากอีเมล `a@example.com` ใน service) ขั้น 4 ค่อยเปลี่ยนเป็นคนที่ login จริง

## ทำอะไร: API

1. สร้าง module `events` แบบเดียวกับ `notes` โดยรันใน `apps/api` (ต้องมี `npx` นำหน้า):

   ```bash
   npx nest g module events
   npx nest g controller events
   npx nest g service events
   ```

   คำสั่งนี้สร้างไฟล์ `.spec.ts` ให้ด้วย พอ service เริ่มใช้ `PrismaService` แล้ว test ที่ได้มาจะพัง ให้เขียนใหม่ตามแบบ `notes.service.spec.ts` และลบ `events.controller.spec.ts` ได้
2. Endpoint
   - `GET /events?from=&to=` ดึงตามช่วงวันที่ (query เป็น ISO string มี DTO) ต้องส่งทั้ง `from` และ `to` ขาดตัวไหนตอบ 400
     - เอา event ที่**คาบเกี่ยว**กับช่วงด้วย ไม่ใช่แค่ที่เริ่มในช่วง: `startAt < to` และ `endAt > from` ไม่อย่างนั้น event ข้ามเดือนจะหายไปจากเดือนที่สอง
   - `GET /events/:id`, `POST /events`, `PATCH /events/:id`, `DELETE /events/:id`
3. ตรวจข้อมูล
   - ใน DTO: ชื่อไม่ว่าง, `startAt` และ `endAt` เป็น ISO string (event ทั้งวันเก็บเวลาแบบไหน ดู [ข้อมูล](README.md#ข้อมูล))
   - ใน service: `endAt` ต้องหลัง `startAt` ไม่อย่างนั้นตอบ 400 `{ "code": "INVALID_RANGE" }` เช็กตรงนี้เพราะ `class-validator` ไม่มีตัวเทียบสองฟิลด์ให้ ตอน `PATCH` ถ้าส่งมาแค่ตัวเดียว ให้เทียบกับค่าเดิมใน DB
4. Error ตอบเป็นรหัส เช่น `{ "code": "EVENT_NOT_FOUND" }` ให้หน้าเว็บแปลเอง
5. Unit test ของ service (เช็กเวลาชน, เวลาไม่ถูกต้อง)

## ทำอะไร: Swagger

1. ติดตั้ง `@nestjs/swagger` แล้วเปิดที่ `/docs` ใน `main.ts` (ลง package ใหม่แล้วต้อง `docker compose up -d --build api` ไม่อย่างนั้น container หา package ไม่เจอ)

   ```ts
   import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

   // ใน bootstrap() หลัง configureApp(app)
   const config = new DocumentBuilder().setTitle('Calendar API').build();
   SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
   ```
2. เปิด CLI plugin ให้ body และ response แสดง schema: ใน `apps/api/nest-cli.json` เพิ่ม `plugins` ใน `compilerOptions` (แล้ว `docker compose up -d --build api` อีกครั้ง)

   ```json
   "compilerOptions": {
     "deleteOutDir": true,
     "plugins": ["@nestjs/swagger"]
   }
   ```
3. เริ่มจาก `Note` ก่อน แล้วค่อย `events`
4. ทุก endpoint มี: คำอธิบายสั้น, schema ของ request/response, error ที่เป็นไปได้ (400/404)
   - response จะมี schema ก็ต่อเมื่อ controller บอกว่าคืน **class** ถ้าคืนผลจาก Prisma เฉย ๆ ช่อง response จะว่าง ให้สร้าง class ในไฟล์ที่ลงท้าย `.dto.ts` แล้วใส่เป็น return type:

   ```ts
   // src/events/dto/event-response.dto.ts
   export class EventResponseDto {
     id: number;
     title: string;
     startAt: Date;
     endAt: Date;
     allDay: boolean;
     location: string | null;
     description: string | null;
   }

   // events.controller.ts
   findOne(@Param('id', ParseIntPipe) id: number): Promise<EventResponseDto> {
   ```
5. เปิด `/docs` กด "Try it out" ยิงได้จริงทุกตัว

## ทำอะไร: ต่อหน้าเว็บ (และเจอ CORS)

1. เปลี่ยนหน้าปฏิทินจาก mock เป็นข้อมูลจริง ส่วนที่กดได้ (ฟอร์มเพิ่ม/แก้) เป็น Client Component
2. **ลองเรียก `http://localhost:3001/events` ตรง ๆ จาก Client Component** แล้วเปิด DevTools → Console จะเจอ error CORS
3. อ่าน [docs/cors-and-proxy.md](../cors-and-proxy.md) แล้วเปลี่ยนไปเรียก `/backend/events` แทน
4. เพิ่ม แก้ และ**ลบ** event ได้จากหน้าเว็บ (ปุ่มลบอยู่ในหน้ารายละเอียด ถามยืนยันก่อนลบ) แล้วหน้าแสดงข้อมูลใหม่ทันที
5. ทำสถานะ **error** ที่เว้นไว้จากขั้น 1: API ล่มหรือตอบ error แล้วเห็นข้อความแจ้ง ไม่ใช่หน้าว่าง (ลองได้ด้วย `docker compose stop api` แล้ว `docker compose start api`)

> Playwright: `getByRole('alert')` เจอตัวประกาศเปลี่ยนหน้าของ Next ด้วย ให้กรองด้วยข้อความ เช่น `getByRole('alert').filter({ hasText: '...' })`

## Checklist

- [ ] `/docs` ใช้ได้ทุก endpoint
- [ ] Playwright: เพิ่ม event แล้วเห็นในปฏิทิน ลบแล้วหายไป
- [ ] ไม่มี Prisma ใน controller (lint ผ่าน)

## ตอบใน PR

1. CORS คืออะไร ทำไม `curl` ไม่เจอ แต่ browser เจอ
2. ทำไมเรียกผ่าน `/backend` แล้วไม่เจอ CORS
3. logic เช็กเวลาชนอยู่ไฟล์ไหน ทำไมไม่อยู่ใน controller
