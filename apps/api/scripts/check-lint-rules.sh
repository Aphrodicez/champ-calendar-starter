#!/usr/bin/env bash
# เช็กว่ากฎ lint ยังจับโค้ดที่ผิดกฎได้จริง (ใช้ใน CI ของ staff)
set -u
cd "$(dirname "$0")/.."
fail=0
check() {
  local file=$1 rule=$2
  if npx oxlint -c .oxlintrc.json "$file" 2>&1 | grep -q "$rule"; then
    echo "ok   $file → $rule"
  else
    echo "FAIL $file ไม่โดนกฎ $rule"; fail=1
  fi
}
check lint-fixtures/bad.controller.ts no-restricted-imports
check lint-fixtures/bad-any.ts no-explicit-any
check lint-fixtures/bad-env.ts no-process-env
exit $fail
