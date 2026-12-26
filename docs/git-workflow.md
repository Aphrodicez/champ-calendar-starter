# How to submit your calendar

Submit **five pull requests (PRs)**, one for each milestone. A PR is a page on GitHub where your mentor can review your changes. Send your mentor the link to each PR. All five go into `main` in **your own repository**.

## Get your copy

If you already have your own copy, skip cloning. Otherwise, open the course template on GitHub. Select **Use this template** and **Create a new repository**. Name it `calendar-mini` under your own account. Copy only the default branch. Make sure your mentor can access your repository.

In Git Bash, replace YOUR-NAME with your GitHub username.

```bash
git clone https://github.com/YOUR-NAME/calendar-mini.git
cd calendar-mini
git status -sb
```

Look for `main` and the file [docs/mini.md](mini.md). [Open the website](../README.md) before editing.

## Start a milestone

In Terminal C at the root of your project, start A from main.

```bash
git switch main
git pull --ff-only origin main
git switch -c milestone-a
git status -sb
```

You should see `milestone-a`. To resume existing work, use `git switch milestone-a`. Keep all steps for A on this branch.

## Submit a milestone

| PR | Steps | What to show your mentor |
| --- | --- | --- |
| A · Setup | 1–4 | Both edited headings, working Notes and passing starter checks |
| B · Database and API | 5–8 | The migration and results for creating, reading, editing and deleting an event |
| C · Agenda | 9–12 | Screenshots at 375px and 1280px and a saved edit that survives refresh |
| D · Accounts | 13–14 | Proof that signed-out requests get 401 and B gets 403 when changing A’s event |
| E · Tests and demo | 15–16 | Five new tests, passing CI, production build results and a live walkthrough |

### 1. Save your changes in Git

Run the checks in [your milestone](mini.md). Review your files. This example is for A. For B through E, replace the paths with the files you changed, include new migrations and update the commit message.

```bash
git status --short
git add apps/ui/messages/th.json apps/ui/messages/en.json
git diff --cached
```

Press `q` to close the diff. Check that it contains only your intended changes. Keep .env, secrets and personal data out of Git.

```bash
git commit -m "A: Update both workshop headings"
git fetch origin
git rebase origin/main
git push -u origin HEAD
```

If Git reports a conflict, stop before pushing and ask your mentor to help resolve it.

### 2. Open the PR and send the link

1. Open your own repository on GitHub. Choose **Compare & pull request** or **Pull requests → New pull request**.
2. Set **base** to `main` and **compare** to `milestone-a` for A. Both should be in your own repository.
3. Give it a clear title such as **A – Update the workshop headings**. Fill in the [PR checklist](../.github/pull_request_template.md), answer the question at the end of your milestone and attach the evidence above.
4. Select **Create pull request**. Copy the address ending in `/pull/NUMBER` and send it to your mentor for review.
5. Open **Checks**. If a check fails or your mentor requests changes, fix them on the same branch, stage the changed files, commit and run `git push`. The existing PR updates automatically.

## Continue

Once your mentor approves and checks pass, choose **Squash and merge** and confirm. Check that GitHub shows **Merged**. In Terminal C, make sure `git status --short` is empty, then update your local main.

```bash
git switch main
git pull --ff-only origin main
```

After A, start B with `git switch -c milestone-b`. Repeat for `milestone-c`, `milestone-d` and `milestone-e`, starting each from the updated main. [Return to the assignment](mini.md).

After E, confirm all five PRs show **Merged** and your work is visible on main. Keep the five links for your records.
