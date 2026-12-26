# ChAMP Calendar Mini

Build a private appointment list. Sign in, add “Math tutoring” in room 201, change the room and reload the page. The new room should still be there. A second account should never see or change the appointment.

## Read in this order

1. **Start here.** Open the website with the commands below. If you need a project folder, follow [Get your copy](docs/git-workflow.md#get-your-copy) first.
2. **[Follow the 16 steps](docs/mini.md#step-2)** from A to E. Open only the milestone you are working on. If your mentor gave you exercise files, use the [guided checkpoints](docs/guided.md) alongside it.
3. **[Submit your work](docs/git-workflow.md#submit-a-milestone)** through five pull requests, one per milestone into your own `main`. Send each link to your mentor. Use the [PR checklist](.github/pull_request_template.md) before asking for review.

## Step 1. Open the website

Install [Node.js 24](https://nodejs.org/en/download) and [Git](https://git-scm.com/downloads). Open the folder containing this README and `apps` in your editor. Open Git Bash there. This is **Terminal A**.

```bash
node -v
cd apps/ui
npm ci
npm run dev
```

Check that Node prints v24. The other commands enter the website folder, install its packages and start the website. Leave this terminal open.

Open [localhost:3000](http://localhost:3000). Thai is the default. Select **English** to match the picture. Try opening milestone A. The notes link needs the services you will start in step 3.

![Starter homepage in English with milestones A to E](docs/images/starter.png)

**[Continue to step 2](docs/mini.md#step-2)** to change a heading on this page.

## What happens when you save?

The frontend collects the form entries. The backend checks the signed-in user and the appointment details. The database keeps the record after you close the browser.

![Mermaid diagram showing the request from Next.js to NestJS and PostgreSQL and the saved event returning](docs/images/architecture.png)

[Edit the Mermaid source](docs/architecture.mmd)

## What you will build

The starter includes sample notes, sign-in services, two practice accounts, reusable form controls and automated checks. You will build the event table, four API operations, agenda and session handling, then test ownership.

![Finished agenda with appointments grouped by day and controls to add, edit and delete](docs/images/agenda.png)

[Mobile example](docs/images/agenda-mobile.png)

## Look up as needed

[Glossary](GLOSSARY.md) · [Troubleshooting](docs/troubleshooting.md) · [Coding rules](GUIDELINE.md) · [Instructor guide](docs/mini-staff.md)
