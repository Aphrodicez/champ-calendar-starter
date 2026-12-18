# Git workflow

## ทุกขั้น

```bash
git switch main
git pull
git switch -c step-3-events-api     # 1 ขั้น = 1 branch
# ... เขียนโค้ด commit บ่อย ๆ ...
git push -u origin step-3-events-api
```

เปิด PR บน GitHub เข้า `main` (หรือ `gh pr create --base main`)

Merge ด้วย **Squash and merge** แล้วลบ branch

## Rebase: ทำต่อขั้นถัดไประหว่างรอ review

สถานการณ์ที่จะเจอแน่: เปิด PR ขั้น 3 แล้ว ระหว่างรอ แตก branch ขั้น 4 ต่อจากขั้น 3 พอขั้น 3 ถูก squash เข้า `main` ประวัติของ branch ขั้น 4 จะไม่ตรงกับ `main`

```bash
git switch step-4-auth
git fetch origin
git rebase --onto origin/main step-3-events-api   # ย้ายเฉพาะ commit ของขั้น 4 ไปต่อท้าย main
# ถ้ามี conflict: แก้ไฟล์ → git add <ไฟล์> → git rebase --continue
git push --force-with-lease
```

กรณีทั่วไป (branch แตกจาก `main` ตรง ๆ):

```bash
git fetch origin
git rebase origin/main
git push --force-with-lease
```

ใช้ `--force-with-lease` ไม่ใช่ `--force` (กันทับงานที่ไม่ได้ดึงมา)

## พังแล้วกู้อย่างไร

| สถานการณ์ | คำสั่ง |
|---|---|
| rebase แล้วงง อยากยกเลิก | `git rebase --abort` |
| ทำอะไรไปแล้วอยากย้อน | `git reflog` หาจุดก่อนพัง แล้ว `git reset --hard <hash>` |
| commit ผิด branch | `git switch -c <branch ใหม่>` แล้วกลับไปลบที่ branch เดิม |
| เผลอ commit `.env` | **เปลี่ยน key ทิ้งก่อน** แล้วค่อยลบออกจาก git |

`git reflog` จำทุกตำแหน่งที่ HEAD เคยอยู่ commit แทบไม่มีวันหายจริง

## รับของใหม่จาก starter

repo ของเราสร้างจาก template จึงไม่ผูกกับ starter ถ้าพี่ประกาศว่าแก้ starter:

- **แก้ docs:** ไม่ต้องทำอะไร อ่านฉบับล่าสุดที่ repo starter ได้เลย
- **แก้โค้ด:** พี่จะแปะ diff สั้น ๆ ในประกาศ ให้แก้ตามใน branch ใหม่แล้วเปิด PR ตามปกติ

ถ้าอยากดึงทั้งไฟล์จาก starter (เช่น `docker-compose.yml`):

```bash
git remote add upstream https://github.com/Aphrodicez/champ-calendar-starter.git   # ครั้งแรกครั้งเดียว
git fetch upstream
git switch -c sync-starter
git checkout upstream/main -- docker-compose.yml     # เอาเฉพาะไฟล์ที่ต้องการ
git commit -m "sync docker-compose.yml from starter"
```

> ห้ามใช้ `git merge upstream/main` ตรง ๆ: ประวัติของสอง repo ไม่ต่อกัน git จะถือว่าทุกไฟล์ชนกัน
