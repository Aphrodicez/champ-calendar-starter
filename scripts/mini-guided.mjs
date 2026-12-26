// Staff only. Generate small exercises from the tested instructor branch.
// Never read .env or copy an entire checkout into a student's files.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const kit = process.argv[2] ?? 'workshop';
if (!/^[a-zA-Z0-9_-]+$/.test(kit)) throw new Error('Choose a simple folder name');
const root = join('.mini-guided', kit);
if (existsSync(root)) throw new Error('Kit already exists. Choose a new name.');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).replaceAll('\r\n', '\n');
const source = git('rev-parse', '--verify', 'refs/heads/mini-instructor').trim();
const files = new Map();

function lesson(round, instructions) {
  files.set(round + '/README.md', '# Mini · ' + round + '\n\n' + instructions +
    '\n\nอ่าน docs/guided.md รอบเดียวกันก่อนทำ เทียบไฟล์ก่อนนำไปใช้ อย่าเขียนทับงานของตัวเอง\n');
}

function exercise(round, path, gaps = []) {
  let code = git('show', source + ':' + path);
  for (const [answer, question] of gaps) {
    if (code.split(answer).length !== 2) throw new Error('Review instructor code at ' + path);
    code = code.replace(answer, question);
  }
  files.set(round + '/' + path, code);
}

lesson('A', 'TODO เปิดข้อความไทยและอังกฤษใน apps/ui/messages เปลี่ยน Workshop.title ทั้งคู่ แล้วลองเปิด /practice เทียบ 401 กับ 200 ตามตัวอย่างทดสอบด้านล่าง');
exercise('A', 'apps/ui/e2e/practice.spec.ts');

lesson('B', 'เติมชื่อฟิลด์ใน schema ก่อนรัน migration ขั้น 5 ด้วยตัวเอง จากนั้นต่อ controller กับ service และเติมเจ้าของใน GET และ POST แทนเลข 0 ทดสอบใน /practice ด้วย A และ B');
exercise('B', 'apps/api/prisma/schema.prisma', [
  ['@relation(fields: [userId], references: [id])', '@relation(fields: [TODO], references: [id]) // TODO ชื่อคอลัมน์เจ้าของ'],
]);
for (const file of ['app.module', 'events/events.module', 'events/events.controller', 'events/events.dto']) {
  exercise('B', 'apps/api/src/' + file + '.ts');
}
exercise('B', 'apps/api/src/events/events.service.ts', [
  ['where: { userId },', 'where: { userId: 0 }, // TODO GET เฉพาะเจ้าของ'],
  ['        userId,', '        userId: 0, // TODO POST รับเจ้าของจาก Guard'],
]);

lesson('C', 'ใช้ไฟล์หน้ารายการใน apps/ui/src/app/agenda สร้างลิงก์จากหน้าแรกตามตัวอย่างที่ให้ ลอง login ที่ /practice ก่อน เปิด /agenda แล้วเติมชื่อช่อง เวลา และ method');
exercise('C', 'apps/ui/src/app/page.tsx');
exercise('C', 'apps/ui/src/app/agenda/Agenda.tsx', [
  ["values.get('title')", "values.get('TODO')"],
  ["values.get('startAt')", "values.get('TODO_START')"],
  ["values.get('endAt')", "values.get('TODO_END')"],
  ["event ? 'PATCH' : 'POST'", "event ? 'TODO_EDIT' : 'TODO_ADD'"],
]);
files.set('C/apps/ui/src/app/agenda/page.tsx', `'use client';

import { useRouter } from 'next/navigation';
import { Agenda } from './Agenda';

export default function AgendaPage() {
  const router = useRouter();
  return <Agenda onExpired={() => router.push('/practice')} />;
}
`);

lesson('D', 'เทียบ page.tsx กับหน้ารอบก่อนแล้วต่อ session ให้ถูกเส้นทาง ทำแบบฝึกสิทธิ์ใน ownership.txt เฉพาะใน owned() ที่มีอยู่ ห้ามทับ service ทั้งไฟล์');
exercise('D', 'apps/ui/src/app/agenda/page.tsx', [
  ["fetch('/backend/auth/me',", "fetch('/backend/auth/TODO',"],
]);
files.set('D/ownership.txt', `// TODO ใช้ id ของคนที่ผ่าน Guard เทียบกับเจ้าของนัด
// 0 จะปฏิเสธทุกคนระหว่างฝึก อย่าลบเงื่อนไขออก
if (event.userId !== 0) throw new ForbiddenException({ code: 'FORBIDDEN' });
`);

lesson('E', 'รัน test ดูว่าข้อไหนแดงก่อน เติมสถานะที่คาดแทน 0 ใน API unit และ browser test แล้วรันใหม่ อธิบายว่าทำไมทั้งสองข้อได้คนละค่า');
exercise('E', 'apps/api/src/events/events.service.spec.ts', [
  ['status: 400', 'status: 0 /* TODO invalid time */'],
]);
exercise('E', 'apps/ui/e2e/agenda.spec.ts', [
  ['request.delete(item)).status()).toBe(403)', 'request.delete(item)).status()).toBe(0 /* TODO wrong owner */)'],
]);
exercise('E', 'apps/ui/src/lib/agenda.test.ts');

for (const [name, text] of files) {
  const target = join(root, name);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, { flag: 'wx' });
}
console.log(root, files.size, 'files from', source.slice(0, 7));
