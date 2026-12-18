# Git workflow

## ทุกขั้น

```bash
git switch main
git pull
git switch -c step-3-events-api     # 1 ขั้น = 1 branch
# ... เขียนโค้ด commit บ่อย ๆ ...
git push -u origin step-3-events-api
```

เปิด PR บนเว็บ GitHub เข้า `main`: หลัง push หน้า repo จะมีปุ่ม **Compare & pull request** (ใครลง `gh` ไว้ใช้ `gh pr create --base main` ก็ได้)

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

## check แดง

**เปิด log ก่อนเสมอ** (กด Details ข้าง check ใน PR) อ่านบรรทัดที่ error แล้วดูว่าเป็นแบบไหน:

| ใน log | ทำอะไร |
|---|---|
| ดึงโค้ดจาก GitHub ไม่ได้ เช่น ล้มที่ขั้น checkout ด้วย `503` หรือ Vercel ขึ้น `Cloning failed` | ไม่ใช่ความผิดเรา มักเป็นชั่วคราว ให้รันใหม่ |
| test, lint, build ไม่ผ่าน | แก้โค้ดแล้ว push ใหม่ รันซ้ำเฉย ๆ ไม่หาย |
| `secrets` เจอ key | ดูหัวข้อถัดไป |

วิธีรันใหม่: GitHub Actions กด **Re-run failed jobs** ส่วน Vercel กด **Redeploy** ที่ deploy นั้น หรือ push commit ว่างให้รันใหม่ทุกตัว:

```bash
git commit --allow-empty -m "retrigger checks"
git push
```

อย่า merge ทั้งที่ยังแดง

## check `secrets` แดง

gitleaks สแกน **ทุก commit ใน PR** ไม่ใช่แค่ไฟล์ล่าสุด แก้ไฟล์แล้ว commit ใหม่ check ก็ยังแดง เพราะค่านั้นยังอยู่ใน commit ก่อนหน้า

1. ดูใน log ของ check ว่าเจอที่ไฟล์ไหน บรรทัดไหน
2. **ถ้าเป็น key จริง: เปลี่ยน key ทิ้งก่อน** (ที่ Google AI Studio, Neon ฯลฯ) ถือว่าหลุดแล้ว
3. ถ้าเป็นค่าปลอมใน test: เปลี่ยนเป็นค่าที่ดูออกว่าปลอม เช่น `'x'.repeat(32)`
4. เขียน branch ใหม่ให้ค่านั้นหายจากทุก commit (PR ยังไม่ merge เท่านั้น):

```bash
git fetch origin
git reset --soft origin/main     # รวมงานทั้ง branch กลับมาเป็นไฟล์ที่ยังไม่ commit
git commit -m "step N: ..."      # commit เดียว ไม่มีค่าเก่าแล้ว
git push --force-with-lease
```

ถ้า merge เข้า `main` ไปแล้ว ข้อ 2 สำคัญที่สุด แล้วบอกพี่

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

> ใครใช้ `gh`: หลังเพิ่ม `upstream` ให้รัน `gh repo set-default <ชื่อเรา>/<ชื่อ repo>` หนึ่งครั้ง ไม่อย่างนั้น `gh pr create` อาจไปเปิด PR ที่ starter

> ห้ามใช้ `git merge upstream/main` ตรง ๆ: ประวัติของสอง repo ไม่ต่อกัน git จะถือว่าทุกไฟล์ชนกัน
