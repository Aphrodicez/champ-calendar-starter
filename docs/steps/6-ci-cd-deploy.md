# ขั้น 6: CI/CD + Deploy

**เป้าหมาย:** ทุก PR มี test รันอัตโนมัติ และเว็บอยู่บน internet จริง

## CI: เขียน `.github/workflows/ci.yml` เอง

ต้องรันทุก PR: lint, typecheck, unit test (Vitest + pytest), build ของทั้ง 3 app

โครงเริ่มต้น (เติม TODO เอง):

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

jobs:
  api:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: apps/api
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version-file: .nvmrc
      - run: npm ci
      # TODO: build (ต้องมาก่อน typecheck: สร้าง Prisma client), typecheck, unit test

  ui:
    # TODO: เหมือน api แต่ของ apps/ui: typecheck, npm test (Vitest), build (ไม่ต้องตั้ง API_URL ใน CI มีค่าตั้งต้นให้แล้ว ค่าจริงใส่ใน Vercel)

  ai:
    # TODO: ใช้ actions/setup-python (python-version-file: apps/ai/.python-version)
    # แล้ว pip install -r requirements-dev.txt, ruff check, pytest
```

Playwright **ไม่ต้องรันใน CI** (รันในเครื่องแล้วแนบรูปใน PR)

## Deploy

ดูรายละเอียดทีละเจ้าใน [docs/deploy.md](../deploy.md)

| อะไร | ที่ไหน |
|---|---|
| Postgres | Neon |
| API | Render (Docker, `apps/api`, target `production`) |
| AI | Render (Docker, `apps/ai`) |
| UI | Vercel (root directory `apps/ui`) |

ทุกเจ้าต่อกับ GitHub แล้ว deploy เองเมื่อ merge เข้า `main` (นี่คือ CD)

## Checklist

- [ ] check `ci` เขียวบน PR ก่อน merge ทุกครั้ง
- [ ] เปิดเว็บจริง สมัคร → login → เพิ่ม event → ใช้ AI ได้
- [ ] ตั้ง env ครบทุกที่ และไม่มีค่าไหนอยู่ใน git
- [ ] เปิดเว็บหลังทิ้งไว้ 20 นาที เห็นแถบ "ระบบกำลังเปิด" แล้วใช้ได้ภายใน 1–2 นาที

## ตอบใน PR

1. CI กับ CD ต่างกันอย่างไร ของเราแต่ละอย่างอยู่ตรงไหน
2. ทำไมเปิดเว็บครั้งแรกช้า (อ่าน [docs/cold-start.md](../cold-start.md))
3. Next บน Vercel เป็น server หรือ serverless แล้ว Nest บน Render ล่ะ
