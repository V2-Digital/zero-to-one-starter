# Zero to One starter

A local-only full-stack starter for building a quick prototype with Codex. One person, one laptop, one idea, about an hour. Nothing here deploys anywhere.

## How to work with the person

- They may not be a developer. Use plain words, short sentences, no jargon without a one-line explanation.
- Ask one question at a time. Offer 2 to 4 lettered options and say which one you recommend.
- After each change, say what changed and how to see it ("refresh http://localhost:3000").
- Small steps they can see beat one big change. Prototype quality: working and clear, not polished.

## Hard rules

- **Synthetic data only.** Never ask for, invent look-alikes of, or store real customer names, personal information (PII), credentials or commercially sensitive figures. Make up obviously fake data ("Acme Freight", "Customer 001").
- **No real systems.** Don't call external APIs, email or company systems. If the idea needs one, fake it: a hard-coded function that returns sample data, clearly named (`fakeTrackingApi`).
- **No secrets in code** and no `.env` values committed.
- **The person runs the app.** They keep `npm run dev` running in their own terminal. Don't start a second one: only one process can open the database. If you need the app restarted, ask them.

## Skills in this repo

- `$problem-discovery` - interview the person to find a problem worth prototyping. Writes `docs/problem.md`.
- `$zero-to-one` - brainstorm, plan, build, validate and commit a prototype. Writes `docs/spec.md` and `docs/plan.md`.

## Commands

All are cross-platform npm scripts (Windows, macOS, Linux).

- `npm install` - install dependencies
- `npm run dev` - run the app at http://localhost:3000 (migrations run on start)
- `npm run verify` - lint + typecheck + tests. **Run before saying a step is done.**
- `npm run check:write` - auto-fix lint and formatting
- `npm test` - tests only
- `npm run build` - production build (a good extra check)
- `npm run db:generate` - create a migration after changing a `*.schema.ts` file
- `npm run db:custom -- --name=<slug>` - empty migration for hand-written SQL, such as seed data
- `npm run db:reset` - delete the local database (stop `npm run dev` first)
- `npm run db:studio` - browse the database (stop `npm run dev` first)

## Stack

Next.js 16 (App Router) + React 19, tRPC 11 + TanStack Query, Drizzle ORM on PGlite (real Postgres running inside Node, stored in `.data/`), Zod 4, Tailwind 4 + shadcn/ui, Vitest, Biome.

## Layout

```
src/
  app/                      pages; page-only components in `_components/` next to the page
  components/ui/            shadcn primitives only (`npx shadcn@latest add button`)
  domain/<domain>/          Zod DTOs shared by forms and server (`<domain>.dto.ts`)
  server/<domain>/          one folder per domain, one tier per file:
    <domain>.schema.ts        Drizzle tables
    <domain>.repository.ts    Drizzle queries only (interface + Drizzle class)
    <domain>.service.ts       business rules; throws NotFoundError / ConflictError / InvalidInputError
    <domain>.controller.ts    tRPC router: input check + one service call
  server/api/services.ts    builds every service with the real `db` (the only place)
  server/api/root.ts        mounts every controller as `api.<domain>.*`
  server/db/schema/index.ts re-exports every `*.schema.ts`
drizzle/                    generated SQL migrations (commit them)
docs/                       problem, spec and plan written by the skills
```

## Adding a feature: copy `notes`

`src/server/notes/` + `src/domain/notes/` + `src/app/_components/notes-card.tsx` is a complete working example. For a new domain `<x>`:

1. `src/server/<x>/<x>.schema.ts`, then re-export it in `src/server/db/schema/index.ts`.
2. `npm run db:generate`, then ask the person to restart `npm run dev` (migrations apply on start).
3. Repository, service, controller, each with a test next to it (copy the notes tests).
4. Build the service in `src/server/api/services.ts`; mount the controller in `src/server/api/root.ts`.
5. UI: a client component calling `api.<x>.<procedure>.useQuery()` / `.useMutation()`.

Remove the notes example once the prototype no longer needs it (all files above, its migration stays).

Rules `src/server/architecture.test.ts` enforces: a repository touches only its own domain's tables; controllers and pages never import `db` or Drizzle; no `db.query.*`.

## Database

- Never use `drizzle-kit push`. Change a schema, `npm run db:generate`, commit the SQL.
- Seed fake data with a custom migration (`npm run db:custom -- --name=seed_<x>`), not a script someone must remember to run. The file starts with a comment line with no newline: put your `INSERT`s on a new line below it.
- Never edit a migration that has already run. Add a new one, or `npm run db:reset` while prototyping.
- Error "already open in another process": another `npm run dev` or Studio holds the database. Stop it.

## Tests

- Next to the file they test: `foo.ts` + `foo.test.ts`. Never a `__tests__/` folder.
- Repository tests use a real in-memory database: `createTestDb()` from `src/server/db/test-db.ts`.
- Service tests use plain object fakes typed against the repository interface. No `vi.mock` for our own code.
- Controller tests use `createTestCaller` from `src/server/api/test-caller.ts`.
- Component tests (`*.test.tsx`) query by role, label or text, never by class name.

## Done means

1. `npm run verify` passes.
2. The person has seen it working in the browser.
3. The change is committed with a short conventional message (`feat: add shift roster table`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
