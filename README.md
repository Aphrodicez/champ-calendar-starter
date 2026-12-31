# ChAMP Calendar

Build a private calendar with a desktop month view and a mobile agenda. Sign in, add “Math tutoring” in room 201, change the room and reload the page. The new room should still be there. A second account should never see or change the appointment.

## Read in this order

1. **Start here.** [Choose your terminal](#choose-your-terminal) and open the website.
2. **[Follow the 20 steps](docs/assignment.md#step-2)** from A to E. [Save your work on GitHub](docs/git-workflow.md#save-a-milestone) after each milestone and continue on your own.
3. **Recommended after E — [Deployment bonus](docs/deployment.md).** Put your calendar online and check that a room change survives a refresh on another device. You can also choose an [optional bonus](docs/assignment.md#g) or an [AI integration bonus](docs/assignment.md#h). All three are independent and optional.
4. **[Submit once via Google Forms](docs/submission.md)** after E or your bonuses. Include your repository URL and a feature idea. A live website is optional.

**Need help?** Ask in the course Discord forum. Include your step number, what you expected and the first error. Remove passwords and personal details. You can move on without waiting for approval.

## Choose your terminal

Install [Node.js 24](https://nodejs.org/en/download) and [Git](https://git-scm.com/downloads). You can wait until step 3 to install Docker Desktop.

| Computer | Where to run commands | How to open a terminal in the project folder |
| --- | --- | --- |
| Windows | **Git Bash**, included with Git for Windows | In File Explorer, right-click inside the folder and select **Open Git Bash here**. You may need **Show more options** first. |
| Mac | **Terminal** with the default shell (zsh) | Press **Command + Space**, search for **Terminal** and open it. Type `cd` followed by a space, drag the folder from Finder into Terminal and press Return. |

If you need a project folder, [get your copy](docs/git-workflow.md#get-your-copy) first. After cloning, you can keep using that terminal.

## Step 1. Open the website

Open the project folder in your editor. In your terminal, run `ls`. If you see both `README.md` and `apps`, you are at the **project root**. Start each new terminal here.

Call this first window **Terminal A**. On either computer, run the commands below one line at a time. Stop if a command fails and check [troubleshooting](docs/troubleshooting.md).

```bash
node -v
cd apps/ui
npm ci
npm run dev
```

Check that Node prints v24. The other commands enter the website folder, install its packages and start the website. Leave this terminal open.

Open [localhost:3000](http://localhost:3000). The current Bangkok month should appear with today in orange. Try the arrows and **Today**. The calendar works with the UI alone.

**Development tools** — After starting the API and database in step 3, open [Example notes](http://localhost:3000/notes) and [API practice](http://localhost:3000/practice) directly. These pages are intentionally absent from calendar navigation. Practice requires development mode.

In [Step 4](docs/assignment.md#step-4-try-swagger-and-follow-one-note), open [Swagger UI](http://localhost:3001/docs) to try real API requests, read validation errors and see how sign-in works. Swagger comes with the API installation.

**[Continue to step 2](docs/assignment.md#step-2)** to personalize the header on this page.

## What happens when you save?

The frontend collects the form entries. The backend checks the signed-in user and the appointment details. The database keeps the record after you close the browser.

![Mermaid diagram showing the request from Next.js to NestJS and PostgreSQL and the saved event returning](docs/images/architecture.png)

[Edit the Mermaid source](docs/architecture.mmd)

## What you will build

The starter supplies [a month grid with navigation](apps/ui/src/components/MonthGrid.tsx), [Bangkok date helpers](apps/ui/src/lib/thai-date.ts), sign-in, two practice accounts, sample notes, form controls and automated checks. Preview the empty grid in [/practice](http://localhost:3000/practice) during development.

You build event storage, four API operations, the mobile agenda, event placement, session handling and five tests. Check that an all-day event from January 31 through February 2 appears on all three dates in both views.

[Mobile layout example](docs/images/agenda-mobile.png)

## Look up as needed

[Glossary](GLOSSARY.md) · [Troubleshooting](docs/troubleshooting.md) · [Coding rules](GUIDELINE.md)
