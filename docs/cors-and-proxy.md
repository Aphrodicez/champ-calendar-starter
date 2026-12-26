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

## Mini ใช้เส้นทางเดียวกับหน้าเว็บ

Browser เรียก /backend/events ที่ localhost:3000 แล้ว Next.js ส่งต่อไป localhost:3001/events ตาม [next.config.ts](../apps/ui/next.config.ts) จึงส่ง cookie ได้ใน origin เดียวกัน ดูตัวอย่างที่ [Practice](../apps/ui/src/app/practice/Practice.tsx)

หน้าโน้ตเป็น Server Component จึงเรียก API โดยตรงจาก [getNotes](../apps/ui/src/lib/api.ts) ได้
