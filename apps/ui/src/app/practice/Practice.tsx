'use client';

import { useState } from 'react';
import { Button } from '@/components/Fields';
import { LoginForm } from '@/components/LoginForm';

export function Practice() {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState('');
  const [createdId, setCreatedId] = useState<number | null>(null);
  const sample = {
    title: 'Math tutoring',
    startAt: '2026-12-21T02:00:00.000Z',
    endAt: '2026-12-21T03:00:00.000Z',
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
    <section className="space-y-5">
      <h1 className="text-3xl font-bold">Try the local API</h1>
      <p>Use only the practice accounts in the guide. Compare “Who am I?” before and after logging in.</p>
      <div className="grid items-start gap-5 md:grid-cols-[1fr_2fr]">
        <LoginForm pending={pending} onLogin={(email, password) => send('POST', '/auth/login', { email, password })} />
        <div className="min-w-0 space-y-4">
          <fieldset disabled={pending} className="flex flex-wrap gap-2">
            <Button onClick={() => send('GET', '/auth/me')}>Who am I?</Button>
            <Button onClick={() => send('POST', '/auth/logout')}>Log out</Button>
          </fieldset>
          <pre role="status" className="max-h-80 overflow-auto rounded-xl bg-slate-900 p-4 text-sm whitespace-pre-wrap text-teal-100">{result || 'Results appear here'}</pre>
          <details>
            <summary className="cursor-pointer font-semibold">Steps 6–8 · Try real events</summary>
            <p className="my-3">Once your routes exist, POST saves the sample in the practice database. GET lists events. PATCH changes the room to 302. DELETE removes only the event just created on this page.</p>
            <pre className="overflow-auto rounded-lg bg-white p-3 text-sm">{JSON.stringify(sample, null, 2)}</pre>
            <fieldset disabled={pending} className="mt-3 flex flex-wrap gap-2">
              <Button disabled={createdId !== null} onClick={() => send('POST', '/events', sample)}>POST</Button>
              <Button onClick={() => send('GET', '/events')}>GET</Button>
              <Button disabled={createdId === null} onClick={() => send('PATCH', '/events/' + createdId, { location: '302' })}>PATCH</Button>
              <Button disabled={createdId === null} onClick={() => send('DELETE', '/events/' + createdId)}>DELETE</Button>
            </fieldset>
          </details>
        </div>
      </div>
    </section>
  );
}
