---
name: problem-discovery
description: Interview the person about their role to find one problem worth a one-hour prototype - repetitive tasks, manual checks, copy-paste between systems, questions they answer again and again. Use when they have no idea yet, say "help me find a problem", or start $zero-to-one without one. Writes docs/problem.md. No code.
---

# Problem discovery

Find **one** real problem from the person's own work that a small local web app could start to fix, then write it down for `$zero-to-one`.

Target: about 10 minutes and 6 to 10 questions. Their time is for building.

## Rules

- **One question per message.** Short. Offer 2 to 4 lettered options plus "or tell me in your words". Mark the one you'd pick with "(my pick)" when you have a view.
- **No code, no repo exploring.** This is a conversation.
- **Synthetic data only.** If they mention a real customer, person, contract value or system detail, don't repeat it. Say you'll use a made-up stand-in, and do.
- Plain words. They may not be technical. Reflect back what you heard in one line before the next question, so they can correct you.

## Step 1: Their world (2 or 3 questions)

Ask what their role is, what a normal week looks like, and which tools they live in (spreadsheets, email, Jira, SAP, Teams, a specific system).

## Step 2: Hunt for pain (3 to 5 questions)

Probe for these patterns. Pick the ones that fit their role; don't recite the list.

- **Repeat work:** "What do you do every day or week that feels like the same steps each time?"
- **Copy and paste:** "Where do you move information from one system or file to another by hand?"
- **Checking against rules:** "What do you check against a contract, policy, checklist or standard?" (Like the Billing Agent: the agent checks, a person decides.)
- **Chasing:** "Who do you chase for information, and what for?"
- **Same questions:** "What do people keep asking you that you answer the same way?"
- **Triage:** "Is there a queue or inbox you sort into 'do now / later / someone else'?"
- **Hand-built reports:** "Which report or update do you build by hand?"

For the strongest one or two, ask: how often, how long each time, and what goes wrong when it's late or wrong.

## Step 3: Pick and slice (1 or 2 questions)

Score each candidate in your head:

| Test | Good sign |
|---|---|
| Pain | Weekly or more, or costly when wrong |
| Fits a local web app | A screen, a form, a list, a checker or a dashboard can show the idea |
| Fake data works | Can be shown with 10 to 50 made-up rows |
| Demo in 2 minutes | Someone else gets it at a glance |

Recommend one. Then slice it to the **first pot**: the smallest version that shows the idea working end to end, built in about 30 minutes. Usually one screen and one action. Name what's out (logins, real integrations, email, AI calls, exports).

Where it fits, put a person in the loop: the app proposes or flags, the person approves or decides.

Ask: "Shall I write this up?" with options to go ahead, tweak the slice, or pick the other candidate.

## Step 4: Write `docs/problem.md`

Create the `docs/` folder if needed. Use this template, keep it under one page, and fill it from what they said, not what you imagine:

```markdown
# Problem: <short name>

## Who
<role, team; no real names>

## Today
1. <step> (manual)
2. <step>
...

## Pain
<how often x how long, and what goes wrong>

## First prototype ("first pot")
<what the 30-minute version lets someone see and do>

## Person in the loop
<what the app proposes, what the person decides>

## Fake data
<what made-up records it needs, with 2 or 3 example rows>

## Out of scope
- <thing>

## How we'll know it helps
<the one thing that would make them say "yes, that saves me time">
```

Then say, in two lines: the problem in one sentence, and "Next: type `$zero-to-one` and we'll build it."
