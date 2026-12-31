# F. Deployment bonus — Put your calendar online

Finish [milestone E](assignment.md#e) first. You can [submit your repository](submission.md) without doing this bonus. If you continue, the goal is to save an appointment from another device while your local servers are off.

Use [Vercel Hobby](https://vercel.com/docs/plans/hobby) for your personal learning project and [Neon Free](https://neon.com/pricing) for PostgreSQL. Both plans have usage limits. Use the included domains and fictional data only.

> [!NOTE]
> **You do not need to pay for this assignment.** If either free plan is unavailable or you see a payment prompt, skip this bonus and [submit your repository](submission.md).

## F1. Plan the three pieces

Push your finished code to your own GitHub repository, including the Event migration. Check that the latest **CI** run passed. Stop the local website and API with Ctrl+C.

| Piece | Where it runs | What it does |
| --- | --- | --- |
| Website | Vercel project with root `apps/ui` | Shows the calendar and mobile agenda and forwards browser requests from `/backend` to the API |
| API | Vercel project with root `apps/api` | Checks identity and appointments, then talks to PostgreSQL |
| Database | Neon | Stores accounts and events independently of your laptop |

You will [import the same GitHub repository twice](https://vercel.com/docs/monorepos). Choose Node.js 24.x and the production branch `main` for both projects. Use the stable production domains throughout. Preview links can change or require a Vercel login.

## F2. Create an empty database and apply your migrations

The private prompts in F2 and F6 use Bash. Start at the project root in **Terminal C**.

- **Windows** — Use Git Bash as before.
- **Mac** — Type `bash` and press Return once. Keep this window open through F6. If you open a new Terminal window, run `bash` again before using the prompts.
- **Linux** — Open Terminal with Bash. If you use a different shell, type `bash` first.

1. Sign in to [Neon](https://neon.com/) and create a new project on the free plan. Choose a region close to where your API will run.
2. Open **Connect** and select your new database. Turn connection pooling **off** and copy the **direct** connection string. Keep all the SSL settings in the URL.
3. In C, run the entire block below. At the prompt, paste the direct string and press Enter. The input stays hidden.

```bash
(
  cd apps/api || exit 1
  read -rsp "Neon direct URL: " DATABASE_URL
  echo
  [[ "$DATABASE_URL" == *".neon.tech/"* ]] || { echo "Check the Neon URL"; exit 1; }
  export DATABASE_URL
  npm run db:deploy
)
```

The parentheses keep the cloud setting in this command only. Your local .env stays unchanged. The [Prisma configuration](../apps/api/prisma.config.ts) reads DATABASE_URL for migrations. Check **Tables** in Neon for User, Note and Event. Migrations create the tables without copying your local data. Leave the demo seed on your computer.

4. Return to **Connect**, turn pooling **on** and find the **pooled** URL. Its hostname contains `-pooler`. Save it privately for F4. [Neon explains why the app and migrations use different connections](https://neon.com/docs/guides/prisma).

## F3. Give the website a public address

Sign in to [Vercel](https://vercel.com/) with your GitHub account. Choose **Add New → Project** and import your own calendar repository. If asked for repository access, select the calendar repository. Give it a unique website name, set **Root Directory** to `apps/ui` and select **Next.js**. Leave the default build settings and deploy. Check that the deployment shows your latest `main` commit before continuing.

Open the production homepage and copy its address, including `https://` and excluding the final slash. The homepage should load. The calendar will connect after F5.

## F4. Deploy the API

Import the same repository again under a different project name. Set **Root Directory** to `apps/api` and select **NestJS**. Keep the default build and output settings. [Vercel detects the supplied NestJS entry point](https://vercel.com/docs/frameworks/backend/nestjs) in [src/main.ts](../apps/api/src/main.ts).

In C, generate a fresh signing secret with `openssl rand -hex 32`. Keep the result private. Add these **Production** environment variables to the API project before deploying.

| Name | Value |
| --- | --- |
| `DATABASE_URL` | The pooled Neon URL from F2 |
| `WEB_URL` | The HTTPS website address from F3 |
| `JWT_SECRET` | The new random value you just generated |

> [!WARNING]
> Put `DATABASE_URL` and `JWT_SECRET` in the **API project only**. Keep them out of the website project, repository, submission form and Discord. Never prefix them with `NEXT_PUBLIC_`.

Deploy. Copy the API production address and open it with `/health` appended. Expect `{"status":"ok"}`. Then try `/notes`. An empty list `[]` is correct for a fresh database. Health checks the server alone. Notes also checks the database.

## F5. Connect the website to the API

In the **website** project, open **Settings → Environment Variables**. Set `API_URL` for Production to the API’s HTTPS address without a trailing slash, `/health` or `/backend`. Redeploy the website so [the Next.js rewrite](../apps/ui/next.config.ts) picks up the address.

Open the **website** address with `/backend/health` appended. Expect the same healthy response. If the API works directly but this check fails, verify API_URL and redeploy the website.

## F6. Create a test account and prove it works

The local practice accounts do not exist on Neon. The practice page is disabled in production. In [the Bash window from F2](#f2-create-an-empty-database-and-apply-your-migrations), run this block once to register a test account. Enter your **website** address from F3 when prompted. Use a unique test password of 12–64 ASCII characters. Keep it private.

```bash
(
  read -rp "Website URL: " site
  read -rsp "New test password: " password
  echo
  printf '%s' "$password" | node --input-type=module -e '
    import { readFileSync } from "node:fs";
    const url = new URL("/backend/auth/register", process.argv[1]);
    if (url.protocol !== "https:") throw new Error("Use your HTTPS website URL");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "calendar-test@example.com",
        password: readFileSync(0, "utf8")
      })
    });
    console.log("Registration status", response.status);
  ' "$site"
)
```

Expect **201**. If you see **409**, the email already exists. Use your previous login or change the sample email to a different fictional address and try again. For **400**, check the password length.

1. Open the website at `/agenda`. Sign in with the test email and password.
2. Save “Math tutoring” in room 201. Change it to room 302 and sign out.
3. Open the same website on another device or in a private window. Sign in again and confirm room 302 is still there.
4. Delete the test appointment and sign out. Check that the public website opens without a Vercel login.

**Finish.** [Submit the Google Form once](submission.md). Include your GitHub repository, developer reflection and optionally the website address ending in `/agenda`. Keep credentials and the API address out of the form.
