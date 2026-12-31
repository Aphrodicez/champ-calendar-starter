# ChAMP Calendar

Build a private calendar with a desktop month view and a mobile agenda. Sign in, add “Math tutoring” in room 201, change the room and reload the page. The new room should still be there. A second account should never see or change the appointment.

## Read in this order

1. **Start here.** [Install the tools](#prerequisites-and-downloads), make your own copy and open the empty calendar. This is step 1 of 20.
2. **[Follow the 20 steps](docs/assignment.md#step-2)** from A to E. [Save your work on GitHub](docs/git-workflow.md#save-a-milestone) after each milestone and continue on your own.
3. **Recommended after E — [Deployment bonus](docs/deployment.md).** Put your calendar online and check that a room change survives a refresh on another device. You can also choose an [optional bonus](docs/assignment.md#g) or an [AI integration bonus](docs/assignment.md#h). All three are independent and optional.
4. **[Submit once via Google Forms](docs/submission.md)** after E or your bonuses. Include your repository URL and a feature idea. A live website is optional.

> [!TIP]
> Coming back after a break? [Restart the website and API](docs/troubleshooting.md#return-to-work). If you get stuck, use the [Discord help template](docs/troubleshooting.md#ask-for-help). You can continue without waiting for approval.

## Prerequisites and downloads

Your first goal is to see an empty calendar and change its header. Saving appointments and signing in on the calendar come later. You can do all required work on your computer with internet access for downloads and GitHub.

1. Open a browser such as Chrome or Firefox. [Create a GitHub account](https://github.com/signup) and verify your email. GitHub keeps a copy of your work online. Have the course Discord invitation handy for help and the submission form.
2. Install [Visual Studio Code](https://code.visualstudio.com/download) (VS Code) to edit files. Another code editor works too.
3. Install [Git](https://git-scm.com/downloads) to download and save versions of the project. On Windows, keep Git Bash selected. On Mac, finish any command line tools prompt before continuing.
4. Install [Node.js](https://nodejs.org/en/download). Choose **24.x, version 24.15.0 or newer within 24.x** to match the [API packages](apps/api/package-lock.json). The installer includes npm, which downloads the libraries for each app.
5. At [step 3](docs/assignment.md#step-3-start-the-database-and-api) you will need Docker with Compose and OpenSSL. Docker runs PostgreSQL for you. No separate database, database viewer, Swagger installation or cloud hosting account is needed for A–E.

## Choose your terminal

A terminal is a window where you type commands. For now, open it in a folder where you want to keep your work, such as Documents. After downloading the project, open new terminals inside `champ-calendar`.

| Computer | Where to run commands | How to open a terminal in the project folder |
| --- | --- | --- |
| Windows | **Git Bash**, included with Git for Windows | In File Explorer, right-click inside the folder and select **Open Git Bash here**. You may need **Show more options** first. |
| Mac | **Terminal** with the default shell (zsh) | Press **Command + Space**, search for **Terminal** and open it. Type `cd` followed by a space, drag the folder from Finder into Terminal and press Return. |
| Linux | **Terminal** with Bash | Open the folder in your file manager and choose **Open in Terminal**, or type `cd` followed by a space and drag the folder into the terminal. Press Enter. |

Run each line below separately. Press Enter after each one. When the terminal shows a new prompt, it is ready for another command.

```bash
git --version
node -v
npm -v
```

You should see three version numbers. If a command is missing, close and reopen the terminal after installing the tool. See [troubleshooting](docs/troubleshooting.md) if it still fails.

**[Get your own copy on GitHub and download it](docs/git-workflow.md#get-your-copy)** before continuing. Already cloned your own repository? Use the branch and address checks in that guide.

## Step 1. Open the website

In VS Code choose **File → Open Folder** and select the entire `champ-calendar` folder. In the terminal where you downloaded the project, run `ls`. If you see both `README.md` and `apps`, you are at the **project root**. Start each new terminal here.

Call this first window **Terminal A**. Run the commands below one line at a time. Stop if a command fails and check [troubleshooting](docs/troubleshooting.md).

```bash
cd apps/ui
npm ci
npm run dev
```

These commands enter the website folder, install its packages and start the website. Wait for the local address to appear.

> [!NOTE]
> **Leave Terminal A running.** The last command stays busy serving the website, so you won’t see a new prompt. You’ll open a second window in step 2. To stop the website later, press <kbd>Ctrl</kbd> + <kbd>C</kbd>.

Open [localhost:3000](http://localhost:3000) in a browser on this computer. `localhost` means this computer and `3000` is the website’s port. The current Bangkok month should appear with today in orange. Try the arrows and **Today**. The website (UI) works on its own.

**[Continue to step 2](docs/assignment.md#step-2)** to personalize the header on this page.

<details>
<summary>Development links for steps 3 and 4</summary>

After starting the API and database, open these links directly. They don’t appear in the calendar navigation.

| Open | What to try |
| --- | --- |
| [Example notes](http://localhost:3000/notes) | Check that the website can read the database. |
| [API practice](http://localhost:3000/practice) | Sign in with a practice account in development mode. |
| [Swagger UI](http://localhost:3001/docs) | Follow the [step 4 tutorial](docs/assignment.md#step-4-try-swagger-and-follow-one-note) to send requests and read responses. Swagger comes with the API. |

</details>

## What happens when you save?

The frontend collects the form entries. The backend checks the signed-in user and the appointment details. The database keeps the record after you close the browser.

![Mermaid diagram showing the request from Next.js to NestJS and PostgreSQL and the saved event returning](docs/images/architecture.png)

[Edit the Mermaid source](docs/architecture.mmd)

## What you will build

The starter supplies [a month grid with navigation](apps/ui/src/components/MonthGrid.tsx), [Bangkok date helpers](apps/ui/src/lib/thai-date.ts), sign-in, two practice accounts, sample notes, form controls and automated checks. Preview the empty grid in [/practice](http://localhost:3000/practice) during development.

You build event storage, four API operations, the mobile agenda, event placement, session handling and five tests. Check that an all-day event from January 31 through February 2 appears on all three dates in both views.

See the finished app mockups for the [desktop month view](docs/images/agenda.png) and [mobile agenda](docs/images/agenda-mobile.png). The starter opens with an empty calendar.

## Look up as needed

[Glossary](GLOSSARY.md) · [Troubleshooting](docs/troubleshooting.md) · [Coding rules](GUIDELINE.md)
