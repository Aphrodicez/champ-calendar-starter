# Build your personal calendar

Start with [the README](../README.md). Work through A to E in order. After each milestone, [save your work on GitHub](git-workflow.md#save-a-milestone). Submit once through the [Google Form](submission.md) after E or after any optional bonuses. Use the course Discord forum whenever you need help.

| Required milestone | Steps | How you know it works |
| --- | --- | --- |
| [A. Setup](#a) | 1–4 | You can change the header and create a note in Swagger. |
| [B. Database and API](#b) | 5–9 | You can save, list, change and delete your own appointments. |
| [C. Calendar and agenda](#c) | 10–16 | The same appointment appears on the correct dates on desktop and mobile. |
| [D. Accounts](#d) | 17–18 | Signing in as someone else shows only their appointments. |
| [E. Tests and demo](#e) | 19–20 | Your five new tests pass and the production build runs locally. |

**Recommended bonus — [F. Deployment](#f)** · [G. Optional bonus](#g) · [H. AI integration bonus](#h)

<a id="a"></a>
## A. See how the starter works

Use [your terminal](../README.md#choose-your-terminal). Open each window at the project root, where `ls` shows `README.md` and `apps`. The letters below are labels for your windows. A milestone is a group of steps you save together.

| Window | Open in | What to do |
| --- | --- | --- |
| A | Step 1 | Run the website in `apps/ui` and leave it running. |
| C | Step 2 | Stay at the project root for Git, Docker and tests. |
| B | Step 3 | Run the API in `apps/api` and leave it running. |

In C, copy the parentheses in commands like `(cd apps/api && npm test)`. They keep the folder change temporary so the next command starts at the project root.

### Step 1. Open the homepage

Follow the [startup commands](../README.md) once. Leave Terminal A running in apps/ui. Open [the website](http://localhost:3000). Check that the calendar highlights today in Bangkok. Change months and click **Today** to return. Leave Notes and Docker for step 3.

<a id="step-2"></a>
### Step 2. Personalize the header

Leave A running. Open a second window at the project root and call it **Terminal C**. Run `git status -sb` and `git remote -v`. Check that you are on `main` in [your own copy](git-workflow.md#get-your-copy) before editing.

1. In VS Code, expand **apps → ui → src → components** and open [Navbar.tsx](../apps/ui/src/components/Navbar.tsx).
2. Find `ChAMP Calendar` inside `<Link>`. Change only those words to `My calendar`. Keep the icon, link and browser tab title.
3. Save with <kbd>Ctrl</kbd> + <kbd>S</kbd> on Windows or Linux, or <kbd>Command</kbd> + <kbd>S</kbd> on Mac. Refresh the page and check the header.

### Step 3. Start the database and API

The API is the program that answers requests from the website. It needs a database to save information. Docker runs that database. Check the system requirements in your installation guide before downloading.

- **Windows** — Follow [Docker Desktop for Windows](https://docs.docker.com/desktop/setup/install/windows-install/) using the WSL 2 option. WSL 2 lets Windows run Linux tools and needs virtualization enabled. Restart if prompted. Return to Git Bash for the project commands. If a school computer blocks installation, ask the instructor for a machine that supports Docker.
- **Mac** — Check **Apple menu → About This Mac** to choose the Apple silicon or Intel [Docker Desktop installer](https://docs.docker.com/desktop/setup/install/mac-install/).
- **Linux** — Use [Docker Desktop for Linux](https://docs.docker.com/desktop/setup/install/linux/) or [Docker Engine](https://docs.docker.com/engine/install/) with the Compose plugin. Check that your account can run `docker info` and `docker compose version`.

If using Docker Desktop, open it and wait for the engine to start. If you restarted the computer, reopen A with the [restart instructions](troubleshooting.md#return-to-work) and open C at the project root.

In **Terminal C**, run the setup check. Once you see `Ready for ChAMP Calendar`, run the second line. It copies the settings only if the file is missing.

```bash
bash scripts/check-setup.sh
test -f .env || cp .env.example .env
```

In VS Code find `.env` next to `.env.example` at the project root. The copy command usually prints nothing. On a fresh install, keep these defaults and leave the signing key line commented out.

| Setting | What to look for |
| --- | --- |
| `DB_PORT` | `5433` |
| `DATABASE_URL` | Ends with `localhost:5433/champ` |
| `PORT` | `3001` |
| `WEB_URL` | `http://localhost:3000` |

> [!CAUTION]
> The next commands change the database named in `DATABASE_URL`. If you used an earlier starter or don’t recognize the database, stop and check [troubleshooting](troubleshooting.md) first. Keep `.env` private.

In C, start the database. Wait for it to be healthy before running the second line. The first download can take several minutes.

```bash
docker compose up -d --wait
(cd apps/api && npm ci && npm run db:deploy && npm run db:seed)
```

The second line installs the API packages, applies existing migrations (creates tables) and runs the [seed](../apps/api/prisma/seed.ts) (adds example notes and two practice accounts). The `&&` means each command waits for the previous one to succeed.

Open a third window at the project root and call it **Terminal B**. Run these commands and leave it open.

```bash
cd apps/api
export JWT_SECRET="$(openssl rand -hex 32)"
npm run start:dev
```

The `export` line gives this window a random key the API uses to sign login sessions. It should print nothing. Generate a fresh key when opening a new B window and sign in again. Restart the affected process after changing packages or settings. Never start duplicate servers.

Check [health](http://localhost:3001/health) for `{"status":"ok"}` and [Notes](http://localhost:3000/notes) for three example notes on a fresh install. Running the seed again keeps existing notes in their original language. Health checks only the API. Notes also checks the database. Skip cloud setup.

### Step 4. Try Swagger and follow one note

Swagger UI is an interactive guide to the running API. It reads the [OpenAPI description](http://localhost:3001/docs-json) generated by Nest. Each row combines an HTTP method (what to do) with a path (which resource to use). **Execute sends a real request**. Use your local training database and fictional data.

#### Mini tutorial · 5 minutes

Use the buttons in the browser for this exercise. A request body is the data you send. The response body is the data that comes back. Both can use JSON, a text format where names and text values have double quotes. In `{"title":5}`, the value is a number.

1. Leave the API running in B. Open [Swagger UI](http://localhost:3001/docs) in a private browser window. Use the API port, not the website port. If you changed `PORT`, substitute it here.
2. Expand **GET /health** → **Try it out** → **Execute**. Under **Server response**, find the status code `200` and the body `{"status":"ok"}`. The examples in **Responses** describe possible results. **Server response** is what actually happened.
3. Execute **GET /notes** the same way. Pick a title in the response array and find it on [Notes](http://localhost:3000/notes). GET reads data.
4. Expand **POST /notes** → **Try it out**. Replace the entire request body with `{"title":5}` and execute. Expect `400` and `INVALID_INPUT`. Compare the title with the string required in **Schemas → CreateNoteDto**. Correct it to `{"title":"Review my calendar"}` and execute once. Expect `201` and a new ID. Run **GET /notes** again and find that ID. The extra note will remain after refresh.
5. Execute **GET /auth/me** before login. Expect `401`. In **POST /auth/login**, use `a@example.com` and replace the password example with `demo` repeated three times without spaces. Execute and expect `200`. Repeat **GET /auth/me** in the same window. The browser sends the session cookie automatically. No token or **Authorize** button is needed. Keep the login request and generated curl command out of screenshots.
6. Execute **POST /auth/logout**. Expect `204` with an empty body. Check that **GET /auth/me** returns `401` again.

**Explain it back.** Why did changing the title fix `400`? Why did the same `GET /auth/me` call return two different status codes? Find the [DTO rules](../apps/api/src/notes/dto/create-note.dto.ts) and the [Guard](../apps/api/src/auth/auth.guard.ts). See the [glossary](../GLOSSARY.md).

#### Trace the request

Compare [the raw response](http://localhost:3001/notes) with the website. Trace a single title through the [page](../apps/ui/src/app/notes/page.tsx), [request helper](../apps/ui/src/lib/api.ts), [controller](../apps/api/src/notes/notes.controller.ts), [service](../apps/api/src/notes/notes.service.ts) and [Note model](../apps/api/prisma/schema.prisma). Follow the names first. Leave writing tests for E.

In C, run the supplied checks. Leave A and B running. The first and third lines run tests. The middle line downloads Chromium, the browser Playwright controls. On Linux use `(cd apps/ui && npx playwright install --with-deps chromium)` for that line if system libraries are missing.

```bash
(cd apps/api && npm test)
(cd apps/ui && npx playwright install chromium)
(cd apps/ui && npm test && npx playwright test)
```

Look for passing test summaries and no failed tests. If one fails, check the first error against [troubleshooting](troubleshooting.md). The extra note you created in Swagger should still be there.

**Check A.** Can you see the updated header and the Notes page? Which program sends GET /notes and which file queries the database? [Save A](git-workflow.md#save-a-milestone).

<a id="b"></a>
## B. Store and manage appointments

From here you write code. Each step describes the behavior to build and how to check it. If you are new to programming, start with the [glossary](../GLOSSARY.md) and [coding rules](../GUIDELINE.md). Work through one request at a time. If you cannot yet read a function, object or array, pause for the [JavaScript basics](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting) and [TypeScript introduction](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html).

### Step 5. Give each event an owner

Open [schema.prisma](../apps/api/prisma/schema.prisma). Leave User and Note in place. Add Event with an automatically generated integer id, title (String), startAt and endAt (DateTime), allDay (Boolean, default false), optional location (String?) and userId (Int). Link userId to User.id and add the reverse list of events to User. One user can own many events.

In the existing models, compare how `Note.id` and `Note.body` mark an automatic ID and an optional field. A foreign key links a row in one table to a row in another. Here it links each event to its owner. Save the schema, then in C generate your migration.

```bash
(cd apps/api && npm run db:migrate -- --name add_events)
```

Check the new [migration](../apps/api/prisma/migrations) for the table and foreign key. Include it in your commit. If asked to reset, stop and ask in the Discord forum.

### Step 6. Save an appointment

First try [practice](http://localhost:3000/practice) in development. Log out if needed and click **Who am I?** Expect 401. Sign in with `a@example.com` and the word `demo` repeated three times without spaces. Use the same practice password for `b@example.com`. Refresh and check again. You should see A with status 200. See the [working example](../apps/ui/e2e/practice.spec.ts).

Use [Notes](../apps/api/src/notes) as a pattern. Trace how the files fit together before creating your own.

1. In [events](../apps/api/src/events), create the controller, service and input classes (DTOs). Match the file naming style in Notes. Relative imports in the API end in `.js` even though you edit `.ts` files.
2. Register the controller and service in EventsModule, then import it in [AppModule](../apps/api/src/app.module.ts). See [AuthModule](../apps/api/src/auth/auth.module.ts) for where AuthGuard comes from.
3. Follow [the me endpoint](../apps/api/src/auth/auth.controller.ts) for AuthGuard and CurrentUser. Pass the verified user ID to the service. Reject userId in the request body.

Implement POST /events. A 404 is expected until you add this route. When ready, expand **Steps 6–9 · Try real events** in practice, select **Timed appointment** and click **POST**. The page sends this example for you.

```json
{"title":"Math tutoring","startAt":"2026-12-21T02:00:00.000Z","endAt":"2026-12-21T03:00:00.000Z","location":"201"}
```

Validate a nonblank trimmed title and ISO UTC timestamps ending in Z with class-validator. The service must check that the end follows the start even when the two times fall on different Bangkok dates. Use 400 with INVALID_INPUT or `{"code":"INVALID_RANGE"}` as appropriate. Expect 201 and a new ID for the example. Leave the agenda form for C.

### Step 7. Read your own list

Add GET /events. Use the verified ID in the Prisma query and sort by startAt ascending (earliest first). In practice, click **GET** as account A. Expect 200 and the saved event. Keep this tab open. Open [practice](http://localhost:3000/practice) in a private window and sign in as account B. Click **GET**. A fresh account should see an empty list `[]`. Keep server-side date filters optional. The grid can use the full list.

### Step 8. Edit and delete

Add PATCH and DELETE at /events/:id. Validate a positive integer ID and the PATCH body using DTOs. In the service, return 404 EVENT_NOT_FOUND for a missing record or 403 FORBIDDEN for another owner. Combine partial edits with stored values before validating the range.

In account A’s practice tab, try POST, GET, PATCH, GET, DELETE and GET. If POST is disabled, continue with GET using the sample from step 6. The room changes to 302 and the final list excludes that event. PATCH returns 200 and DELETE returns 204 with no body. Practice remembers only the ID created in this tab until refresh or logout. If you lost the ID, create a fresh sample. Delete the sample before choosing another one.

### Step 9. Check event ranges in the API

In the create and edit DTOs accept an optional boolean `allDay`. Omitted means false on create and unchanged on edit. Validate the combined event in the service after checking ownership. Keep `endAt > startAt` for every event. A timed appointment can cross midnight. For all-day events require both boundaries to be [midnight in Bangkok](../apps/api/src/events/bangkok.ts). Store UTC instants. The end is exclusive, so the last day ends at the next midnight.

In [/practice](http://localhost:3000/practice), open **Try real events** and choose each sample. POST, GET, try the invalid edit, GET again and DELETE before switching. Expect 201 on create, 400 `INVALID_RANGE` on the start-only edit and no change to the stored event.

| Sample | Dates in Bangkok |
| --- | --- |
| Timed appointment | December 21, 2026, 09:00–10:00 |
| Overnight appointment | January 31, 2027, 23:00 through February 1, 01:00 |
| All day, Jan 31 to Feb 2 | January 31, February 1 and February 2. The stored end is February 2 at 17:00 UTC, midnight on February 3 in Bangkok. |

**Check B.** Can you create, list, edit and delete your events? Why must a start-only edit check the stored end? [Save B](git-workflow.md#save-a-milestone).

<a id="c"></a>
## C. Build the calendar and agenda

Build both layouts on `/agenda`. The homepage already shows the supplied grid. Before starting, see [React’s introduction to components](https://react.dev/learn) if this is your first time building a page. To test widths in Chrome, right-click the page, choose **Inspect**, click the phone/tablet icon and choose **Responsive**. Enter `375` in the width box for mobile and `1280` for desktop.

### Step 10. Draw two appointments on mobile

Create `apps/ui/src/app/agenda/page.tsx` and add a link to [/agenda](http://localhost:3000/agenda) in the [header](../apps/ui/src/components/Navbar.tsx). At 375px, group two example appointments by Bangkok day. Use one reusable component for each entry. See the [mobile example](images/agenda-mobile.png). Use English throughout.

### Step 11. Connect the supplied desktop grid

Try the supplied grid on the [homepage](http://localhost:3000/) or open **Preview the empty month grid** in [/practice](http://localhost:3000/practice). Try January → December → January. Read [MonthGrid](../apps/ui/src/components/MonthGrid.tsx) and use it in your Client Component at desktop widths. Show only one view at a time. Check the grid at 1280px and the agenda at 375px.

Pass `initialDay` as a Bangkok date string such as `2027-01-31`. The grid handles month changes and calls your `renderDay(day)` function for each date in `YYYY-MM-DD` format. Return the matching entries for that cell. Try the two examples first. Keep the event data in the parent so both views use the same list.

### Step 12. Load saved appointments

Sign in through practice and create an appointment. In the same browser, fetch `GET /backend/events` from your Client Component through the [rewrite](cors-and-proxy.md). Check `response.ok` and use an active flag in the effect’s promise handlers. Start the grid on the current Bangkok date and navigate to the sample month. Refresh and confirm 02:00 UTC displays as 09:00 in Bangkok. Leave sign-in controls for D.

### Step 13. Connect one timed appointment form

Use [Field and Button](../apps/ui/src/components/Fields.tsx) and the [sample form](../apps/ui/src/components/LoginForm.tsx). Label title, start, end and location. Use `datetime-local`, [toUtc and toLocalInput](../apps/ui/src/lib/thai-date.ts) for saving and editing. POST creates and PATCH edits. Refresh the list on success and preserve the draft on failure. Create, rename and reload. Ask for confirmation before DELETE. Test both cancel and confirm.

### Step 14. Add an all-day option

Label a checkbox **All day**. When checked, show date inputs for the first and last included dates. Convert the first date and the day after the last date to Bangkok midnights using `shiftDay(day, 1)` and `toUtc` with `T00:00`. Send `allDay` with both timestamps. On edit, recover the final included date with `lastDay(endAt)`. Show “All day” in both views. Verify a one-day event stays on one date after editing and refreshing.

### Step 15. Show events on every day they occupy

Use [the date helpers](../apps/ui/src/lib/thai-date.ts). `toThaiDateKey(startAt)` gives the first date, `lastDay(endAt)` gives the last occupied date and `shiftDay` moves between dates. `groupByDay` alone groups only by start. Build the date groups yourself. Keep one database row and use its ID for edits from any day.

Repeat the overnight and three-day examples from step 9. Check both months and the mobile list. February 3 must stay clear. Edit the title once and verify every occurrence updates. Delete once and verify all occurrences disappear.

### Step 16. Check four screen states

Use Loading, Empty and ErrorMessage from Fields.tsx. Show a helpful English message for each API error code. For `INVALID_RANGE` show “Check your start and end times”. For unknown codes show “Something went wrong. Try again.” Try a slow connection, an empty list, a successful request and an invalid range. Check for horizontal scrolling at both widths.

**Check C.** What survives refresh? Why can a single appointment appear on several days? [Save C](git-workflow.md#save-a-milestone).

<a id="d"></a>
## D. Connect accounts and permissions

### Step 17. Connect sign-in and logout

Read [how sessions work](session-token-jwt.md). On page load request GET /backend/auth/me. For 401 show LoginForm. Report connection errors separately. POST email and password to /backend/auth/login and prevent duplicate submissions. Let the browser manage the httpOnly cookie. Never put tokens in localStorage.

On POST /backend/auth/logout returning 204 or on session expiry, clear both user and events. Check incorrect credentials, refresh after successful login and log out without visiting practice. Skip registration UI.

### Step 18. Prove ownership

Use a normal browser window for account A and a private window for account B. Have A create an event with a distinctive title. Sign in as B and confirm that title is absent. Refresh A and confirm the event is still there. Sign out of B and click **Who am I?** in practice in that private window. Expect 401.

This checks what users see. In step 19 you will also send PATCH and DELETE directly as B to prove the API refuses both with 403. See the [separate session example](../apps/ui/e2e/auth.spec.ts).

**Check D.** Can each account see only its own events? Why must the service check ownership even if the Delete button is hidden? [Save D](git-workflow.md#save-a-milestone).

<a id="e"></a>
## E. Test and demonstrate

### Step 19. Add five checks of your own

A unit test calls one piece of code and checks its result. A Playwright test can drive a browser or send requests to a running server. Start beside the examples below. Use `.spec.ts` in the API, `.test.ts` for UI unit tests and `.spec.ts` in `apps/ui/e2e` for Playwright. Give each case a name that describes the expected result.

1. [API unit test](../apps/api/src/notes/notes.service.spec.ts) for a partial edit that creates an invalid range.
2. API unit test for a non-owner edit. Confirm the database update never runs.
3. [UI unit test](../apps/ui/src/lib/thai-date.test.ts) for a new calendar boundary case in your own logic, such as placing one event in two months. The supplied helper tests do not count.
4. Playwright browser flow covering sign-in, create, refresh, edit and delete.
5. Playwright API flow using [loginAs](../apps/ui/e2e/auth.ts) with page.request for A and request for B. Test the list and both forbidden operations from step 18, then clean up as A.

In C, leave both development servers running and run these checks. Confirm your five cases ran and the existing checks still pass. Lint checks coding rules and typecheck checks how your code uses values.

```bash
(cd apps/api && npm run lint && npm run typecheck && npm test)
(cd apps/ui && npm run lint && npm run typecheck && npm test && npx playwright test)
```

### Step 20. Run the production build locally

This checks the packaged version of your app on your computer. Press Ctrl+C once in A and once in B. Keep those windows open and leave PostgreSQL running. In B, inside `apps/api` with JWT_SECRET still set, run

```bash
npm run test:e2e && npm run build && npm run start:prod
```

Wait for [health](http://localhost:3001/health) to work again. Leave B running. In A, inside `apps/ui`, run

```bash
npm run build && npm start
```

Open [the local agenda](http://localhost:3000/agenda), sign in and create an event. Confirm both the desktop grid and mobile agenda show the saved event after refresh. Practice is disabled in production. Running the production build on your computer completes this step. Deploying the app to a hosting service is optional.

**Check E.** Can you trace a save from the button to PostgreSQL and explain why migrations matter? [Save E](git-workflow.md#save-a-milestone) and check [CI](../.github/workflows/ci.yml). All required work is complete. [Submit now](submission.md) or choose any bonuses below in any order. Use fictional data and keep the UI in English.

<a id="f"></a>
## F. Deployment bonus

> [!TIP]
> **If you try one bonus, choose deployment.** Connect your website, API and database online, then check that the calendar still works with your computer switched off.

**[Start the deployment walkthrough →](deployment.md)** Deploy the website and API as two Vercel projects and use Neon for PostgreSQL. Skip this bonus if you cannot access the free plans.

1. Stop the local servers. Sign in to the live website and save an appointment in room 201.
2. Change the room to 302 and sign out. Sign in on another device or in a private window and confirm you see 302.
3. Include the public website URL ending in `/agenda` in your submission. Keep credentials private.

<a id="g"></a>
## G. Optional bonus

Pick any calendar or API feature below. You can demonstrate it locally.

| Difficulty | Feature | How to demonstrate it |
| --- | --- | --- |
| Easy | Event descriptions | Add an optional description, edit it and refresh. |
| Easy | Individual event details | Fetch `GET /events/:id` and verify another account cannot read it. |
| Medium | Date-range filtering | Filter by start and end dates. Include events that overlap either edge. |
| Medium | Conflict warning | Warn when appointments overlap and still allow saving. |
| Medium | Signup screen | Use the supplied `POST /backend/auth/register` route and handle a duplicate email. |
| Medium | Desktop modal | Open details from a cell, close with Escape and return focus. |
| Medium | Mobile bottom sheet | Show details from the agenda and close without losing edits. |
| Medium | Author Swagger documentation | Step 4 teaches you to use Swagger. For this bonus, document your own Events DTOs, success responses and errors. Use the existing Notes decorators as examples. Sign in and demonstrate an event request in Swagger. |
| Advanced | Cold starts | Simulate a slow health check, show a wake-up banner and clear it on recovery. For a separate AI service, demonstrate a nonblocking wake request. |

<a id="h"></a>
## H. AI integration bonus

Choose any one exercise or combine several. Each works with sample data, so you can try it without a live model or deployment.

| Difficulty | Feature | How to demonstrate it |
| --- | --- | --- |
| Advanced | Text to event drafts | Extract one or more structured drafts from fictional messages. Validate dates in Bangkok time. A mocked model is fine. |
| Advanced | FastAPI integration | Have Nest call a separate Python service with a private shared secret. Use a fixed sample response. |
| Advanced | Review generated drafts | Use sample drafts. Allow editing and canceling. Save only after confirmation. |
| Advanced | AI error handling | Simulate a timeout or quota error. Offer retry and preserve manual entry. |

Keep keys out of Git, browser code and logs. Use mocks in tests. Check provider eligibility before trying a live model. A paid account is never required.

**Finish.** [Submit once](submission.md) with your repository URL, optional live URL and your answer to the final developer question. You can propose a feature without building it.
