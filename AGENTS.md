# Working agreement

Product and architecture live in `docs/spec.md`, and visual design in `docs/design.md`. This file says how we work. If a task card and the spec disagree, stop and report it.

## Roles

Roles are not tied to a model or tool. Whoever fills a role follows its rules.

| Role | Does | Does not |
| --- | --- | --- |
| Coordinator | Decides architecture and scalability with the owner, writes task cards, delegates them, reviews diffs, keeps the spec up to date | Merge, change scope alone, or write the code of a card, except when it is stuck |
| Executor | Implements one card at a time and reports | Decide architecture, add dependencies, touch files outside the card |
| Owner | Decides scope, tests on the phone, approves and merges. Can also launch the executor | |

**Which one are you?** If your session started with a task card (`docs/tasks/T-XX.md`), or with a part of one, you are the executor. You are the coordinator only if the owner says so.

## The loop

1. The coordinator writes `docs/tasks/T-XX.md`.
2. The coordinator delegates it to the local model, as described in "Delegating to the local model". The owner can instead start a **new** executor session: `Do docs/tasks/T-XX.md. Follow AGENTS.md.`
3. The executor works on its branch, runs `pnpm check`, commits and fills in the Report section of the card. Then it pushes the branch and opens a pull request to `main`, with `.github/pull_request_template.md` filled in.
4. The coordinator reviews the card, the report and `git diff main...HEAD`, not the whole repo. Result: approved, or a short list of fixes added to the card.
5. The owner tests the "Check by hand" steps and does a squash merge.

**If it gets stuck:** after two failed attempts on the same problem, the executor stops and reports. The coordinator then splits the task, clarifies the card or does it.

## Task card

Small enough for a model with limited context: one concern, at most 5 files to read, around 200 changed lines without counting tests. If it does not fit, split it.

```md
# T-XX: <title>
Branch: <type>/<milestone>-<description>

## Goal
One or two sentences.

## Read first
Up to 5 paths, plus the spec sections that apply.

## Change
Files to create or edit, with signatures or types when they matter.

## Done when
- [ ] Observable behavior
- [ ] Test cases with their expected values written here
- [ ] `pnpm check` passes

## Not in this task
What to leave alone.

## Check by hand
Steps for the owner.

## Report (executor)
What changed, `pnpm check` output summary, doubts, anything left out.
```

Expected values for calculations come from the card. The executor never changes an expected value to make a test pass.

## Rules for the executor

- Do only what the card asks. Note other problems in the report; do not fix them.
- Look at a similar existing file before writing a new one, and follow its pattern.
- Check the installed version of a library in `node_modules` before using an API you are not sure about.
- TypeScript strict: no `any`, no `@ts-ignore`, no disabled lint rules or skipped tests.
- Calculations go in `packages/core`. Components never access Dexie directly; they use repositories.
- `dexie` and `dexie-react-hooks` are imported only inside `apps/web/src/db/`, which exports its own hooks over the repositories, such as `usePreferences()` and `useExercises()`. Screens and components use those hooks, never `useLiveQuery`.
- UI text goes in `apps/web/src/strings.es.ts`, in Spanish.
- Few comments, only to document. Code, commits and docs in English.
- Test data is invented. Never use real body or workout data.
- If something is missing or unclear, stop and ask in the report. Do not guess or fake it.

## Delegating to the local model

The local model does the heavy work: code, tests, repetitive refactors and log summaries. The coordinator decides, delegates and reviews. The tool is Orca orchestration: `orca orchestration worker-start --worktree current --agent opencode --spec "<task>"`. Read `orca skills get orchestration` first.

- Delegate a card in parts of a few files each, one worker at a time, because all of them share the worktree.
- If a worker is no longer needed or takes too long, stop it with `orca orchestration worker-stop --dispatch <id>` and check that it stopped. That closes the process, but a worker stopped while it waits for approval leaves its OpenCode session suspended, and the session can resume later and change files. Delete that session with `opencode session delete <id>`, only if the coordinator started it.
- Check `git status` before and after each delegation. Any change that was not asked for is reviewed or discarded.
- The coordinator creates the branch, with the card as its first commit, and runs `pnpm check` and `pnpm e2e` after each part.
- When the review passes, the coordinator gives the local model the results, and the local model fills in the report, commits, pushes and opens the pull request. It never commits code that was not reviewed. The coordinator then checks the commits, the pull request and the CI.
- The local model never merges, force-pushes or pushes to `main`. Those requests are always rejected.
- The local model does not see the conversation. Put paths, signatures and expected values in the task, or point it to the card.
- After each delegation, read `git diff` and run the tests that cover the change. Do not rely on its summary.
- Send fixes back to the local model with the exact error. After two failed attempts on the same problem, the coordinator fixes it and says so in the report.
- `opencode.json` makes `delegate` the default agent in this repo. It can edit files, and it runs only `pnpm test`, `pnpm lint` and `orca orchestration send`, which sends its report, without asking. The agent itself is in the owner's `~/.config/opencode/agent/delegate.md`.
- Any other command asks in the worker's terminal and waits there, also `git`, `gh` and the rest of `orca`. Rejecting a request ends the turn of the worker. The session that delegated decides. Anything that adds or changes a dependency goes to the owner.
- A plugin that rewrites commands, such as caveman, changes the text that the rules compare. The rules for the rewritten commands have paths of one computer, so they go in `.opencode/opencode.json`, which is not committed.
- Do not use `--auto` in OpenCode: it approves those commands without asking.

## Git

- Branch from `main`: `<type>/<milestone>-<description>`, for example `feat/m1-rest-timer`.
- Small commits, Conventional Commits.
- The pull request title is a Conventional Commit, for example `feat: add rest timer`. The squash merge uses it as the commit message.
- Open it with `gh pr create --base main --title "<title>" --body-file <file>`, and keep that file outside the repo. If `gh` is missing or not signed in, push the branch, give the filled template to the owner and stop. Do not install anything.
- Tick a checklist item only if it is true. If one is not, leave it empty and explain why under "Reviewer notes". Doubts for the owner or the coordinator also go there.
- Commits use the owner's git identity. No co-author trailers, "Generated with" lines or session links.
- Only the owner merges to `main`. No force-push.

## Ask the owner first

New dependency, architecture or data model change, deleting files outside the card, secrets, CI settings, or anything that costs money.

## Commands

| Command | Does |
| --- | --- |
| `pnpm dev` | Runs the web app |
| `pnpm check` | Lint, types, unit tests and build. Must pass before every commit |
| `pnpm e2e` | Playwright tests on the built app. Needs Chrome. Not part of the CI until T-13 |
