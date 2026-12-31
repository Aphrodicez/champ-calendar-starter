import Image from 'next/image';
import Link from 'next/link';

const milestones = [
  {
    letter: 'A',
    steps: 'Steps 1–4',
    title: 'Set up your workspace',
    description: 'Edit the homepage heading. Open the example notes after starting the API and database in step 3.',
  },
  {
    letter: 'B',
    steps: 'Steps 5–8',
    title: 'Database and API',
    description: 'Link Event to User. Implement GET, POST, PATCH and DELETE with validation.',
  },
  {
    letter: 'C',
    steps: 'Steps 9–12',
    title: 'Build the agenda',
    description: 'Reuse one form for create and edit. Display Bangkok time on mobile and desktop.',
  },
  {
    letter: 'D',
    steps: 'Steps 13–14',
    title: 'Sessions and permissions',
    description: 'Connect the login form. Check that B cannot list, edit or delete A’s events.',
  },
  {
    letter: 'E',
    steps: 'Steps 15–16',
    title: 'Test and demonstrate',
    description: 'Run Vitest and Playwright, check CI, try the production build and explain your code.',
  },
  {
    letter: 'F',
    steps: 'Bonus',
    title: 'Optional bonus: Deploy online',
    description: 'Follow docs/deployment.md to host the website and API on Vercel and the database on Neon. Try saving an event with your local servers off.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-content">
          <div>
            <p className="track">Tech Track <span>/</span> Full-stack workshop</p>
            <h1>Build a personal calendar</h1>
            <p className="intro">Follow an appointment from a form to the database. Use two accounts to test who can see and edit it.</p>
            <div className="mt-7 flex flex-wrap items-center gap-5 sm:gap-7">
              <a className="primary" href="#plan">
                View workshop plan
                <svg aria-hidden width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 2v15m-6-6 6 6 6-6" />
                </svg>
              </a>
              <Link className="notes-link" href="/notes">Example notes <span aria-hidden>→</span></Link>
            </div>
          </div>
          <Image className="illustration" src="/calendar.svg" alt="" width={540} height={420} loading="eager" />
        </div>
      </section>
      <section id="plan" className="wrap py-10 md:py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-3xl font-bold tracking-tight">Workshop plan</h2>
          <p className="text-sm font-medium text-slate-600">5 milestones · 16 steps</p>
        </div>
        {milestones.map(({ letter, title, description, steps }) => (
          <details key={letter} open={letter === 'A'} className="milestone">
            <summary>
              <span className="letter">{letter}</span>
              <span>{title}</span>
              <span className="steps">{steps}</span>
              <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m4 7 6 6 6-6" />
              </svg>
            </summary>
            <p>{description}</p>
          </details>
        ))}
        <p className="mt-6 text-sm leading-6 text-slate-600">Follow <code>docs/assignment.md</code> for each step. Submit once via Google Forms after E or try bonus F first.</p>
      </section>
    </>
  );
}
