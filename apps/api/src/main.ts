import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp } from './configure-app.js';
import { ENV, loadEnv, type Env } from './config/env.js';
import { readProcessEnv } from './config/dotenv.js';

async function bootstrap() {
  // ตรวจ env ก่อนเปิดแอป: ขาดตัวไหนจะบอกชื่อชัด ๆ แล้วหยุด
  loadEnv(readProcessEnv());
  const app = await NestFactory.create(AppModule);
  configureApp(app);
  const env = app.get<Env>(ENV);
  await app.listen(env.PORT);
}

try {
  await bootstrap();
} catch (error) {
  // ข้อความ env ผิดจะอ่านง่ายกว่า stack trace
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
