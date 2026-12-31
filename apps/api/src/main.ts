import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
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
  // Keep the interactive workshop on the local setup.
  if (['localhost', '127.0.0.1'].includes(new URL(env.WEB_URL).hostname)) {
    const config = new DocumentBuilder()
      .setTitle('ChAMP Calendar API')
      .setDescription('Try GET /health first. Requests use the running API and its database.')
      .setVersion('1')
      .addCookieAuth('session')
      .build();
    SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));
  }
  await app.listen(env.PORT);
}

try {
  await bootstrap();
} catch (error) {
  // ข้อความ env ผิดจะอ่านง่ายกว่า stack trace
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
