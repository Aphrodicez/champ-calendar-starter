import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module.js';

// ขั้น 2 เพิ่ม controller และ service แล้ว import EventsModule ใน AppModule
@Module({ imports: [AuthModule] })
export class EventsModule {}
