import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { loadDotenv } from '../src/config/dotenv.js';
import { loadEnv } from '../src/config/env.js';

// seed = ข้อมูลตั้งต้นสำหรับพัฒนาในเครื่อง
// ใช้ upsert ด้วย id ตายตัว รันซ้ำกี่รอบก็ได้ผลเหมือนเดิม
loadDotenv();
const env = loadEnv(process.env);
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });

const notes = [
  { id: 1, title: 'อ่าน README ให้จบ', body: 'แล้วรันทั้งระบบในเครื่องให้ได้' },
  { id: 2, title: 'ดู module Note เป็นตัวอย่าง', body: 'Controller → Service → Prisma' },
  { id: 3, title: 'เริ่มขั้น 1', body: 'ทำหน้า calendar ด้วย mock data' },
];

for (const note of notes) {
  await prisma.note.upsert({ where: { id: note.id }, update: note, create: note });
}
// ให้ id ถัดไปต่อจากที่ seed ไว้ ไม่ชนกัน
await prisma.$executeRawUnsafe(
  `SELECT setval(pg_get_serial_sequence('"Note"', 'id'), (SELECT MAX(id) FROM "Note"))`,
);
console.log(`seeded ${notes.length} notes`);
await prisma.$disconnect();
