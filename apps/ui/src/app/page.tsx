import { connection } from 'next/server';
import { MonthGrid } from '@/components/MonthGrid';
import { toThaiDateKey } from '@/lib/thai-date';

export default async function HomePage() {
  // Read the Bangkok date at request time, not when building the app.
  await connection();
  const today = toThaiDateKey(new Date().toISOString());
  return (
    <div className="calendar-home">
      <MonthGrid initialDay={today} />
    </div>
  );
}
