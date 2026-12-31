# Troubleshooting

Use [your terminal](../README.md#choose-your-terminal). Run `pwd` to see your current folder and `ls` to list its contents. At the project root you should see `README.md` and `apps`. Keep Terminal A for the website, B for the API and C for checks. Avoid starting the same service twice.

## Return to work

Stop a running website or API with Ctrl+C in its window. To stop the database after work, run `docker compose stop` in C. Your saved data stays in the database.

To resume after closing everything, open fresh terminals at the project root. Skip any service already running.

1. **A** — Run `cd apps/ui` and then `npm run dev`. Check [the calendar](http://localhost:3000). If you have not finished step 3 yet, return to [the assignment](assignment.md#a) now.
2. **C** — Start Docker and run `docker compose up -d --wait`. Leave this window free for other commands.
3. **B** — Run the following lines. Sign in again after [health](http://localhost:3001/health) returns OK. A new key makes old sessions invalid.

```bash
cd apps/api
export JWT_SECRET="$(openssl rand -hex 32)"
npm run start:dev
```

You can skip reinstalling packages and seeding data when simply restarting. If a previous command failed, resolve that error before continuing.

## Common errors

| Symptom | Check first |
|---|---|
| Windows says `export` is not recognized or blocks `npm.ps1` | Open Git Bash in the project folder and retry the step there. |
| Mac shows `read: -p: no coprocess` in bonus F | Run `bash` in Terminal C, then run the entire prompt block again. |
| Node or npm is missing, or npm reports `EBADENGINE` | Check `node -v` and `npm -v`. Install [Node 24.15.0 or newer within 24.x](../README.md#prerequisites-and-downloads) and reopen your terminal. The setup script checks only the major version. |
| `Missing: openssl` | On Windows use Git Bash. On macOS check `/usr/bin/openssl version`. On Ubuntu or Debian install the `openssl` package. Reopen the terminal and check `openssl version` before retrying. |
| `Author identity unknown` | Follow the [first commit instructions](git-workflow.md#save-a-milestone) and retry the commit. |
| Git reports `403` or `Repository not found` | [Check your copy](git-workflow.md#check-your-copy). Verify that your browser and Git are signed in as the owner and the URL has your exact repository name. |
| `cd apps/ui` or `cd apps/api` says the folder does not exist | Check `pwd`. If you are inside `apps/ui` or `apps/api`, run `cd ../..` to return to the project root. Check with `ls`. |
| npm cannot find package.json | Run website commands in apps/ui and API commands in apps/api. |
| `EADDRINUSE` or the website starts on a different port | Check for an earlier copy of A (3000) or B (3001). Stop the duplicate with Ctrl+C in its own terminal. Keep 3100 free for Playwright. If another program owns a port, ask for help before stopping it. |
| Notes fail | Open [health](http://localhost:3001/health). If it fails, check B. If it works, check PostgreSQL separately. |
| Docker fails | Start Docker Desktop. In C, run `bash scripts/check-setup.sh` and `docker compose ps`. Look for healthy. |
| Database connection fails | Docker maps port 5432 inside the container to 5433 on the computer. Match DB_PORT to the port in DATABASE_URL. |
| Prisma reports a missing migration or an existing User table after upgrading the starter | Older copies recorded the User migration under a different name. Stop before applying migrations or resetting anything. Keep the original database intact. Use a separate, empty training database for this version or ask for help reconciling the migration history in Discord. |
| Tables or notes are missing | Confirm you are using the local training database, then run `(cd apps/api && npm run db:deploy && npm run db:seed)` in C. Stop and ask for help if prompted to reset. |
| Missing JWT_SECRET | In B, run `export JWT_SECRET="$(openssl rand -hex 32)"` then `npm run start:dev`. Sign in again. |
| Swagger fails to open | Check [API health](http://localhost:3001/health), then [Swagger](http://localhost:3001/docs). Use the API port. Docs are enabled for a `WEB_URL` hostname of `localhost` or `127.0.0.1`. If you pulled the Swagger update, stop B with Ctrl+C, run `npm ci` in `apps/api`, then restart `npm run start:dev` in that shell. |
| Swagger returns 401 after login | Keep all requests in the same browser window and use the same hostname throughout. Sign in with the seeded account from Step 4. |
| Practice returns 401 | Sign in with the local demo account and use localhost consistently. |
| A page returns 404 | /practice requires development mode. You add /events in B and /agenda in C. |
| Playwright cannot launch | Run `(cd apps/ui && npx playwright install chromium)` in C. Keep API and PostgreSQL running. The tests use port 3100 to simulate API failure. |
| Config changes have no effect | Stop the affected process with Ctrl+C and restart it after package or environment changes. If the API port changes, export API_URL in A too. |

## Ask for help

Copy this template into the course Discord forum and fill in each line. Include only the first relevant error.

```text
Step number and operating system:
Terminal (A, B or C) and project folder:
Command or button I tried:
What I expected:
What happened instead:
First error message:
```

> [!WARNING]
> Remove personal details, passwords, tokens, cookies and database URLs before posting. Check screenshots too. Never send your `.env` file.

[Back to the steps](assignment.md)
