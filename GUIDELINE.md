# Mini coding rules

Use the [glossary](GLOSSARY.md) for unfamiliar terms. Check these rules before each [submission](docs/git-workflow.md#submit-a-milestone).

## API and database

- Follow the Notes example. Controllers receive requests and call services. Services make decisions and use Prisma. Keep database imports out of controllers.
- Validate every request body, path parameter and query with a DTO and class-validator. Keep the global validation settings that reject extra fields.
- Use specific types or narrow `unknown` before using it. Avoid `any`.
- Read `process.env` only in the API configuration folder. Define new variables in the Zod schema and use placeholders in .env.example. Inject ENV elsewhere. Never commit secrets or personal data.
- Keep /health independent of the database. Save important data in PostgreSQL and include migrations with schema changes.

## Accounts

Use the supplied authentication module. Keep unique emails, bcryptjs cost 12 and one generic login error. Never log or return password hashes. The Guard accepts a signed token in an httpOnly cookie or a Bearer header.

Derive identity from the Guard. Filter lists by owner and check ownership in the service on every edit and deletion. Return 401 for a missing or invalid session and 403 for another account’s event.

## Website

Keep all interface text in both translation files and translate API error codes. Store UTC and display Bangkok time. Label every field. Show a loading skeleton, empty list and helpful errors. Try both 375px and 1280px widths.

## Review

Write service and UI tests with Vitest. Use Playwright for browser flows, including a request from B that gets 403 for A’s event. Keep the supplied lint rules, integrity checks and CI intact.

Create one branch and PR per milestone in your own repository. Rebase on main before review and squash merge after approval. Explain every change you submit, including any code an assistant suggested.
