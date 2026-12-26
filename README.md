# ChAMP Calendar

Build a private appointment list. Sign in, add “Math tutoring” in room 201, change the room and reload the page. The new room should still be there. A second account should never see or change the appointment.

## Read in this order

1. **Start here.** [Choose your terminal](#choose-your-terminal) and open the website.
2. **[Follow the 16 steps](docs/assignment.md#step-2)** from A to E. [Save your work on GitHub](docs/git-workflow.md#save-a-milestone) after each milestone and continue on your own.
3. **Optional bonus F.** [Deploy the calendar on Vercel and Neon](docs/deployment.md) using their free plans. You can skip this and submit after E.
4. **[Submit once via Google Forms](docs/submission.md)**. Your GitHub repository URL is the only required field. If you deployed the app, you can also include the live website URL.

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

Open [localhost:3000](http://localhost:3000). Thai is the default. Select **English** to match the picture. Try opening milestone A. The notes link needs the services you will start in step 3.

![Starter homepage in English with milestones A to E and optional deployment bonus F](docs/images/starter.png)

**[Continue to step 2](docs/assignment.md#step-2)** to change a heading on this page.

## What happens when you save?

The frontend collects the form entries. The backend checks the signed-in user and the appointment details. The database keeps the record after you close the browser.

![Mermaid diagram showing the request from Next.js to NestJS and PostgreSQL and the saved event returning](docs/images/architecture.png)

[Edit the Mermaid source](docs/architecture.mmd)

## What you will build

The starter includes sample notes, sign-in services, two practice accounts, reusable form controls and automated checks. You will build the event table, four API operations, agenda and session handling, then test ownership.

![Finished agenda with appointments grouped by day and controls to add, edit and delete](docs/images/agenda.png)

[Mobile example](docs/images/agenda-mobile.png)

## Look up as needed

[Glossary](GLOSSARY.md) · [Troubleshooting](docs/troubleshooting.md) · [Coding rules](GUIDELINE.md)
