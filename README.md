# Life OS

A personal planner with a shared calendar for tasks, interviews and school deadlines, plus a graduate program tracker, recommendation letters and a monthly habit grid.

## Use locally

Open `dist/index.html` in a browser. The planner starts empty and saves entries in that browser. Use **Export backup** on the folders page to keep a JSON copy. Importing a backup replaces the current planner. Keep backups private.

## Build and test

Use Node.js 24. No package installation is required.

```sh
node build.mjs
node test.mjs
```

The build writes a Worker module to `dist/server/index.js`. The test uses an in-memory SQLite database.

## Hosting

For database-backed use, configure a private site with a D1 binding named `DB`, apply the migration in `drizzle/`, and deploy the generated Worker. The Worker trusts the `oai-authenticated-user-id` header provided by the authenticated site gateway. Only deploy behind a gateway that verifies identity and replaces any client-supplied identity header. Keep direct access to the Worker disabled.
