#!/usr/bin/env bash
# เช็กว่าไฟล์กฎของ staff ไม่ถูกแก้ (เทียบกับ .github/rules.sha256)
# อัปเดต hash (staff เท่านั้น):  scripts/check-rules-hash.sh --update
set -euo pipefail
cd "$(dirname "$0")/.."
FILES=(
  .github/workflows/rules.yml
  apps/api/.oxlintrc.json
  apps/api/scripts/check-lint-rules.sh
  apps/web/eslint.config.mjs
  scripts/check-rules-hash.sh
)
hash_all() { for f in "${FILES[@]}"; do shasum -a 256 "$f"; done; }
if [[ "${1:-}" == "--update" ]]; then
  hash_all > .github/rules.sha256
  echo "updated .github/rules.sha256"
  exit 0
fi
if ! shasum -a 256 --check --quiet .github/rules.sha256; then
  echo "ไฟล์กฎของ staff ถูกแก้ (ดูชื่อไฟล์ด้านบน): ห้ามแก้ ให้เปิด issue คุยกับพี่แทน"
  exit 1
fi
echo "rules ok"
