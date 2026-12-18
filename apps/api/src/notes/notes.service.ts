import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Note } from '../generated/prisma/client.js';
import type { CreateNoteDto } from './dto/create-note.dto.js';

// Service = business logic + คุยกับ DB
@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateNoteDto): Promise<Note> {
    return this.prisma.note.create({ data: { title: dto.title, body: dto.body } });
  }

  findAll(): Promise<Note[]> {
    return this.prisma.note.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
