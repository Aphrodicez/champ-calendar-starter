import { z } from 'zod';

// ตัด / ท้าย URL: ไม่อย่างนั้น `${AI_URL}/parse-event` จะมี / ซ้อนแล้วได้ 404 และ CORS จะเทียบ origin ไม่ตรง
const baseUrl = z.url().transform((url) => url.replace(/\/+$/, ''));

// ที่เดียวในแอปที่อ่าน process.env ได้ (กฎ lint บังคับ)
// เพิ่มตัวแปรใหม่ที่นี่ แล้วใส่ใน .env.example ด้วยเสมอ
const envSchema = z.object({
  DATABASE_URL: z.url(),
  PORT: z.coerce.number().int().positive().default(3001),
  WEB_URL: baseUrl,
  JWT_SECRET: z.string().min(32),
  AI_URL: baseUrl.optional(),
  AI_SHARED_SECRET: z.string().min(16).optional(),
});

export type Env = z.infer<typeof envSchema>;

export function loadEnv(source: Record<string, string | undefined>): Env {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const lines = result.error.issues.map(
      (issue) => `  - ${issue.path.join('.')}: ${issue.message}`,
    );
    throw new Error(
      `ตั้งค่า env ไม่ครบหรือไม่ถูกต้อง (ดู .env.example):\n${lines.join('\n')}`,
    );
  }
  return result.data;
}

export const ENV = Symbol('ENV');
