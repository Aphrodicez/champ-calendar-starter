import { Inject, Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import { ENV, type Env } from '../config/env.js';

const TEN_MINUTES = 10 * 60 * 1000;

// ปลุก AI service บน Render ที่หลับเมื่อไม่มี request เข้า 15 นาที
// - ตอน API เปิด: ยิงครั้งเดียวแบบไม่รอผล
// - ระหว่าง API ตื่น: ยิงทุก 10 นาที (API หลับเมื่อไร ตัวนี้ก็หยุดเอง)
// ดู docs/cold-start.md
@Injectable()
export class AiWakeService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AiWakeService.name);

  constructor(@Inject(ENV) private readonly env: Env) {}

  onApplicationBootstrap(): void {
    void this.ping();
  }

  @Interval('wake-ai', TEN_MINUTES)
  async ping(): Promise<void> {
    try {
      await fetch(`${this.env.AI_URL}/health`, { signal: AbortSignal.timeout(5000) });
    } catch (error) {
      // AI ยังไม่ตื่นหรือล่ม: ไม่ใช่เหตุให้ API พัง
      this.logger.warn(`ปลุก AI ไม่สำเร็จ: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
}
