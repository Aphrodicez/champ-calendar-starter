# Git for Mini

## Get your copy

Use the student template your mentor provides with Mini on its default branch. On GitHub, select **Use this template**, create a repository called `calendar-mini` under your own account and copy only the default branch. In Git Bash, replace YOUR-NAME with your GitHub username.

```bash
git clone https://github.com/YOUR-NAME/calendar-mini.git
cd calendar-mini
git status -sb
```

Look for `main` and `docs/mini.md`. [Return to step 1](../README.md). If you already have your own copy, skip cloning.

## Start a milestone

Use Terminal C at the project root. Before your first edit, run:

```bash
git switch -c mini-a
git status -sb
```

Expect `mini-a`. To resume an existing branch, omit `-c`. Use one branch per milestone, not per numbered step.

## Submit a milestone

Check what changed. This example selects the two files from step 2. For later milestones, name your own changed files and include any migration.

```bash
git status --short
git add apps/ui/messages/th.json apps/ui/messages/en.json
git diff --cached
git commit -m "A: Update both workshop headings"
git fetch origin
git rebase origin/main
git push -u origin HEAD
```

Press q to leave the diff. If you see secrets or a rebase conflict, stop and ask your mentor before pushing.

1. On GitHub choose **Compare & pull request**. Check that the base is your own main branch.
2. Complete the [checklist](../.github/pull_request_template.md). Open Checks and inspect the first failing command. Push fixes on the same branch.
3. After review and green checks, choose **Squash and merge**. Confirm a clean working tree before switching.

## Continue

```bash
git switch main
git pull --ff-only origin main
git switch -c mini-b
```

Use mini-c, mini-d and mini-e for the remaining milestones. [Return to the assignment](mini.md).
