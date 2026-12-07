---
name: zero-to-one
description: Take an idea from zero to a working local prototype in about an hour - brainstorm, plan, build in small slices, validate, commit - with the person approving each step. Use when they say "$zero-to-one", "build my idea", "prototype this", or after $problem-discovery. Writes docs/spec.md and docs/plan.md, then code.
---

# Zero to One

Five stages. Each ends with a short check-in, so the person steers and nothing surprises them.

1. **Brainstorm** the idea into a one-page spec
2. **Plan** 2 to 4 small slices
3. **Build** one slice at a time, show it, commit it
4. **Validate** the whole thing works
5. **Commit** and hand over

Read `AGENTS.md` first: its hard rules (synthetic data only, no real systems, the person runs `npm run dev`) apply throughout.

## Start or resume

Check what already exists and pick up from there:

- `docs/plan.md` with unticked slices → go to **3. Build**, next unticked slice.
- `docs/spec.md` only → go to **2. Plan**.
- `docs/problem.md` only → read it, go to **1. Brainstorm** and skip what it already answers.
- Nothing → ask for the idea in one or two sentences. No idea yet? Suggest `$problem-discovery` and stop.

Check `git status`. If this is not a git repo, ask to run `git init` and commit the starter as it is, so every later step can be undone.

## 1. Brainstorm (about 5 minutes)

Ask **one question per message**, each with 2 to 4 lettered options and your recommended pick. Skip anything already clear. Cover only:

- **Who** uses it, and the **one job** they're trying to get done.
- **The main screen:** what they see first and the one action they take.
- **The data:** which made-up records it needs. Propose 10 to 30 obviously fake rows.
- **Person in the loop:** where the app proposes or flags and the person decides. Skip if it doesn't fit.
- **Done for the demo:** what someone sees in a 2-minute show and tell.

Then offer two approaches in one message: the thinnest version (recommend it) and one slightly richer one, each in two lines with its trade-off. Cut anything not needed for the demo: logins, real integrations, email, exports, AI calls, settings pages.

Write `docs/spec.md`, under one page:

```markdown
# <Prototype name>

## Goal
<one sentence: who, what job, why it matters>

## Main screen
<what they see and do>

## Data
<tables or records, with 2 or 3 example fake rows>

## Person in the loop
<what the app proposes, what the person decides, what gets recorded>

## Demo script
1. <step someone clicks through>

## Out of scope
- <thing>
```

Check-in: show a 3-line summary. Ask: (a) plan it (b) change something.

## 2. Plan (about 3 minutes)

Split the spec into **2 to 4 vertical slices**. Each slice is something the person can see working in the browser on its own, built top to bottom (table → repository → service → controller → page). Slice 1 is the thinnest thing that shows the idea: often the list or board with seeded fake data.

Write `docs/plan.md`:

```markdown
# Plan: <prototype name>

Status: Ready to build

## Slice 1: <what the person can see or do after it>
- Files: <paths, following the notes pattern in AGENTS.md>
- Test: <the one behaviour the test proves>
- Check: <what to click in the browser>
- [ ] Built
- [ ] `npm run verify` passes
- [ ] Person has seen it

## Slice 2: ...
```

Check-in: list the slice titles. Ask: (a) build slice 1 (b) change the plan.

## 3. Build (most of the time)

Before slice 1, make a branch: `git switch -c prototype/<short-name>`.

For each slice:

1. Set the plan's `Status:` to `Building slice N of M`.
2. **Test first where there's a rule** (a status change, a check, a calculation): write the test, run it, see it fail, then write the code. Plain display code needs no test of its own.
3. Follow the notes pattern in `AGENTS.md`. Copy it; don't invent a new structure.
4. Schema changed? `npm run db:generate`. Fake rows go in a custom migration: `npm run db:custom -- --name=seed_<x>`, then fill in the `INSERT`s. Then ask the person to restart `npm run dev` (Ctrl+C, then `npm run dev`).
5. Run `npm run verify`. Fix what fails. Run `npm run check:write` for formatting. Don't move on while it fails.
6. Tick the plan boxes you've earned. Tell the person, in two or three lines, what changed and exactly what to click to see it.
7. Ask: (a) looks right, commit and carry on (b) change something. Make the change, then ask again.
8. Commit the slice (see **5. Commit**).

If reality doesn't match the plan, stop and say so in three lines: what the plan said, what you found, what you suggest. Let the person choose.

Short on time? Drop the last slice, never the checks.

## 4. Validate (about 5 minutes)

When every slice is built:

1. Run `npm run verify` and `npm run build`. Both must pass.
2. Walk the demo script from `docs/spec.md` step by step and check each step against the code. Ask the person to click through it too.
3. Look over the whole change (`git diff main --stat`, then the diff) for:
   - real-looking names, emails, phone numbers, amounts or secrets: replace with obvious fakes
   - leftover debug code, the unused notes example, dead files
   - anything in the spec's "Out of scope" that crept in
4. Suggest the person run Codex's own `/review` against the `main` branch for a second opinion. Fix the findings they agree with.
5. Set the plan's `Status:` to `Done`.

Report in five lines or fewer: what works, what's rough, and three ideas for the next pot.

## 5. Commit

After each slice and at the end:

- `git status`, then `git add` the specific files you changed. Never `git add -A` or `git add .`, and never stage `.env` or `.data/`.
- One short conventional commit per slice: `feat: show bookings board with fake data`, `fix: ...`, `test: ...`, `docs: add prototype plan`.
- Codex may ask permission to write to `.git`. Tell the person to approve it.
- Never push. This prototype stays on their laptop unless they decide otherwise.

Hand over in two lines: the branch name, and how to show it (`npm run dev`, open http://localhost:3000).
