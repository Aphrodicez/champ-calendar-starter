'use client';

import { toThaiDateKey } from '@/lib/thai-date';
import { useState, type ReactNode } from 'react';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const heading = new Intl.DateTimeFormat('en-US', {
  month: 'long', year: 'numeric', timeZone: 'UTC',
});

type Props = {
  initialDay: string;
  renderDay?: (day: string) => ReactNode;
};

// initialDay and the keys passed to renderDay are Bangkok dates (YYYY-MM-DD).
// Use UTC calendar arithmetic so the computer's time zone cannot shift a cell.
export function MonthGrid({ initialDay, renderDay }: Props) {
  const [today, setToday] = useState(() => toThaiDateKey(new Date().toISOString()));
  const [year, month] = initialDay.split('-').map(Number);
  const [offset, setOffset] = useState(0);
  const first = new Date(Date.UTC(year, month - 1 + offset, 1));
  const count = new Date(Date.UTC(year, month + offset, 0)).getUTCDate();
  const prefix = first.toISOString().slice(0, 7);
  const cells = Math.ceil((first.getUTCDay() + count) / 7) * 7;

  function showToday() {
    const day = toThaiDateKey(new Date().toISOString());
    const [currentYear, currentMonth] = day.split('-').map(Number);
    setToday(day);
    setOffset((currentYear - year) * 12 + currentMonth - month);
  }

  return (
    <section aria-label="Monthly calendar" className="month">
      <div className="month-toolbar">
        <h2 aria-live="polite">{heading.format(first)}</h2>
        <div className="month-actions">
          <button type="button" className="today" onClick={showToday}>Today</button>
          <button type="button" aria-label="Previous month" onClick={() => setOffset(offset - 1)}>
            <svg aria-hidden width="18" height="18" viewBox="0 0 20 20"><path d="m12 4-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label="Next month" onClick={() => setOffset(offset + 1)}>
            <svg aria-hidden width="18" height="18" viewBox="0 0 20 20"><path d="m8 4 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <div className="month-grid">
        {weekdays.map(label => <div key={label} className="weekday">{label}</div>)}
        {Array.from({ length: cells }, (_, index) => {
          const number = index - first.getUTCDay() + 1;
          if (number < 1 || number > count) {
            return <div key={index} aria-hidden className="outside" />;
          }
          const day = prefix + '-' + String(number).padStart(2, '0');
          return (
            <div key={day} className="day">
              <time dateTime={day} aria-current={day === today ? 'date' : undefined}>{number}</time>
              {renderDay?.(day)}
            </div>
          );
        })}
      </div>
    </section>
  );
}
