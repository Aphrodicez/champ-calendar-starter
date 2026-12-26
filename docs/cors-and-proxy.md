# Why the browser calls /backend

An origin combines protocol, host and port. The website on localhost:3000 and API on localhost:3001 have different origins. A browser restricts cross-origin responses unless the server explicitly allows them.

In a Client Component, request `/backend/events`. The browser sends the request to the website. The [Next.js rewrite](../apps/ui/next.config.ts) forwards it to `/events` on the API. This lets the browser use its existing cookie. See [Practice](../apps/ui/src/app/practice/Practice.tsx).

The Notes page runs on the Next.js server. Its [getNotes helper](../apps/ui/src/lib/api.ts) can call the public API directly. A server-side fetch does not automatically forward the browser's session cookie.

[Back to milestone C](assignment.md#c)
