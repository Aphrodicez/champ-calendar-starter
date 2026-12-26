# Mini instructor guide

## Before students open the repository

Start students on main in their own copy of the course template. Keep the solution private. Give each copy its own local database. Run one copy of the API and website at a time because the projects share ports. Start with the README and let each student open the homepage before introducing Docker.

Use one appointment throughout the lesson. Ask the student to save Math tutoring in room 201, change the room to 302 and refresh. Ask who can see the change. Return to that question when you introduce the second account.

## A. Trace a note from the screen to storage

Show the language switcher. Ask the student to find Workshop.title in both message files and predict what a refresh will keep. Once the API and database run, compare the notes page with the JSON from GET /notes.

Ask why a green health check can coexist with a broken notes page. The health route only checks the API process. Notes also need PostgreSQL. Have the student point to the Next.js server request, the NestJS controller and the Prisma query.

## B. Decide who owns an appointment

Draw two users and one event. Ask the student to connect Event.userId to User.id. In development, open /practice. Check the current user before and after login. Show how the Guard gives the controller an identity, then follow it into the service.

Create the appointment and ask the student to move its start past its existing end. The service must combine the proposed start with the stored end and reject the invalid range. Check that the original row stays intact.

## C. Separate an unsaved draft from a saved event

Type a new room and reload before saving. Repeat after saving. Ask the student to explain the different outcomes using form state and PostgreSQL. Show that 02:00 UTC appears as 09:00 in Bangkok.

Inspect the agenda at 375px and 1280px. Switch languages, use an empty account and try a rejected edit. The student should preserve the draft after a failed request and explain the message.

## D. Prove that two users have different permissions

Use a normal browser window for A and a private window for B. Let A create an event. Ask B to list events, then attempt to edit and delete that specific ID through the API. B must see neither the event nor a successful change.

Expect 401 without a session and 403 when B tries to change A’s event. Verify the original row as A. Ask why hiding an Edit button cannot enforce ownership. The service must check the owner for every change.

## E. Review the evidence

Review five pull requests, one per milestone A through E. Students send you each link with their test results and an answer to the review question. Check that the target is main in their own repository. Ask for changes on the same pull request. After approval and passing checks, students squash merge and update main before starting the next milestone.

Ask the student to run the tests and predict which would fail if the ownership check disappeared. Look for two service tests, one UI test and two browser flows. Verify that the two accounts use separate sessions.

Stop development servers before building. Ask the student to sign in and save an event in production mode, explain why migrations matter and trace one request from Save to the database. Ask for one small live edit, such as changing the title validation rule.

## Guided checkpoints

When a learner gets stuck, ask for a prediction and the first observable difference. Offer the matching exercise folder and record which parts the learner completed. For the guided track, assess the relation, list and create operations, form wiring, ownership decision and two test assertions. Demonstrate the other operations together.

## Review rubric

Award 20 points for the agenda and form, 20 for the four API operations and 15 for the database relationship and migration. Award 15 for sessions and ownership, 10 for validation, 10 for tests, 5 for the production build and CI, and 5 for explaining the code. Record any cross-account access failure explicitly and revisit it with the student.

## Instructor files

Read the [student path](mini.md) and [guided tasks](guided.md). From the repository root on the instructor machine, run `node scripts/mini-guided.mjs cohort1`. The script reads the local instructor solution and writes five exercise folders under `.mini-guided/cohort1`. Use a fresh name for another group. Give students only the current folder and compare files before making changes. Never replace a student's database or apply duplicate migrations.

For an independent copy of the solution, follow its README and use a separate local training database. Keep the complete branch and instructor files private.
