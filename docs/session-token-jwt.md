# Session, Token, JWT

ปัญหา: HTTP ไม่จำอะไรเลย ทุก request เป็นของใหม่ แล้ว server จะรู้ได้อย่างไรว่า request นี้มาจากคนที่ login แล้ว

## Session (จำไว้ที่ server)

1. Login ผ่าน → server สร้าง session (เช่น แถวใน DB) ได้ id สุ่ม
2. ส่ง id กลับไปใน cookie
3. Request ถัดไป browser ส่ง cookie มา → server ไปหา session จาก id

- ✅ logout หรือบังคับออกได้ทันที (ลบ session)
- ❌ ทุก request ต้องไปค้น session

## Token แบบ JWT (จำไว้ในตัว token)

1. Login ผ่าน → server สร้าง **JWT** ที่มีข้อมูล เช่น `{ sub: userId, exp: ... }` แล้ว **เซ็น** ด้วย secret
2. Request ถัดไปส่ง JWT มา → server แค่ **ตรวจลายเซ็น** ไม่ต้องค้น DB

```
eyJhbGciOi...  .  eyJzdWIiOjEsImV4cCI6...  .  Xk3P...
   header              payload (อ่านได้!)        ลายเซ็น
```

- ✅ ไม่ต้องค้น DB ทุกครั้ง ใช้กับหลาย service ได้
- ❌ ยกเลิกก่อนหมดอายุยาก (เลยตั้งอายุสั้น เช่น 1–7 วัน)
- ⚠️ **payload อ่านได้ทุกคน** (แค่ base64) ห้ามใส่รหัสผ่านหรือข้อมูลลับ ลายเซ็นแค่กันการ **แก้** ไม่ได้กันการ **อ่าน**

ลองเอา JWT ไปวางที่ jwt.io ดูได้ (ใช้ของทดสอบเท่านั้น)

## เก็บ token ไว้ไหน

| ที่เก็บ | JavaScript อ่านได้ | ส่งเองอัตโนมัติ | เสี่ยง |
|---|---|---|---|
| `localStorage` | ได้ | ไม่ | ถ้ามีสคริปต์แปลกปลอม (XSS) ขโมยได้ |
| Cookie `httpOnly` | **ไม่ได้** | ได้ | ต้องระวัง CSRF (ใช้ `sameSite: 'lax'` ช่วย) |

**โปรเจกต์นี้ใช้ JWT ใน cookie `httpOnly`** และ Guard รับ `Authorization: Bearer` ได้ด้วย ไว้ก็อป token ไปทดสอบใน Swagger/Postman

## ทำไม cookie ใช้ได้ แม้หน้าเว็บกับ API อยู่คนละโดเมน

เพราะหน้าเว็บเรียก API ผ่าน `/backend/...` ของ Next เอง ([cors-and-proxy.md](cors-and-proxy.md)) browser จึงเห็นแค่โดเมนของหน้าเว็บ cookie เป็นของโดเมนนี้ ไม่ใช่ third-party cookie ที่ browser มักบล็อก
