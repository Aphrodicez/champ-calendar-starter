# Save your work on GitHub

## Get your copy

Already downloaded your own copy? Open a terminal inside it and skip to [Check your copy](#check-your-copy).

1. Sign in and open the [course template](https://github.com/Aphrodicez/champ-calendar-starter). A repository is a project with its saved history. The template gives you your own starting version.
2. Choose **Use this template → Create a new repository**. Select your account as owner and name it `champ-calendar`. Follow the course instructions for who can see your work. Leave **Include all branches** off. The template’s default branch is `mini`.
3. Choose **Create repository**. Check that your username appears before `/champ-calendar` in the address. If the template button is missing, ask the instructor for the course template link.

Open [your terminal](../README.md#choose-your-terminal) in the folder where you want to keep the project. Replace `YOUR-NAME` with your GitHub username. The first command downloads your copy into a new folder and the second takes you inside it.

```bash
git clone https://github.com/YOUR-NAME/champ-calendar.git
cd champ-calendar
```

If Git asks you to sign in, complete the browser prompt. If it asks for an HTTPS password instead, follow [GitHub’s credential manager guide](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git). Never paste your account password into a command.

## Check your copy

```bash
git status -sb
git remote -v
```

> [!IMPORTANT]
> Look for **your username and repository** in both `origin` lines. This is where Git will send your work. If you see the course owner instead, keep any previous work and [make your own copy](#get-your-copy) before continuing.

The first line of the status shows your branch (the version you’re working on). If it starts with `## main`, you're ready to [start the website](../README.md#step-1-open-the-website).

<details>
<summary>My fresh copy starts with <code>## mini</code></summary>

Run these two commands once in your own fresh copy. They create and publish your working branch for the course checks.

```bash
git switch -c main
git push -u origin main
```

If Git says `main` already exists, stop and check with the instructor before switching. Otherwise, run `git status -sb` again and look for `## main`.

</details>

Once you’re on `main`, keep this window open as Terminal A and [start the website](../README.md#step-1-open-the-website).

## Save a milestone

Work on `main` in your own copy. Use Terminal C at the project root. **Before your first commit**, set the author shown on your saved changes. Replace both placeholders first. Use your GitHub username and the complete private `noreply` address from [GitHub email settings](https://github.com/settings/emails) under **Keep my email addresses private**. These settings apply only to this repository.

```bash
git config user.name "YOUR-USERNAME"
git config user.email "YOUR-GITHUB-NOREPLY-ADDRESS"
```

For every milestone, list your changed files.

```bash
git status --short
```

For A, select the header component you edited. This is called staging. For later milestones, repeat `git add` with each changed path from the list, including new files and migrations. Then review your selection.

```bash
git add apps/ui/src/components/Navbar.tsx
git diff --cached
```

Press <kbd>Q</kbd> to close the diff if it fills your terminal.

> [!WARNING]
> Review the selected changes before committing. Never include `.env`, passwords or personal information. To unstage a file, run `git restore --staged -- PATH` with its actual path. Your edits stay on your computer.

Save the changes and send them to GitHub. Change the message to describe your milestone.

```bash
git commit -m "A: Personalize the calendar header"
git push origin main
```

On GitHub choose the `main` branch and look for your commit message. Open **Actions → CI** and select the run with that message. A green check means the automated checks passed. If a check fails, open the first failing step, fix the problem and repeat the save steps.

Continue to the [next milestone](assignment.md) independently. After E, follow the [final submission checklist](submission.md) or try the [recommended deployment bonus](assignment.md#f), [optional bonus](assignment.md#g) or [AI integration bonus](assignment.md#h) first.
