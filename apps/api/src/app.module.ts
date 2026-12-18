import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { AiWakeModule } from './ai-wake/ai-wake.module.js';
import { ConfigModule } from './config/config.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { HealthController } from './health/health.controller.js';
import { NotesModule } from './notes/notes.module.js';

@Module({
  imports: [ScheduleModule.forRoot(), ConfigModule, PrismaModule, NotesModule, AiWakeModule],
  controllers: [HealthController],
})
export class AppModule {}
