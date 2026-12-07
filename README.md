# Zero to One starter

Pick a problem you know well. Build a working prototype of the fix on your own laptop, with Codex doing the typing and you making the calls.

This repo is a small full-stack web app that runs locally. Nothing deploys and nothing connects to company systems. Use made-up data only.

## Before you start

You need:

- **Node.js 20.19 or newer** (22 or 24 LTS recommended). Check with `node -v`.
- **Git**. Check with `git --version`.
- **Codex** (the CLI, the IDE extension or the Codex app), signed in. Check with `codex --version`.

No Docker, no database install, no cloud account. The database runs inside the app.

## 1. Get it running (5 minutes)

```bash
git clone https://github.com/V2-Digital/zero-to-one-starter.git
cd zero-to-one-starter
npm install
npm run dev
```

Open http://localhost:3000. Add a note, refresh the page. If the note is still there, everything works.

Leave `npm run dev` running in this terminal for the whole session.

## 2. Start Codex (in a second terminal)

```bash
cd zero-to-one-starter
codex
```

Say yes when it asks to trust the folder. Keep the default **Auto** permissions.

## 3. Build

Type one of these into Codex:

| You have... | Type |
|---|---|
| No idea yet | `$problem-discovery` |
| An idea | `$zero-to-one` then describe it in a sentence or two |

`$problem-discovery` interviews you about your work for about 10 minutes and writes `docs/problem.md`.

`$zero-to-one` takes you through five steps, and checks with you after each one:

1. **Brainstorm**: a few quick questions, then a one-page spec (`docs/spec.md`)
2. **Plan**: 2 to 4 small slices (`docs/plan.md`)
3. **Build**: one slice at a time. You look at it in the browser before it moves on
4. **Validate**: tests, a build, and a walk through your demo
5. **Commit**: each slice is saved in git, so you can always go back

Ideas that fit well: a checker that flags records breaking a rule, a triage board, a tracker that replaces a spreadsheet, a form that replaces an email chain, a dashboard over a report you build by hand.

## Rules for today

- **Made-up data only.** No real customer names, personal information, contract values or anything commercially sensitive.
- **Stay in Auto permissions.** Read what Codex asks before you press `y`. Never use Full Access on a company laptop.
- **Read the plan before you approve it.** That's your moment to steer.
- **Copy the exact error** into Codex when something breaks. Don't describe it.

## Codex cheat sheet

| Do this | To |
|---|---|
| `$` | pick a skill |
| `@` | point at a file |
| `!` | run a shell command yourself, such as `!git log --oneline` |
| Esc | interrupt Codex and redirect it |
| `/status` | see how full the context is |
| `/compact` | free up context in a long session |
| `/new` | start fresh. When it asks where to run, pick **Use current Git worktree**. Your files and `docs/` stay, and `$zero-to-one` picks up where it left off |
| `/review` | ask Codex to review your changes |

## When something goes wrong

| Problem | Fix |
|---|---|
| Windows: `npm` "running scripts is disabled on this system" | Use Command Prompt instead of PowerShell, or run `Set-ExecutionPolicy -Scope Process Bypass` in that PowerShell window |
| `npm install` fails to download | Your network may need the company npm registry or proxy. Ask a facilitator |
| "already open in another process" | A second `npm run dev` is running. Close the other terminal or stop it with Ctrl+C |
| Port 3000 in use | Something else is on 3000. Stop it, or open the port `npm run dev` prints |
| Page shows an old version | Stop `npm run dev` with Ctrl+C and start it again |
| Database is in a mess | Stop `npm run dev`, run `npm run db:reset`, start `npm run dev` again |
| Codex went the wrong way | Esc, then tell it what you want instead. Or `!git restore .` to undo uncommitted changes |

## What's inside

Next.js 16 and React 19, tRPC, Drizzle ORM on PGlite (real Postgres that runs inside Node and saves to `.data/`), Tailwind and shadcn/ui, Vitest and Biome. `AGENTS.md` tells Codex how the code is laid out. The notes feature on the home page is a complete example for Codex to copy.

| Command | Does |
|---|---|
| `npm run dev` | runs the app at http://localhost:3000 |
| `npm run verify` | lint, typecheck and tests |
| `npm run build` | production build |
| `npm run db:reset` | deletes the local database |

## After today

Your prototype is a git branch on your laptop. To take an idea further, the path is the one from Session 1: a prototype proves the idea, then it moves onto the governed path (design review, Cyber, real data, release) with your team.
