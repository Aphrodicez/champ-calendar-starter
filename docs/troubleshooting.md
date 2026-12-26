# Troubleshooting

In Git Bash, use `pwd` to see your folder. At the project root, `ls` shows README.md and apps. Keep Terminal A for the website, B for the API and C for checks. Avoid starting the same service twice.

| Symptom | Check first |
|---|---|
| Node or npm is missing | Reopen Git Bash after installation. Check `node -v` for v24. If you already installed it with nvm, run `nvm use 24`. |
| npm cannot find package.json | Run website commands in apps/ui and API commands in apps/api. |
| Homepage fails | Read the first error in A. Check whether another server occupies port 3000. |
| Notes fail | Open [health](http://localhost:3001/health). If it fails, check B. If it works, check PostgreSQL separately. |
| Docker fails | Start Docker Desktop. In C, run `bash scripts/check-setup.sh` and `docker compose ps`. Look for healthy. |
| Database connection fails | Docker maps port 5432 inside the container to 5433 on the computer. Match DB_PORT to the port in DATABASE_URL. |
| Prisma reports a missing migration or an existing User table after upgrading the starter | Older copies recorded the User migration under a different name. Stop before applying migrations or resetting anything. Keep the original database intact. Use a separate, empty training database for this version or ask for help reconciling the migration history in Discord. |
| Tables or notes are missing | Confirm you are using the local training database, then run `(cd apps/api && npm run db:deploy && npm run db:seed)` in C. Stop and ask for help if prompted to reset. |
| Missing JWT_SECRET | In B, run `export JWT_SECRET="$(openssl rand -hex 32)"` then `npm run start:dev`. Sign in again. |
| Practice returns 401 | Sign in with the local demo account and use localhost consistently. |
| A page returns 404 | /practice requires development mode. You add /events in B and /agenda in C. |
| Playwright cannot launch | Run `(cd apps/ui && npx playwright install chromium)` in C. Keep API and PostgreSQL running. The tests use port 3100 to simulate API failure. |
| Config changes have no effect | Stop the affected process with Ctrl+C and restart it after package or environment changes. If the API port changes, export API_URL in A too. |

For help, post in the course Discord forum with the step, command, expected result and first error. Remove personal information, passwords and cookies. Never send .env.

[Back to the steps](assignment.md)
