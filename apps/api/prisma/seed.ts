import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { readProcessEnv } from '../src/config/dotenv.js';
import { hash } from 'bcryptjs';

// seed = ข้อมูลตั้งต้นสำหรับพัฒนาในเครื่อง
// ใช้ upsert ด้วย id ตายตัว รันซ้ำกี่รอบก็ได้ผลเหมือนเดิม
const env = readProcessEnv();
if (!env.DATABASE_URL || !['localhost', '127.0.0.1'].includes(new URL(env.DATABASE_URL).hostname)) {
  throw new Error('Demo accounts are for local PostgreSQL only');
}
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });

const notes = [
  { id: 1, title: 'อ่าน README ให้จบ', body: 'แล้วรันทั้งระบบในเครื่องให้ได้' },
  { id: 2, title: 'ดู module Note เป็นตัวอย่าง', body: 'Controller → Service → Prisma' },
  { id: 3, title: 'Mini ขั้น 2', body: 'เพิ่ม Event ใน schema.prisma' },
];

for (const note of notes) {
  await prisma.note.upsert({ where: { id: note.id }, update: note, create: note });
}
// ให้ id ถัดไปต่อจากที่ seed ไว้ ไม่ชนกัน
await prisma.$executeRawUnsafe(
  `SELECT setval(pg_get_serial_sequence('"Note"', 'id'), (SELECT MAX(id) FROM "Note"))`,
);
for (const email of ['a@example.com', 'b@example.com']) {
  const passwordHash = await hash('demo'.repeat(3), 12);
  await prisma.user.upsert({ where: { email }, update: {}, create: { email, passwordHash } });
}
console.log(`seeded ${notes.length} notes and two demo users`);
await prisma.$disconnect();
