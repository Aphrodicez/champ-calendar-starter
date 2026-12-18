# CORS และ proxy

## CORS คืออะไร

Browser มีกฎ: หน้าเว็บที่โหลดจาก **origin หนึ่ง** (เช่น `http://localhost:3000`) จะอ่าน response จาก **origin อื่น** (เช่น `http://localhost:3001`) ไม่ได้ เว้นแต่ server ปลายทางตอบ header อนุญาต (`Access-Control-Allow-Origin`)

origin = scheme + โดเมน + พอร์ต ต่างกันแค่พอร์ตก็นับเป็นคนละ origin

- `curl`, Postman, Server Component ของ Next **ไม่เจอ CORS** เพราะไม่ใช่ browser
- `fetch` ใน Client Component **เจอ**

เจอแล้วหน้าตาเป็นแบบนี้ใน DevTools → Console:

```
Access to fetch at 'http://localhost:3001/events' from origin 'http://localhost:3000'
has been blocked by CORS policy
```

## ทางแก้ 1: ให้ API อนุญาต

```ts
app.enableCors({ origin: env.WEB_URL, credentials: true });
```

ใช้ได้ แต่ถ้าใช้ cookie ข้ามโดเมนตอน deploy (Vercel ↔ Render) cookie จะกลายเป็น third-party ซึ่ง browser หลายตัวบล็อก

## ทางแก้ 2: proxy ผ่าน Next (โปรเจกต์นี้ใช้ทางนี้)

`apps/web/next.config.ts` มี rewrite ไว้แล้ว:

```
browser → https://เว็บเรา/backend/events → (Next ส่งต่อ) → https://api.onrender.com/events
```

Browser เห็นแค่ origin เดียว จึงไม่มี CORS และ cookie เป็นของโดเมนเรา

**กฎ:** ใน Client Component เรียก `/backend/...` เสมอ ใน Server Component เรียก `API_URL` ตรงได้ (ดู `src/lib/api.ts`)
