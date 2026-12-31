# How login survives a refresh

In [practice](http://localhost:3000/practice), sign in and refresh the tab. Click **Who am I?** and look for the same email. The browser has kept a small piece of data called a cookie. In step 17 you will connect the same behavior to your calendar.

1. The browser sends the email and password to POST /backend/auth/login. The [auth service](../apps/api/src/auth/auth.service.ts) checks the stored password hash.
2. On success the server signs a JWT containing the user ID and an expiry. The [controller](../apps/api/src/auth/auth.controller.ts) puts it in an httpOnly cookie. Browser JavaScript cannot read this cookie.
3. On refresh the website calls GET /backend/auth/me. The browser includes the cookie. The [Guard](../apps/api/src/auth/auth.guard.ts) verifies the token and retrieves a public user record. The service checks who owns each requested event.
4. POST /backend/auth/logout clears the cookie. Clear the visible user and events as well.

A signed token can still contain readable data. Keep credentials out of its payload. Never paste a token into other sites or include it in a screenshot. Use [the practice page](http://localhost:3000/practice) in development to inspect the current user safely.

[Back to milestone D](assignment.md#d)
