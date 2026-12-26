// Staff only. Generate small exercises from the tested instructor branch.
// Never read .env or copy an entire checkout into a student's files.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const kit = process.argv[2] ?? 'workshop';
if (!/^[a-zA-Z0-9_-]+$/.test(kit)) throw new Error('Choose a simple folder name');
const root = join('.mini-guided', kit);
if (existsSync(root)) throw new Error('Kit already exists. Choose a new name.');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).replaceAll('\r\n', '\n');
const source = git('rev-parse', '--verify', 'refs/heads/mini-complete').trim();
const files = new Map();

function lesson(round, instructions) {
  files.set(round + '/README.md', '# Mini · ' + round + '\n\n' + instructions +
    '\n\nRead the matching section in docs/guided.md. Compare files before copying so you keep your own work.\n');
}

function exercise(round, path, gaps = []) {
  let code = git('show', source + ':' + path);
  for (const [answer, question] of gaps) {
    if (code.split(answer).length !== 2) throw new Error('Review instructor code at ' + path);
    code = code.replace(answer, question);
  }
  files.set(round + '/' + path, code);
}

lesson('A', 'Change Workshop.title in both message files. Compare 401 and 200 on /practice using the example test.');
exercise('A', 'apps/ui/e2e/practice.spec.ts');

lesson('B', 'Fill in the schema before running the step 5 migration. Trace the controller to the service. Replace 0 with the owner in GET and POST. Try both accounts on /practice.');
exercise('B', 'apps/api/prisma/schema.prisma', [
  ['@relation(fields: [userId], references: [id])', '@relation(fields: [TODO], references: [id]) // TODO owner column'],
]);
for (const file of ['app.module', 'events/events.module', 'events/events.controller', 'events/events.dto']) {
  exercise('B', 'apps/api/src/' + file + '.ts');
}
exercise('B', 'apps/api/src/events/events.service.ts', [
  ['where: { userId },', 'where: { userId: 0 }, // TODO GET only the current user’s events'],
  ['        userId,', '        userId: 0, // TODO POST use the identity from the Guard'],
]);

lesson('C', 'Link the homepage to /agenda. Sign in on /practice. Fill in the form field names and request methods.');
exercise('C', 'apps/ui/src/app/page.tsx');
exercise('C', 'apps/ui/src/app/agenda/Agenda.tsx', [
  ["values.get('title')", "values.get('TODO')"],
  ["values.get('startAt')", "values.get('TODO_START')"],
  ["values.get('endAt')", "values.get('TODO_END')"],
  ["event ? 'PATCH' : 'POST'", "event ? 'TODO_EDIT' : 'TODO_ADD'"],
]);
files.set('C/apps/ui/src/app/agenda/page.tsx', `'use client';

import { useRouter } from 'next/navigation';
import { Agenda } from './Agenda';

export default function AgendaPage() {
  const router = useRouter();
  return <Agenda onExpired={() => router.push('/practice')} />;
}
`);

lesson('D', 'Compare page.tsx with your previous page and connect the session route. Use ownership.txt inside owned() only. Keep the rest of your service.');
exercise('D', 'apps/ui/src/app/agenda/page.tsx', [
  ["fetch('/backend/auth/me',", "fetch('/backend/auth/TODO',"],
]);
files.set('D/ownership.txt', `// TODO Compare the owner with the user identified by the Guard.
// The placeholder blocks everyone. Keep the check in place.
if (event.userId !== 0) throw new ForbiddenException({ code: 'FORBIDDEN' });
`);

lesson('E', 'Run the tests. Replace 0 with the expected responses in the service and browser tests. Run again and explain why the codes differ.');
exercise('E', 'apps/api/src/events/events.service.spec.ts', [
  ['status: 400', 'status: 0 /* TODO invalid time */'],
]);
exercise('E', 'apps/ui/e2e/agenda.spec.ts', [
  ['request.delete(item)).status()).toBe(403)', 'request.delete(item)).status()).toBe(0 /* TODO wrong owner */)'],
]);
exercise('E', 'apps/ui/src/lib/agenda.test.ts');

for (const [name, text] of files) {
  const target = join(root, name);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, { flag: 'wx' });
}
console.log(root, files.size, 'files from', source.slice(0, 7));
