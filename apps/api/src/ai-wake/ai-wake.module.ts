import { Module } from '@nestjs/common';
import { AiWakeService } from './ai-wake.service.js';

@Module({ providers: [AiWakeService] })
export class AiWakeModule {}
