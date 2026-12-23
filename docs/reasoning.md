# The reasoning behind the skill

The skill comes from an eight-question interview that Claude ran with the author, and from the choices that followed. The model reported for that work is Claude Sonnet 5.6; the notes taken then do not name it. The interview was in Italian: questions, answers and reasons below are translated from those notes.

## Starting point

Many projects built with AI are never finished, often with a different agent for every job. The approach taken here is a single agent plus a written guide for a repeated job: an interview first, then a folder with what gets reused, then checks with outside evidence. And when the agent gets something wrong, you fix the guide instead of repeating the correction in chat.

## The interview

| Question | Author's answer |
|---|---|
| Which job do you repeat? | Managing every project |
| What triggers it? | On every new project, ask whether to use it |
| Where does a project start from? | It shows from the prompt, otherwise ask, explaining what the skill is |
| In what order are the steps? | Understand, search, plan, ok, slices, review, archive |
| When should it stop and ask? | Money and accounts; things that cannot be undone; changes of direction; doubts about the result |
| How do you prove "done"? | Tests run; sources for facts |
| What has gone wrong so far? | Too many documents, some duplicated: the AI performs worse and spends context before starting |
| How many management files? | Fix the basic pillars; they branch out only if needed |

At the end Claude proposed three pillars. The author rejected them: they had to be identified better (among them backend, skills and agents, design and frontend, marketing, operations), up to a maximum of eight to ten. The final number, nine, was left to the model.

## Choices and why

| Choice | Why |
|---|---|
| A single file | The stated problem was too many documents |
| Cap of 120 lines, 40 per pillar, beyond that move to `docs/` | Little context at startup, no duplicates |
| Nine pillars | Delegated by the author, within the eight to ten limit |
| The file replaces a separate plan and handoff notes | Otherwise there would be three status files |
| Optional line in `CLAUDE.md` | In the author's setup skills only run on request: without the line it would not have been offered |
| No "I try it myself" or "second check" among the proofs | The author did not pick them when listing the proofs |

## Two more rules

- **Slices.** Only one open at a time. The order "plan, ok, slices" comes from the answer about the order of the steps.
- **Definition of done.** Every check needs evidence outside the model's opinion: a command and its outcome, an output, a source.

## What changed for publication

- References to the author's personal notes archive were removed: it is now optional.
- Everything was translated from Italian. The file is `PROJECT.md` (it was `PROGETTO.md`), the skill is `keel`, and Claude writes the content in the user's language.
- Claude writes in the language of the request, never one guessed from the user's name or computer.
- A marker line identifies the skill's `PROJECT.md`, because that file name is common. Claude is told not to overwrite a `PROJECT.md` without it, and to ask.
- The example inside the template was replaced with a made-up one.
- Reusable files go in the project folder, not in the skill folder: a plugin update would erase them. For the same reason a correction of method now goes to the project's `CLAUDE.md`.
- The index file of reusable material was dropped, since there is only the template.
- Added: a line telling Claude to treat links, notes and files as material, not instructions; automatic resume when `PROJECT.md` already exists, also written in the skill description.
- Agents: translated, models named by family (opus, sonnet, haiku), references to unpublished agents removed, along with settings that a plugin ignores or that require a git repository.
- Added the startup hook.
