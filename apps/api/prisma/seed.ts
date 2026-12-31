import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { readProcessEnv } from '../src/config/dotenv.js';
import { hash } from 'bcryptjs';

const env = readProcessEnv();
if (!env.DATABASE_URL || !['localhost', '127.0.0.1'].includes(new URL(env.DATABASE_URL).hostname)) {
  throw new Error('Demo accounts are for local PostgreSQL only');
}
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: env.DATABASE_URL }) });

// Add examples only on first setup. Existing notes belong to the student.
const fresh = (await prisma.note.count()) === 0 && (await prisma.user.count()) === 0;
if (fresh) {
  await prisma.note.createMany({
    data: [
      { title: 'Read the README', body: 'Start the website, database and API.' },
      { title: 'Explore the Notes module', body: 'Controller → Service → Prisma' },
      { title: 'Step 5', body: 'Add the Event model to schema.prisma.' },
    ],
  });
}
for (const email of ['a@example.com', 'b@example.com']) {
  const passwordHash = await hash('demo'.repeat(3), 12);
  await prisma.user.upsert({ where: { email }, update: {}, create: { email, passwordHash } });
}
console.log(fresh ? 'Added three example notes.' : 'Kept existing notes unchanged.');
console.log('Demo accounts are ready.');
await prisma.$disconnect();
