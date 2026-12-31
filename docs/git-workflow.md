# Save your work on GitHub

## Get your copy

If you already have your own copy, skip cloning. Otherwise, open the course template on GitHub. Choose **Use this template → Create a new repository**. Name it `champ-calendar` under your own account and copy only the default branch.

Open **Git Bash** on Windows or **Terminal** on Mac in the folder where you want to keep the project. See [how to open a terminal in a folder](../README.md#choose-your-terminal). Replace `YOUR-NAME` with your GitHub username. The first command creates the `champ-calendar` folder and the second takes you inside it.

```bash
git clone https://github.com/YOUR-NAME/champ-calendar.git
cd champ-calendar
git status -sb
git remote -v
```

Check that you are on `main` and that `origin` points to your own repository. Keep this window open as Terminal A and [start the website](../README.md#step-1-open-the-website).

## Save a milestone

Work on `main` in your own copy. Use Terminal C at the project root. Start by listing changes.

```bash
git status --short
```

For A, select the header component you edited. For later milestones, replace that path with your changed files, including new files and migrations.

```bash
git add apps/ui/src/components/Navbar.tsx
git diff --cached
```

Press `q` to close the diff. Make sure it contains only your intended changes. Never include .env, passwords or personal information. If you staged a file by mistake, use `git restore --staged -- PATH` with its actual path. Your edits stay on your computer.

Save the changes and send them to GitHub. Change the message to describe your milestone.

```bash
git commit -m "A: Personalize the calendar header"
git push origin main
```

Check your repository on GitHub for the new commit. Open **Actions → CI** to see the automated checks. If a check fails, open the first failing step, fix the problem and push the correction.

Continue to the [next milestone](assignment.md) independently. After E, follow the [final submission checklist](submission.md) or try the [recommended deployment bonus](assignment.md#f), [optional bonus](assignment.md#g) or [AI integration bonus](assignment.md#h) first.
