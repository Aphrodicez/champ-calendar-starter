# Calendar glossary

Follow one click on **Save** through the [diagram](README.md#what-happens-when-you-save).

| Term | What it means in this project |
| --- | --- |
| Terminal | A window where you type commands. Each window remembers its own current folder. |
| Project root | The top folder containing `README.md` and `apps`. |
| Repository | A project and its history of saved changes. Git keeps that history. GitHub hosts an online copy. |
| Branch | A named line of work. Use `main` in your copy for grading. |
| npm | A tool included with Node.js. `npm ci` installs the exact packages listed in a lockfile. `npm run` starts a named task from `package.json`. |
| Environment variable | A named setting a program reads when it starts, such as `PORT`. |
| Request and response | The message your browser sends and the answer it receives. The status code tells you what happened, such as 200 for success or 401 when you need to sign in. |
| Array | An ordered list. An empty list looks like `[]`. |
| Object | Named values grouped together, such as `{"location":"201"}`. |
| Module | In NestJS, a group of related parts such as the Notes controller and service. |
| Schema | A description of how data is organized. The Prisma schema lists the fields and relationships in the database. |
| Seed | A task that fills the training database with example data. |
| Frontend or UI | The website where you enter an appointment. |
| Client Component | A part of the website that can react to typing and clicks in your browser. |
| Server Component | A part of the website that runs on the server, like the Notes page that fetches data before sending you the result. |
| Backend or API | The program that accepts requests and decides what can be saved. |
| Route | A method and address such as `POST /events` that tell the API what you want to do. |
| Session | The way the app remembers who signed in between requests. |
| Cookie | A small value the browser stores and sends back with requests. |
| JWT | A signed token the API checks to identify the account. |
| Guard | The identity check before a protected request reaches the controller. |
| DTO | A description of which fields the request accepts and what values they can contain. |
| Controller | The code that receives a request and passes it to a service. |
| Service | The code that checks the rules, including who owns the event. |
| Prisma | The library the service uses to read and write database rows. |
| PostgreSQL | The database that keeps your events after you refresh. |
| Docker Compose | The tool that starts the local database with the supplied settings. |
| Migration | A recorded change to the database structure, like adding the Event table. |
| CRUD | Create, read, update and delete, the four actions you can take on events. |
| State | Information the page remembers, such as an unsaved room number. |
| UTC | The common time standard used to store dates before displaying them in Bangkok time. |
| Commit | A saved version of your code with a unique ID so you can find it again. |
| Push | Sending your local commits to GitHub. |
| Deployment | Running the app on a hosting service so another device can open it when your computer is off. |
| Migration deployment | Applying saved changes to database tables with `npm run db:deploy`. This command does not publish your website. |
| CI | Automated checks that run on GitHub when you push to main. |

See the [session guide](docs/session-token-jwt.md) and [browser request guide](docs/cors-and-proxy.md) for examples.
