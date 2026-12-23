# keel

## What it does

It runs a project through one file, `PROJECT.md`: what the project is for, what was decided, where it stands and what comes next. Nothing is built until you approve the plan, and nothing is called done without evidence.

## When to reach for it

| Situation | What happens |
|---|---|
| You start a new project | Claude offers the skill and uses it only if you say yes |
| The folder already has a marked `PROJECT.md` | Claude reads it and resumes from "Next step" |
| You want it now | Type `/keel:keel` |
| A question, or a change of a few minutes | Not used |

## The nine pillars

| # | Pillar |
|---|---|
| 1 | Goal and product |
| 2 | Design system and frontend |
| 3 | Backend and data |
| 4 | Security, privacy and legal |
| 5 | Quality and evidence |
| 6 | Operations and costs |
| 7 | Skills and agents |
| 8 | Marketing and sales |
| 9 | Status, decisions and plan |

A pillar you do not need is closed with "Not needed: reason".

## The loop

1. Understand: one question at a time.
2. Look for what already exists.
3. Write the plan in slices, then stop for your ok.
4. Build one slice.
5. Run the definition of done.
6. Deliver, update pillar 9, stop.

It also stops to ask before spending money, opening an account in your name, or doing anything that cannot be undone.

## It's working if

- You can open `PROJECT.md` and know in a minute where the project stands.
- There is never more than one open slice.
- Each finished slice comes with pass or fail lines and their evidence.
- Ideas you throw in mid-slice show up under "Later", not in the code.
- The list of what was not verified is written down.

## Where the agents fit

`architect` helps with step 3, `editor` with step 4, `test-runner`, `verifier` and `reviewer` with step 5. They are extras: the skill never requires them.
