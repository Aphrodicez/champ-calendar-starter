import 'server-only';

// เรียก API จากฝั่ง server ของ Next (Server Component)
// ฝั่ง browser ให้เรียกผ่าน /backend/... แทน (ดู next.config.ts)
const API_URL = (process.env.API_URL ?? 'http://localhost:3001').replace(/\/+$/, '');

export type Note = {
  id: number;
  title: string;
  body: string | null;
  createdAt: string;
};

export async function getNotes(): Promise<Note[]> {
  const res = await fetch(`${API_URL}/notes`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`GET /notes failed: ${res.status}`);
  return res.json();
}
