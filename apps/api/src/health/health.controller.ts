import { Controller, Get } from '@nestjs/common';

// ใช้เช็กว่า API ตื่นแล้ว: ห้ามเรียก DB หรือ AI ในนี้
// (Render ใช้ปลุก และหน้าเว็บยิงมาตอนเปิด)
@Controller('health')
export class HealthController {
  @Get()
  check() {
    return { status: 'ok' };
  }
}
