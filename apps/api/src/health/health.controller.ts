import { Controller, Get } from '@nestjs/common';

// ตรวจว่า API ทำงานอยู่ โดยไม่เชื่อมต่อฐานข้อมูล
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok' };
  }
}
