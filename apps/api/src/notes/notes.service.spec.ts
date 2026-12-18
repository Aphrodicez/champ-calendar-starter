import { NotesService } from './notes.service.js';
import type { PrismaService } from '../prisma/prisma.service.js';

function fakePrisma() {
  return {
    note: {
      create: vi.fn(async ({ data }) => ({ id: 1, createdAt: new Date(), body: null, ...data })),
      findMany: vi.fn(async () => []),
    },
  };
}

describe('NotesService', () => {
  it('create saves the title and body it was given', async () => {
    const prisma = fakePrisma();
    const service = new NotesService(prisma as unknown as PrismaService);

    const note = await service.create({ title: 'อ่านโจทย์', body: 'ก่อนเริ่มขั้น 1' });

    expect(prisma.note.create).toHaveBeenCalledWith({
      data: { title: 'อ่านโจทย์', body: 'ก่อนเริ่มขั้น 1' },
    });
    expect(note.title).toBe('อ่านโจทย์');
  });

  it('findAll returns newest first', async () => {
    const prisma = fakePrisma();
    const service = new NotesService(prisma as unknown as PrismaService);

    await service.findAll();

    expect(prisma.note.findMany).toHaveBeenCalledWith({ orderBy: { createdAt: 'desc' } });
  });
});
