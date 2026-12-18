// ตัวอย่างที่ผิดกฎ: Controller เรียก Prisma ตรง
import { PrismaService } from '../src/prisma/prisma.service.js';
export const bad = PrismaService;
