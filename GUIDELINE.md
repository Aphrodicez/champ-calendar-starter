# Coding rules

Use this as a checklist while you build. Read **API and database** in milestone B, **Website** in C, **Accounts** in D and **Review** in E. Use the [glossary](GLOSSARY.md) for unfamiliar terms.

## API and database

- Follow the [Notes example](apps/api/src/notes). Controllers receive requests and call services. Services make decisions and use Prisma. For example, deciding whether an appointment ends too early belongs in the service. Keep database imports out of controllers.
- Validate every request body, path parameter and query with a DTO and class-validator. Keep the global validation settings that reject extra fields.
- Use specific types or narrow `unknown` before using it. Avoid `any`.
- Read `process.env` only in the API configuration folder. Define new variables in the Zod schema and use placeholders in .env.example. Inject ENV elsewhere. Never commit secrets or personal data.
- Keep /health independent of the database. Save important data in PostgreSQL and include migrations with schema changes.

## Accounts

Use the supplied authentication module. Keep unique emails, bcryptjs cost 12 and one generic login error. Never log or return password hashes. The Guard accepts a signed token in an httpOnly cookie or a Bearer header.

Use the account verified by the Guard. A visitor can change the data sent by a browser, so reject a `userId` supplied in an event form. Filter lists by owner and check ownership in the service on every edit and deletion. Return 401 for a missing or invalid session and 403 for another account’s event.

## Website

Write the interface in English and show helpful messages for API error codes. Store UTC and display Bangkok time. Label every field. Show a loading skeleton, empty list and helpful errors. Try both 375px and 1280px widths.

## Review

Write service and UI tests with Vitest. Use Playwright for browser flows, including a request from B that gets 403 for A’s event. Keep the supplied lint rules, integrity checks and CI intact.

[Save each milestone](docs/git-workflow.md#save-a-milestone) on your own `main` branch. [Submit once via Google Forms](docs/submission.md) after E or your chosen bonuses. Explain every change you submit, including any code an assistant suggested.
