import { BadRequestException, ValidationPipe, type INestApplication } from '@nestjs/common';

// ตั้งค่าที่ใช้ทั้งตอนรันจริงและตอน e2e test (จะได้ไม่ต่างกัน)
export function configureApp(app: INestApplication): void {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory: () => new BadRequestException({ code: 'INVALID_INPUT' }),
    }),
  );
}
