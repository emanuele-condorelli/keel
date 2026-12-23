# Examples

These are **made up** to show the intended behaviour. They are not recordings of real sessions.

## 1. A new project: the books in the block of flats

> **You:** I want a way to know who has borrowed the books on our building's shelf.
>
> **Claude:** Shall I use keel? It keeps one file with nine pillars, has you approve the plan, builds one slice at a time and calls it done only with evidence.
>
> **You:** Yes.
>
> **Claude:** Who records a loan: each neighbour, or one person?
>
> **You:** Each neighbour.
>
> *(more questions, one at a time)*
>
> **Claude:** I wrote `PROJECT.md`. Plan: slice 1, a shared sheet with the books and the loans. Slice 2, a form to record a loan. Slice 3, the list of books out for more than a month. One thing to decide: the sheet will hold your neighbours' names (pillar 4). Waiting for your ok.

Claude stops here: no ok, no building.

## 2. The next day: shifts at the dog shelter

The folder already has a marked `PROJECT.md`.

> **You:** Let's carry on.
>
> **Claude:** From `PROJECT.md`: open slice "shift calendar", next step "highlight uncovered shifts". I'll pick it up there.
>
> **You:** Let's also message the volunteers when a shift is uncovered.
>
> **Claude:** There is already an open slice, so I'm writing that under "Later". Note that a messaging service may cost money and needs an account in your name, so I'll ask before choosing one.

## 3. Closing a slice: renaming photos

> **Claude:** Slice 2 (rename photos by date). Checks:
>
> 1. Tests: **pass** (`node --test`, 4 of 4).
> 2. "Done when" (10 test photos renamed): **pass**, before and after list below.
> 3. Claims with a source: **pass** (the only one, "the date comes from the photo's data", points to the function that reads it).
> 4. `PROJECT.md` updated: **pass** ("Open slice: none. Next step: slice 3").
> 5. No duplicated text: **pass** (searched "rename by date": it appears only in pillar 9).
> 6. No password or key in the files: **pass** (searched "password", "token", "key": no results).
>
> Not verified: photos with no capture date, I had none to try.
>
> Next step: slice 3, undo the last rename. I'll commit only if you ask.
