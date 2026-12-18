# Git workflow

## ทุกขั้น

```bash
git switch main
git pull
git switch -c step-3-events-api     # 1 ขั้น = 1 branch
# ... เขียนโค้ด commit บ่อย ๆ ...
git push -u origin step-3-events-api
```

เปิด PR บน GitHub **base repository = repo ของตัวเอง, base = `main`**

> GitHub จะเลือก repo ของพี่ (upstream) เป็นปลายทางให้เอง ต้องเปลี่ยนทุกครั้ง หรือใช้ `gh pr create --repo <username ของเรา>/champ-calendar-starter`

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

## ดึงของใหม่จาก starter

ถ้าพี่แก้ starter (เช่น แก้ docs) แล้วอยากได้มา:

```bash
git remote add upstream https://github.com/Aphrodicez/champ-calendar-starter.git   # ครั้งแรกครั้งเดียว
git fetch upstream
git switch -c sync-starter
git merge upstream/main
git push -u origin sync-starter
```

แล้วเปิด PR เข้า `main` ของตัวเองตามปกติ

> ปุ่ม **Sync fork** บน GitHub ใช้ไม่ได้เมื่อ `main` ตั้ง branch protection ไว้ (GitHub ตอบว่า required status checks are expected) จึงต้อง sync ผ่าน branch + PR แบบด้านบน
