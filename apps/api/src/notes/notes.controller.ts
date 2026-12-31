import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiBadRequestResponse, ApiCreatedResponse } from '@nestjs/swagger';
import { NotesService } from './notes.service.js';
import { CreateNoteDto } from './dto/create-note.dto.js';

// Controller = รับ request แล้วส่งต่อให้ Service เท่านั้น
// ห้ามมี business logic และห้ามเรียก Prisma ตรง ๆ (กฎ lint บังคับ)
@Controller('notes')
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Get()
  findAll() {
    return this.notes.findAll();
  }

  @Post()
  @ApiCreatedResponse({ description: 'Note saved to the database.' })
  @ApiBadRequestResponse({ description: 'INVALID_INPUT — check the title, body and extra fields.' })
  create(@Body() dto: CreateNoteDto) {
    return this.notes.create(dto);
  }
}
