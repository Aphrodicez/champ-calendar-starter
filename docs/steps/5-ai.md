# ขั้น 5: AI วางข้อความ → event

**เป้าหมาย:** ผู้ใช้วางข้อความจากแชต แล้วได้ร่าง event ให้ตรวจก่อนบันทึก

## เตรียม

1. สร้าง key ฟรีที่ Google AI Studio (ไม่ต้องใช้บัตร) ใส่ใน `.env` เป็น `GEMINI_API_KEY` **ห้าม commit**
2. เปิด AI service ใน terminal แยก ตาม "ทุกครั้งที่ทำงาน" ใน [README](../../README.md) (ถ้าเปิดอยู่ก่อนใส่ key ให้ปิดแล้วรันใหม่)
3. ข้อมูลที่ส่งเข้า Gemini แบบฟรีอาจถูกเอาไปใช้ปรับปรุงโมเดล **ใช้ข้อความตัวอย่างเท่านั้น**

## ทำอะไร: AI service (`apps/ai`)

1. `POST /parse-event` (ต้องมี header `x-internal-secret` ใช้ `require_internal_secret` ที่มีให้แล้ว)
   - รับ `{ text, now, timezone }` เช่น `now = "2026-12-18T10:00:00+07:00"`, `timezone = "Asia/Bangkok"`
   - ส่งให้ Gemini พร้อมวันที่ปัจจุบัน (ไม่อย่างนั้น AI ไม่รู้ว่า "พรุ่งนี้" คือวันไหน)
   - ขอผลเป็น **JSON ตาม schema** (structured output) ได้รายการ event
   - ใช้ package `google-genai` (`uv pip install google-genai` ใน `apps/ai` แล้วเพิ่ม `google-genai==เวอร์ชัน` ลง `requirements.txt` ดูเวอร์ชันจาก `uv pip show google-genai` ถ้าไม่เพิ่ม ในเครื่องจะใช้ได้แต่ CI และ Render จะพัง เพราะไม่มี package นี้) ส่ง Pydantic model เป็น `response_schema` ได้เลย
   - ชื่อรุ่นอ่านจาก env `GEMINI_MODEL` (ค่าตั้งต้น `gemini-3.5-flash-lite`: เร็วพอและมี free tier) อย่าเขียนชื่อรุ่นตายตัวที่อื่นในโค้ด ถ้า Gemini ตอบ 404 แปลว่าชื่อรุ่นใช้ไม่ได้ ดูชื่อที่ยังใช้ได้ใน docs ของ Google AI Studio
   - เคล็ดลับ: ให้ AI ตอบเป็น**เวลาท้องถิ่น** (`2026-12-19T14:00`) แล้วแปลงเป็น UTC ด้วยโค้ด Python ที่ test ได้ อย่าให้ AI คิดเลขเขตเวลาเอง
   - ตรวจผลด้วย Pydantic ก่อนส่งกลับ ถ้าไม่ผ่านให้ตอบ 503 `AI_UNAVAILABLE` เหมือน Gemini ล่ม
2. Error: ไม่มี key หรือ Gemini ล่ม → 503 `{ "code": "AI_UNAVAILABLE" }`, โควตาหมด → 429 `{ "code": "AI_QUOTA_EXCEEDED" }`
   - **log สาเหตุจริงทุกครั้งก่อนตอบ 503** (รหัสและ status ที่ Gemini ตอบ เช่น `400 INVALID_ARGUMENT`) ไม่อย่างนั้นตอน deploy จะเห็นแค่ 503 แล้วไม่รู้ว่าผิดตรงไหน **ห้าม log key ข้อความของผู้ใช้ หรือ `e.message`** (บางครั้งมี key อยู่ข้างใน)
   - Gemini แบบฟรีตอบ `503 UNAVAILABLE` เป็นบางครั้ง (Google ไม่ว่าง) ให้**ลองใหม่เอง 1 ครั้งเฉพาะ 5xx** โดยเวลารวมต้องไม่เกิน 30 วินาทีที่ API รอ ส่วน 400, 404, 429 ลองใหม่ก็ไม่หาย ไม่ต้องลอง
3. pytest โดย mock Gemini (ห้ามเรียกจริงใน test)
4. ลบ route ตัวอย่าง `/ping-protected` ทิ้ง

## ทำอะไร: API (Nest)

1. `POST /events/parse` (ต้อง login) เรียก AI service พร้อม secret และ **timeout 30 วินาที**
2. ตรวจผลจาก AI ด้วย DTO เหมือนข้อมูลจากผู้ใช้ **ยังไม่บันทึก** ส่งร่างกลับไปให้หน้าเว็บ
   - ผลจาก AI ไม่ได้มาจาก `@Body()` จึงไม่ผ่าน `ValidationPipe` ต้องเรียกตรวจเอง และ event หลายอันต้องบอกให้ตรวจข้างในทีละอัน:

   ```ts
   // dto: ParsedEventDto คือ event หนึ่งอัน ใส่ validation เหมือน CreateEventDto
   // location กับ description ใส่ @IsOptional() ด้วย เพราะ AI ตอบ null ได้เมื่อข้อความไม่ได้บอก
   export class ParseResponseDto {
     @IsArray()
     @ValidateNested({ each: true })   // จาก class-validator
     @Type(() => ParsedEventDto)       // จาก class-transformer
     events: ParsedEventDto[];
   }

   // service: raw คือ JSON ที่ AI service ตอบ
   // หยิบเฉพาะ events ออกมา ถ้า raw เป็น null หรือไม่ใช่ object จะได้ไม่พัง แต่ไปไม่ผ่าน validate แทน
   const events = (raw as { events?: unknown } | null)?.events;
   const parsed = plainToInstance(ParseResponseDto, { events });   // จาก class-transformer
   const errors = await validate(parsed);                          // จาก class-validator
   if (errors.length > 0) { /* ตอบ 503 ตามข้อ 3 */ }
   ```
3. AI ล่ม, timeout หรือ**ตอบมาผิดรูปแบบ** (ไม่ผ่าน DTO) → ตอบ 503 `{ "code": "AI_UNAVAILABLE" }` ไม่ใช่ 500 หรือ 400 เพราะผู้ใช้ไม่ได้ทำผิด

## ทำอะไร: หน้าเว็บ

1. กล่องวางข้อความ → แสดงร่างด้วย `EventForm` ตัวเดิม ให้แก้ได้ → กดบันทึกทีละอัน (ปุ่ม "บันทึกทั้งหมด" เป็นงานเสริม ไม่บังคับ)
2. ระหว่างรอ: สถานะ "AI กำลังอ่าน…" (อาจนานถ้า AI service เพิ่งตื่น)
3. AI ล่ม: ข้อความแจ้ง + ปุ่มลองใหม่ + เพิ่มเองได้ตามปกติ

## Checklist

- [ ] Playwright: ใช้ `page.route('**/backend/events/parse', ...)` ตอบค่าที่กำหนด → ตรวจ → บันทึก
- [ ] Playwright: `page.route` ตอบ 503 → เห็นข้อความแจ้ง และส่วนอื่นยังใช้ได้
- [ ] pytest ผ่านโดยไม่มี `GEMINI_API_KEY`

## ตอบใน PR

1. ทำไม AI service ต้องมี secret ทั้งที่อยู่หลัง API อีกที
2. ทำไมต้องส่งวันที่ปัจจุบันไปด้วย ถ้าไม่ส่งจะพังแบบไหน
3. ทำไมไม่ให้ AI บันทึกลง DB เลย
4. ถ้ามีคนถาม "สัปดาห์นี้มีนัดกี่อัน" ควรใช้ AI ไหม
