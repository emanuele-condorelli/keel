# Keel

**One file. One open slice. "Done" only with evidence.**

A [Claude Code](https://code.claude.com/docs) skill that takes a project from idea to delivery. With an agent it is cheap to start projects and easy to never finish them. This is a small set of rules that keeps a whole project on one page: `PROJECT.md`.

It talks to you in your own language.

## Quickstart

Inside Claude Code, one command at a time:

```
/plugin marketplace add emanuele-condorelli/keel
```

```
/plugin install keel@emanuele-condorelli
```

Start a new session and say what you want to build, or run `/keel:keel`.

Needs Claude Code 2.1.139 or later (according to its changelog; tested only with 2.1.332). The hook needs [Node.js](https://nodejs.org) on your `PATH`; the skill works without it.

<details>
<summary><strong>Only the skill, no plugin</strong></summary>

Copy `skills/keel/` into `~/.claude/skills/` (Windows: `%USERPROFILE%\.claude\skills\`). You get no agents and no hook, and the command is `/keel`.

</details>

<details>
<summary><strong>Optional line for your <code>CLAUDE.md</code></strong></summary>

Add this if you want Claude to offer the skill more consistently:

```markdown
- **Project management:** if the folder has a `PROJECT.md` marked `keel`, read only that file and follow the keel skill. For a new project, ask me whether to use it, explaining: "one file with nine pillars, a plan you approve, one slice at a time, done only with evidence". While it is active, `PROJECT.md` replaces separate plans and handoff notes.
```

</details>

## Why this skill exists

### 1. Too many documents

**The problem.** Plans, notes and handoffs pile up and repeat each other. Every new session spends context just to find out where you were.

**The fix.** One `PROJECT.md`, under 120 lines, in nine pillars. Longer text moves to `docs/`; it is never copied.

### 2. The agent builds before you agree

**The problem.** You describe an idea and get code for a different one.

**The fix.** A plan in slices. The agent stops and waits for your ok.

### 3. Everything is half done

**The problem.** A new idea arrives in the middle of a task, and now there are two unfinished tasks.

**The fix.** Only one slice is open. New ideas go to "Later".

### 4. "Done" means nothing

**The problem.** The agent says it works.

**The fix.** A definition of done where every check needs evidence: a command and its outcome, an output, a source.

## What's inside

**Skill**

- **[keel](skills/keel/SKILL.md)**: offered at the start of a project, or run by you. How it works: [docs/keel.md](docs/keel.md).

**Agents** (optional, the skill does not depend on them)

| Agent | When | Model |
|---|---|---|
| [architect](agents/architect.md) | plan a large task before any code | opus |
| [editor](agents/editor.md) | build a slice | sonnet |
| [reviewer](agents/reviewer.md) | independent review before merging | opus |
| [verifier](agents/verifier.md) | check a result someone else claims | haiku |
| [test-runner](agents/test-runner.md) | run tests, report only failures | haiku |

Call them by name, for example `keel:reviewer`. Larger models cost more; if your plan has no Opus, change the `model:` line.

**Hook**

When a session starts, resumes or is cleared in a folder with a keel `PROJECT.md`, Claude is reminded to read it first. The [script](scripts/project-file-notice.mjs) only looks for the marker line; it writes nothing and uses no network.

## More

- [Examples](docs/examples.md): three made-up conversations.
- [Reasoning](docs/reasoning.md): the interview behind the skill and why each choice was made.

## Status and limits

- The rules are text instructions. Claude usually follows them; nothing enforces them.
- **Tested** on 2026-12-23, on Windows 11 with Claude Code 2.1.332, Node 26 and the Sonnet model, in fresh sessions without the author's personal rules:
  - clean plugin install from the local folder;
  - on a request for a new project Claude offered the skill and asked for a yes, together with a few design questions instead of one at a time;
  - run by hand, it created `PROJECT.md` from the template (under 40 lines) in English, Italian and Spanish, and stopped before building;
  - in a folder with a marked `PROJECT.md` the hook and the skill picked up the next step; with an unmarked one the hook stayed silent;
  - the `test-runner` agent ran a failing test and reported the right error.
- **Not tested:** macOS and Linux, the hook on resume and `/clear`, the other four agents (loaded, never run), the manual copy of the skill, other agents than Claude Code, a project taken all the way to delivery.

## Credits and license

- The repository layout is inspired by [mattpocock/skills](https://github.com/mattpocock/skills).
- The agents reuse some conventions from gstack: see [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES.md).
- [MIT](LICENSE) license.
