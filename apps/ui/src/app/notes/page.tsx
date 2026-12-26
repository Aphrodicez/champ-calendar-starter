import { getNotes, type Note } from '@/lib/api';

// This Server Component fetches notes before sending the page to the browser.
export default async function NotesPage() {
  let notes: Note[] | null = null;
  try {
    notes = await getNotes();
  } catch {
    notes = null;
  }

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-bold">Example notes</h1>
        <p className="text-sm text-slate-600">Fetched from the API on the server (Server Component). Use it as a pattern.</p>
      </header>

      {notes === null && (
        <p role="alert" className="rounded-md bg-red-50 p-3 text-red-800">
          Could not load notes. Check that the API and database are running, then refresh.
        </p>
      )}

      {notes?.length === 0 && <p className="text-slate-500">No notes yet.</p>}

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
