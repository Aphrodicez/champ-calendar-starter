# Build your personal calendar

Start with [the README](../README.md). Work through A to E in order. After each milestone, [save your work on GitHub](git-workflow.md#save-a-milestone). Submit once through the [Google Form](submission.md) after E. Use the course Discord forum whenever you need help.

[A. Setup](#a) / [B. Database and API](#b) / [C. Agenda](#c) / [D. Accounts](#d) / [E. Tests and demo](#e) / [F. Optional deployment](#f)

<a id="a"></a>
## A. See how the starter works

Use [Git Bash on Windows or Terminal on Mac](../README.md#choose-your-terminal). Open each window at the project root, where `ls` shows `README.md` and `apps`. The letters below are labels for your windows.

| Window | Open in | What to do |
| --- | --- | --- |
| A | Step 1 | Run the website in `apps/ui` and leave it running. |
| C | Step 2 | Stay at the project root for Git, Docker and tests. |
| B | Step 3 | Run the API in `apps/api` and leave it running. |

In C, copy the parentheses in commands like `(cd apps/api && npm test)`. They keep the folder change temporary so the next command starts at the project root.

### Step 1. Open the homepage

Follow the [startup commands](../README.md) once. Leave Terminal A running in apps/ui. Open [the website](http://localhost:3000). You should see **Build a personal calendar**. Leave Notes and Docker for step 3.

<a id="step-2"></a>
### Step 2. Change one heading

Leave A running. Open a second window at the project root and call it **Terminal C**. Run `git status -sb` and `git remote -v`. Check that you are on `main` in [your own copy](git-workflow.md#get-your-copy) before editing.

Open [the homepage component](../apps/ui/src/app/page.tsx). Find `Build a personal calendar` inside the `<h1>` heading. Replace just those words with `My personal calendar`. Keep the opening and closing tags. Save the file and refresh the page. You should see your new heading.

### Step 3. Start the database and API

Install Docker Desktop for [Windows](https://docs.docker.com/desktop/setup/install/windows-install/) or [Mac](https://docs.docker.com/desktop/setup/install/mac-install/). On Mac, check **Apple menu → About This Mac** to choose the Apple silicon or Intel download. Open Docker Desktop and wait for it to start.

In **Terminal C**, run the setup check. Once you see `Ready for ChAMP Calendar`, run the second line. It copies the settings only if the file is missing.

```bash
bash scripts/check-setup.sh
test -f .env || cp .env.example .env
```

Open `.env` in your editor. Verify DATABASE_URL points to your local training database and uses the same port as DB_PORT, normally 5433. Keep .env private. If you used an earlier starter with this database, check the [migration note](troubleshooting.md) before continuing. Stop if you are unsure which database you are using.

```bash
docker compose up -d --wait
(cd apps/api && npm ci && npm run db:deploy && npm run db:seed)
```

Docker runs only PostgreSQL. The second command installs the API packages, applies existing migrations and adds [practice data](../apps/api/prisma/seed.ts).

Open a third window at the project root and call it **Terminal B**. Run these commands and leave it open.

```bash
cd apps/api
export JWT_SECRET="$(openssl rand -hex 32)"
npm run start:dev
```

Generate a fresh key when opening a new B shell and sign in again. Restart the affected process after changing packages or settings. Never start duplicate servers.

Check [health](http://localhost:3001/health) for `{"status":"ok"}` and [Notes](http://localhost:3000/notes) for three example notes on a fresh install. Running the seed again keeps existing notes in their original language. Health checks only the API. Notes also checks the database. Skip cloud setup.

### Step 4. Follow one note

Compare [the raw response](http://localhost:3001/notes) with the website. Trace a single title through the [page](../apps/ui/src/app/notes/page.tsx), [request helper](../apps/ui/src/lib/api.ts), [controller](../apps/api/src/notes/notes.controller.ts), [service](../apps/api/src/notes/notes.service.ts) and [Note model](../apps/api/prisma/schema.prisma). Follow the names first. Leave writing tests for E.

In C, run the supplied checks.

```bash
(cd apps/api && npm test)
(cd apps/ui && npx playwright install chromium)
(cd apps/ui && npm test && npx playwright test)
```

**Check A.** Can you see the updated heading and the Notes page? Which program sends GET /notes and which file queries the database? [Save A](git-workflow.md#save-a-milestone).

<a id="b"></a>
## B. Store and manage appointments

### Step 5. Give each event an owner

Open [schema.prisma](../apps/api/prisma/schema.prisma). Leave User and Note in place. Add Event with an automatically generated integer id, title (String), startAt and endAt (DateTime), optional location (String?) and userId (Int). Link userId to User.id and add the reverse list of events to User. One user can own many events.

In C, generate your migration.

```bash
(cd apps/api && npm run db:migrate -- --name add_events)
```

Check the new [migration](../apps/api/prisma/migrations) for the table and foreign key. Include it in your commit. If asked to reset, stop and ask in the Discord forum.

### Step 6. Save an appointment

First try [practice](http://localhost:3000/practice) in development. Log out if needed and click **Who am I?** Expect 401. Sign in with `a@example.com` and the word `demo` repeated three times without spaces. Use the same practice password for `b@example.com`. Refresh and check again. You should see A with status 200. See the [working example](../apps/ui/e2e/practice.spec.ts).

Follow [Notes](../apps/api/src/notes). Create the controller, service and input classes (DTOs) in [events](../apps/api/src/events). Register the controller and service in EventsModule, then import it in [AppModule](../apps/api/src/app.module.ts). Follow [the me endpoint](../apps/api/src/auth/auth.controller.ts) for AuthGuard and CurrentUser. Pass the verified user ID to the service. Reject userId in the request body.

Implement POST /events. Open the event controls in practice and send this example when the route is ready.

```json
{"title":"Math tutoring","startAt":"2026-12-21T02:00:00.000Z","endAt":"2026-12-21T03:00:00.000Z","location":"201"}
```

Validate a nonblank trimmed title and ISO UTC timestamps ending in Z with class-validator. The service must check that the end follows the start on the [same Bangkok day](../apps/api/src/events/bangkok.ts). Use 400 with INVALID_INPUT or `{"code":"INVALID_RANGE"}` as appropriate. Expect 201 and a new ID for the example. Leave the agenda form for C.

### Step 7. Read your own list

Add GET /events. Use the verified ID in the Prisma query and sort by startAt ascending. In practice, A should get 200 and see the event. Open B in a private window. A fresh account should see an empty array. Skip search and date filters.

### Step 8. Edit and delete

Add PATCH and DELETE at /events/:id. Validate a positive integer ID and the PATCH body using DTOs. In the service, return 404 EVENT_NOT_FOUND for a missing record or 403 FORBIDDEN for another owner. Combine partial edits with stored values before validating the range.

Try POST, GET, PATCH, GET, DELETE and GET in practice. The room changes to 302 and the final list excludes that event. PATCH returns 200 and DELETE returns 204 with no body. The practice page targets only the ID just created there. Skip recurring and all-day events.

**Check B.** Can you create, list, edit and delete your events? Why must a start-only edit check the stored end? [Save B](git-workflow.md#save-a-milestone).

<a id="c"></a>
## C. Build the agenda

### Step 9. Draw two appointments

Create `apps/ui/src/app/agenda/page.tsx` and link to it from [the homepage](../apps/ui/src/app/page.tsx). Display two temporary examples using one reusable component. Write the labels in English, as in the homepage component. Compare [the target](images/agenda.png) with [your page](http://localhost:3000/agenda). Two visible entries are enough here.

### Step 10. Replace the examples with real data

Log in and create an event in practice. Open the agenda in the same browser. In a Client Component, fetch GET /backend/events through the [rewrite](cors-and-proxy.md). Check response.ok and use an active flag in the effect's promise handlers. Use [groupByDay, formatDay and formatTime](../apps/ui/src/lib/thai-date.ts). Reload and confirm 02:00 UTC displays as 09:00 in Bangkok. Leave the login screen for D.

### Step 11. Connect one form

Use [Field and Button](../apps/ui/src/components/Fields.tsx) and the [sample form](../apps/ui/src/components/LoginForm.tsx). Label title, start, end and location. Use datetime-local, toUtc before saving and toLocalInput when editing. POST creates and PATCH edits. Ask for confirmation before DELETE. Refresh the list on success and preserve the draft on failure. Skip custom date pickers.

Create, rename and refresh. Cancel a deletion, verify the entry remains, then confirm deletion and verify it disappears.

### Step 12. Check four screen states

Use Loading, Empty and ErrorMessage from Fields.tsx. Show a helpful English message for each API error code. For example, show “Check your start and end times” for `INVALID_RANGE`. For unknown codes, show “Something went wrong. Try again.” Simulate a slow connection, an empty list, a successful request and an invalid range. Check for horizontal scrolling at 375px and 1280px. Skip decorative effects.

**Check C.** Try both screen widths. Where does an unsaved title live? What survives refresh? [Save C](git-workflow.md#save-a-milestone).

<a id="d"></a>
## D. Connect accounts and permissions

### Step 13. Connect sign-in and logout

Read [how sessions work](session-token-jwt.md). On page load request GET /backend/auth/me. For 401 show LoginForm. Report connection errors separately. POST email and password to /backend/auth/login and prevent duplicate submissions. Let the browser manage the httpOnly cookie. Never put tokens in localStorage.

On POST /backend/auth/logout returning 204 or on session expiry, clear both user and events. Check incorrect credentials, refresh after successful login and log out without visiting practice. Skip registration UI.

### Step 14. Prove ownership

Use [separate sessions](../apps/ui/e2e/auth.spec.ts). Have A create an event. Check that B cannot list it. Send PATCH and DELETE directly as B using the request fixture in step 15. Both should return 403. Verify A still sees the original entry. An unauthenticated request should return 401.

**Check D.** Confirm B cannot change A’s event. Why must the service check ownership even if the Delete button is hidden? [Save D](git-workflow.md#save-a-milestone).

<a id="e"></a>
## E. Test and demonstrate

### Step 15. Add five checks

1. [API unit test](../apps/api/src/notes/notes.service.spec.ts) for a partial edit that creates an invalid range.
2. API unit test for a non-owner edit. Confirm the database update never runs.
3. [UI unit test](../apps/ui/src/lib/thai-date.test.ts) for a new validation or date case.
4. Playwright browser flow covering sign-in, create, refresh, edit and delete.
5. Playwright API flow using [loginAs](../apps/ui/e2e/auth.ts) with page.request for A and request for B. Test the list and both forbidden operations from step 14, then clean up as A.

Repeat the test commands from step 4. Confirm your cases ran. Use the supplied CI workflow.

### Step 16. Run the production build locally

Stop both development servers with Ctrl+C. Leave PostgreSQL running. In B, inside apps/api with JWT_SECRET set, run:

```bash
npm run test:e2e && npm run build && npm run start:prod
```

In A, inside apps/ui, run:

```bash
npm run build && npm start
```

Open [the local agenda](http://localhost:3000/agenda), sign in and create an event. Practice is disabled in production. Running the production build on your computer completes this step. Deploying the app to a hosting service is optional.

**Check E.** Can you trace a save from the button to PostgreSQL and explain why migrations matter? [Save E](git-workflow.md#save-a-milestone) and check [CI](../.github/workflows/ci.yml). All required work is complete. [Submit now](submission.md) or try F first.

<a id="f"></a>
## F. Optional bonus — Deploy your calendar

Follow the [Vercel and Neon walkthrough](deployment.md) to put the website, API and database online. Use fictional appointments only.

**Check F.** Stop your local servers. Can you sign in on the live website and see a saved edit after refreshing? [Submit once](submission.md) with your repository URL and optional live website URL.
