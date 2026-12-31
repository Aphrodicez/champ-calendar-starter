# Why the browser calls /backend

Once you build the event list in step 7, you can request it from two places. The address depends on who sends the request.

| Where you send it | Address for the event list |
| --- | --- |
| Browser code on your website | `/backend/events` |
| Swagger on the API server | `GET /events` |

You can try the same pattern before building events. With both servers running, compare [Notes through the website](http://localhost:3000/backend/notes) with [Notes directly from the API](http://localhost:3001/notes). You should see the same list.

An origin combines protocol, host and port. The website on localhost:3000 and API on localhost:3001 have different origins. A browser restricts cross-origin responses unless the server explicitly allows them. This permission system is called cross-origin resource sharing (CORS).

In a Client Component, request `/backend/events`. The browser sends the request to the website. The [Next.js rewrite](../apps/ui/next.config.ts) forwards it to `/events` on the API. This lets the browser use its existing cookie. See [Practice](../apps/ui/src/app/practice/Practice.tsx).

The Notes page runs on the Next.js server. Its [getNotes helper](../apps/ui/src/lib/api.ts) can call the public API directly. A server-side fetch does not automatically forward the browser's session cookie.

[Back to milestone C](assignment.md#c)
