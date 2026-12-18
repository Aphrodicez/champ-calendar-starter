import { getTranslations } from 'next-intl/server';
import { getNotes, type Note } from '@/lib/api';

// Server Component: ดึงข้อมูลบน server ของ Next แล้วส่ง HTML ที่เสร็จแล้วไปให้ browser
// (ไม่ผ่าน browser จึงยังไม่เจอ CORS: จะเจอในขั้น 3 ตอนเรียกจาก Client Component)
export default async function NotesPage() {
  const t = await getTranslations('Notes');

  let notes: Note[] | null = null;
  try {
    notes = await getNotes();
  } catch {
    notes = null;
  }

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">{t('title')}</h1>
        <p className="text-sm text-slate-600">{t('description')}</p>
      </header>

      {notes === null && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-red-800">
          {t('loadError')}
        </p>
      )}

      {notes?.length === 0 && <p className="text-slate-500">{t('empty')}</p>}

      {notes && notes.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <li key={note.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 className="font-semibold">{note.title}</h2>
              {note.body && <p className="mt-1 text-sm text-slate-600">{note.body}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
