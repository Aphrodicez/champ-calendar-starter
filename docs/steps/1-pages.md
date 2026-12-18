# ขั้น 1: หน้าปฏิทินด้วย mock data

**เป้าหมาย:** ทำหน้าตาให้ครบก่อน โดยยังไม่ต่อ API ใช้ข้อมูลปลอมในไฟล์

## ทำอะไร

1. ทำไฟล์ mock เช่น `src/lib/mock-events.ts` ที่มี event หลายแบบ: ปกติ, ทั้งวัน, ข้ามวัน, ชนกัน
2. หน้าปฏิทินที่ `/calendar`
   - Desktop: ตารางเดือน 7 คอลัมน์ด้วย CSS Grid เลื่อนเดือนก่อน/ถัดไปได้
   - มือถือ: รายการเรียงตามวัน (agenda)
3. กด event แล้วเห็นรายละเอียด: modal บน desktop, bottom sheet บนมือถือ
4. ฟอร์มเพิ่ม/แก้ event (ยังไม่ต้องบันทึกจริง) ใช้ component ฟอร์มตัวเดียวทั้งเพิ่มและแก้
5. ข้อความทุกตัวอยู่ใน `messages/th.json` และ `en.json`
6. วันที่แสดงแบบไทย (พ.ศ.) / อังกฤษตามภาษาที่เลือก ด้วย `Intl.DateTimeFormat`
7. ทำ `loading.tsx` (skeleton) และสถานะว่าง
8. เพิ่มลิงก์ปฏิทินใน Navbar

## แนะนำการแบ่ง component

```
CalendarPage
├── MonthGrid          (desktop)
│   └── WeekRow
│       └── DayCell
│           └── EventChip
├── AgendaList         (มือถือ)
│   └── DayGroup
│       └── EventItem
└── EventSheet         (modal / bottom sheet)
    └── EventForm      (ใช้ซ้ำ: เพิ่ม, แก้, ตรวจผลจาก AI ในขั้น 5)
```

ฟังก์ชันคำนวณตารางเดือนแยกเป็นไฟล์ของตัวเอง (ไม่ใช่ใน component) จะได้เขียน unit test ได้

## Checklist

- [ ] 375px และ 1280px ใช้งานได้ (แนบรูปใน PR)
- [ ] ไม่ใช้ library ปฏิทินสำเร็จรูป
- [ ] Playwright: 375px เห็น agenda, 1280px เห็นตารางเดือน, สลับภาษาแล้ววันที่เปลี่ยน

## ตอบใน PR

1. component ไหนเป็น Server Component ตัวไหนเป็น Client Component เพราะอะไร
2. state ของ "วันที่ที่เลือก" อยู่ที่ component ไหน ทำไมต้องอยู่ตรงนั้น
3. ธันวาคม 2026 วันที่ 1 ตรงกับวันอะไร ต้องเติมช่องว่างหน้าแรกกี่ช่อง โค้ดคำนวณตรงไหน
