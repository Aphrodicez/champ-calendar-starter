// ตัวอย่างที่ผิดกฎ: อ่าน process.env นอก src/config
export const bad = process.env.DATABASE_URL;
