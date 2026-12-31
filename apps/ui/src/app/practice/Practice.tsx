'use client';

import { useState } from 'react';
import { Button } from '@/components/Fields';
import { LoginForm } from '@/components/LoginForm';
import { MonthGrid } from '@/components/MonthGrid';

const samples = {
  'Timed appointment': { startAt: '2026-12-21T02:00:00.000Z', endAt: '2026-12-21T03:00:00.000Z' },
  'Overnight appointment': { startAt: '2027-01-31T16:00:00.000Z', endAt: '2027-01-31T18:00:00.000Z' },
  'All day, Jan 31 to Feb 2': { startAt: '2027-01-30T17:00:00.000Z', endAt: '2027-02-02T17:00:00.000Z', allDay: true },
};

export function Practice() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState('');
  const [createdId, setCreatedId] = useState<number | null>(null);
  const [example, setExample] = useState(0);
  const sample = {
    title: 'Math tutoring',
    ...Object.values(samples)[example],
    location: '201',
  };

  // The browser sends the session cookie automatically.
  async function send(method: string, path: string, data?: object) {
    setPending(true);
    const request = method + ' /backend' + path;
    setResult(request);
    try {
      const response = await fetch('/backend' + path, {
        method,
        headers: data ? { 'Content-Type': 'application/json' } : {},
        body: JSON.stringify(data),
      });
      const body: unknown = response.status === 204 ? null : await response.json();
      if (response.status === 401 || (response.ok && path.startsWith('/auth/') && method === 'POST')) {
        setCreatedId(null);
      }
      if (response.ok && path === '/events' && method === 'POST' &&
          body && typeof body === 'object' && 'id' in body && typeof body.id === 'number') {
        setCreatedId(body.id);
      }
      if (response.ok && method === 'DELETE') setCreatedId(null);
      setResult(request + ' → ' + response.status + (body ? '\n' + JSON.stringify(body, null, 2) : ''));
    } catch {
      setResult('Check that the API is running on port 3001.');
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="wrap subpage space-y-5">
      <h1>Try the local API</h1>
      <p>Use only the practice accounts in the guide. Compare “Who am I?” before and after logging in.</p>
      <div className="grid items-start gap-8 md:grid-cols-[minmax(280px,1fr)_2fr]">
        <LoginForm pending={pending} onLogin={(email, password) => send('POST', '/auth/login', { email, password })} />
        <div className="min-w-0 space-y-4">
          <fieldset disabled={pending} className="flex flex-wrap gap-2">
            <Button onClick={() => send('GET', '/auth/me')}>Who am I?</Button>
            <Button onClick={() => send('POST', '/auth/logout')}>Log out</Button>
          </fieldset>
          <pre role="status" className="max-h-80 overflow-auto rounded-xl bg-slate-900 p-4 text-sm whitespace-pre-wrap text-blue-100">{result || 'Results appear here'}</pre>
          <details>
            <summary className="cursor-pointer font-semibold">Steps 6–9 · Try real events</summary>
            <p className="my-3">Once your routes exist, POST saves the sample in the practice database. GET lists events. PATCH changes the room to 302. DELETE removes only the event just created on this page.</p>
            <label className="mb-3 block">Sample event
              <select className="block w-full rounded-lg border p-2" disabled={pending || createdId !== null}
                value={example} onChange={event => setExample(Number(event.target.value))}>
                {Object.keys(samples).map((name, index) => <option key={name} value={index}>{name}</option>)}
              </select>
            </label>
            <pre className="overflow-auto rounded-lg bg-blue-50 p-3 text-sm">{JSON.stringify(sample, null, 2)}</pre>
            <fieldset disabled={pending} className="mt-3 flex flex-wrap gap-2">
              <Button disabled={createdId !== null} onClick={() => send('POST', '/events', sample)}>POST</Button>
              <Button onClick={() => send('GET', '/events')}>GET</Button>
              <Button disabled={createdId === null} onClick={() => send('PATCH', '/events/' + createdId, { location: '302' })}>PATCH</Button>
              <Button disabled={createdId === null} onClick={() => send('PATCH', '/events/' + createdId, { startAt: sample.endAt })}>Try invalid range</Button>
              <Button disabled={createdId === null} onClick={() => send('DELETE', '/events/' + createdId)}>DELETE</Button>
            </fieldset>
          </details>
        </div>
      </div>
      <details>
        <summary className="cursor-pointer font-semibold">Step 11 · Preview the empty month grid</summary>
        <p className="my-3">Try moving between January and February. In milestone C you will add events to these cells.</p>
        <MonthGrid initialDay="2027-01-31" />
      </details>
    </section>
  );
}
