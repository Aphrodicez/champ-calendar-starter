import Link from 'next/link';

const milestones = [
  {
    letter: 'A',
    title: 'Set up your workspace',
    description: 'Edit the homepage heading. Open the example notes after starting the API and database in step 3.',
  },
  {
    letter: 'B',
    title: 'Database and API',
    description: 'Link Event to User. Implement GET, POST, PATCH and DELETE with validation.',
  },
  {
    letter: 'C',
    title: 'Build the agenda',
    description: 'Reuse one form for create and edit. Display Bangkok time on mobile and desktop.',
  },
  {
    letter: 'D',
    title: 'Sessions and permissions',
    description: 'Connect the login form. Check that B cannot list, edit or delete A’s events.',
  },
  {
    letter: 'E',
    title: 'Test and demonstrate',
    description: 'Run Vitest and Playwright, check CI, try the production build and explain your code.',
  },
  {
    letter: 'F',
    title: 'Optional bonus: Deploy online',
    description: 'Follow docs/deployment.md to host the website and API on Vercel and the database on Neon. Try saving an event with your local servers off.',
  },
];

export default function HomePage() {
  return (
    <section className="grid items-start gap-8 py-4 md:grid-cols-[5fr_6fr] md:py-12">
      <div className="rounded-3xl bg-teal-950 p-7 text-white md:p-10">
        <p className="font-mono text-sm tracking-widest text-teal-200">FULL-STACK PROJECT</p>
        <h1 className="my-6 text-4xl leading-tight font-bold">Build a personal calendar</h1>
        <p className="mb-7 leading-7 text-teal-50">Follow an appointment from a form to the database. Use two local accounts to check who can view and edit it.</p>
        <Link href="/notes" className="inline-block rounded-xl bg-lime-200 px-5 py-3 font-semibold text-teal-950 hover:bg-lime-100">
          Step 3 · Example notes <span aria-hidden>→</span>
        </Link>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-semibold">Workshop plan</h2>
        {milestones.map(({ letter, title, description }) => (
          <details key={letter} open={letter === 'A'} className="group border-b border-slate-200 py-4">
            <summary className="flex cursor-pointer list-none items-center gap-3 font-medium">
              <span className="font-mono text-teal-700">{letter}</span>
              {title}
              <span aria-hidden className="ml-auto group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 pl-8 leading-7 text-slate-600">{description}</p>
          </details>
        ))}
        <p className="mt-6 text-sm text-slate-600">Complete the 16 steps in docs/assignment.md. Submit once via Google Forms after E or try bonus F first.</p>
      </div>
    </section>
  );
}
