# Mini · ส่งงานครั้งละหนึ่งรอบ

## รับโปรเจกต์

ใช้เทมเพลต **Mini** ที่พี่แจก บน GitHub เลือก Use this template → Create a new repository ใช้บัญชีตัวเอง ตั้งชื่อ `calendar-mini` และเลือกเฉพาะสาขาหลัก ตรวจว่า README เขียนว่า Mini
ถ้ามีสำเนาของตัวเองในเครื่องแล้ว ข้ามไปหัวข้อถัดไป

เปิด Git Bash ในโฟลเดอร์ที่อยากเก็บงาน แทน YOUR-NAME ด้วยชื่อผู้ใช้ GitHub ของตัวเอง

```bash
git clone https://github.com/YOUR-NAME/calendar-mini.git
cd calendar-mini
git status -sb
```

ถ้าเห็น main และมี `docs/mini.md` ให้ [เปิดหน้าเว็บ](../README.md) ก่อน

<a id="first-pr"></a>
## เริ่มรอบ A ก่อนแก้ไฟล์

ใช้ Terminal C ที่รากโปรเจกต์ ตลอดรอบนี้ให้ทำงานบนสาขาเดียวกัน

```bash
git switch -c mini-a
git status -sb
```

ควรเห็น `mini-a` ถ้าเคยสร้างไว้แล้วใช้ `git switch mini-a` ตอนกลับมาทำต่อ

## ส่งเมื่อจบรอบ

ตัวอย่างรอบ A ตรวจรายการไฟล์ก่อนเลือกเฉพาะไฟล์ที่แก้เอง เปลี่ยนชื่อไฟล์และข้อความตามงานในรอบถัดไป

```bash
git status --short
git add apps/ui/messages/th.json apps/ui/messages/en.json
git diff --cached
git commit -m "A: Update both workshop headings"
git fetch origin
git rebase origin/main
git push -u origin HEAD
```

ถ้า diff เปิดเต็มจอ กด q เพื่อกลับ ถ้าเห็นข้อมูลลับหรือ rebase ขึ้น conflict ให้หยุดและเรียกพี่ก่อน push

1. บน GitHub กด Compare & pull request ตรวจว่า base เป็น **main ของตัวเอง** และ compare เป็นสาขารอบนี้
2. กรอก [แบบส่งงาน](../.github/pull_request_template.md) เปิดแท็บ Checks ดูผล ถ้าแดงเปิดขั้นแรกที่พัง แก้แล้ว commit และ push บนสาขาเดิม
3. หลังพี่ตรวจผ่าน กด Squash and merge แล้วค่อยเริ่มรอบถัดไป

<a id="รับของใหม่จาก-starter"></a>
## เริ่มรอบถัดไป

จากรากโปรเจกต์ หลังรวมงานรอบก่อนแล้วและไม่มีงานค้างใน `git status` ใช้ชื่อ mini-b, mini-c, mini-d, mini-e ตามลำดับ

```bash
git switch main
git pull --ff-only origin main
git switch -c mini-b
```

ถ้าพี่แจ้งว่า starter เปลี่ยน ให้ขอคำแนะนำก่อนนำการเปลี่ยนแปลงมารวมกับงานของตัวเอง
