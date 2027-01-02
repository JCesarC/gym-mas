# GymMás: Spec

Status: v8 (2026-12-31). Version 7 approved on 2026-12-31. Version 8 adds the plan of M1, and the merge of its pull request approves it
Project name: GymMás. Repo: `gym-mas`. Packages: `@gymmas/*` (no accent in code, packages or URLs)

This file is the source of truth for product and architecture. Who does what, and how tasks move, is in `AGENTS.md`. The design of the routine generator is in `docs/routine-generator.md`.

## 1. Goal

An installable web app to log workouts and body weight, and to see progress. It must work with no signal inside the gym.

What sets it apart is the **routine generator** (M7): it builds a program from the goal, time, equipment and experience of the user, with rules based on scientific studies, and explains each decision.

The complete product also has three ways to get help with training, all part of this spec:

- **Claude through MCP** (M4): Claude reads the data and proposes routines.
- **AI inside the app** (M5): the same help for people who do not use Claude.
- **A coach** (M6): the client invites a coach, who follows progress and assigns routines.

First user: the owner. Clients come first and coaches second, but both are users of the product.

**It succeeds if** the owner logs every session for 4 weeks in the app without falling back to notes or chat.

### Out of scope

Food log, meal plans, direct links with wearables, social features, WhatsApp, payments, gym administration. Native apps are also out, except the Android version of M9.

## 2. Principles

1. **Local first.** Every write goes to the phone first. The network is never needed to train.
2. **Code calculates, AI explains.** No number shown to the user comes from a language model.
3. **Fast with one hand.** Repeating the previous set takes one tap; changing weight or reps, three at most.
4. **Others propose, the client approves.** Routines from Claude, the in-app AI or a coach arrive as drafts. The client activates them.
5. **Private by default.** Body and training data is health data and belongs to the client. Real data never goes into the repo, tests or logs.
6. **Show the evidence.** Every rule of the generator says if its evidence is strong, weak, or if it is our own decision. The app never promises results.

## 3. Stack

| Piece | Decision | Why |
| --- | --- | --- |
| Repo | pnpm workspaces: `apps/web`, `apps/api` (from M3), `packages/core` | Shared types and calculations |
| Web | React, Vite, TypeScript strict, React Router, Tailwind | Every screen is private and offline, so server rendering adds nothing |
| Offline | `vite-plugin-pwa` for the app shell, Dexie over IndexedDB for data | One code base for phone and desktop |
| Validation | Zod schemas in `packages/core` | Same rules in web, API and MCP |
| Charts | Recharts | Enough for simple lines and bars |
| API (M3) | NestJS, PostgreSQL, Drizzle | Same language as the web, so the API and MCP reuse the schemas and calculations in `packages/core` |
| MCP (M4) | `@modelcontextprotocol/server` (SDK v2), Streamable HTTP | Do not use the v1 package `@modelcontextprotocol/sdk` |
| In-app AI (M5) | Provider interface in `apps/api`; first candidate Claude Haiku 5.5, final choice by evals | Cheap per use and replaceable |
| Tests | Vitest, plus Playwright for the offline flow | |
| Hosting | Cloudflare Workers, static files only, for the web; API host decided at the start of M3 | Free, deploys from GitHub without a token in the repo, and gives each pull request its own address. The data belongs to the address, so changing it later means export and import |

Versions are pinned in T-01 and only change through a dedicated task.
Code, commits and docs in English. The UI is in Spanish, with all text in `apps/web/src/strings.es.ts`.

## 4. Data model

Every entity has `id` (UUID created on the device), `createdAt`, `updatedAt` and `deletedAt` (soft delete). This makes sync possible later without migrating IDs.

| Entity | Fields |
| --- | --- |
| Exercise | `name`, `kind` (`strength`, `cardio`), `muscleGroup` (the main one), `secondaryMuscles[]` (M2), `pattern?` (M2), `gear[]` (M2), `equipment`, `loadMode` (`total`, `per_side`, `bodyweight`), `unit?` (`kg`, `lb`; empty means the general setting) |
| Routine | `name`, `position`, `status` (`draft`, `active`), `source` (`self`, `claude`, `app_ai`, `coach`, `generator`), `programId?` (M7), `items[]`: `exerciseId`, `targetSets`, `repMin`, `repMax`, `restSec`, `targetMinutes` (cardio) |
| Workout | `routineId?`, `startedAt`, `finishedAt?`, `notes?` |
| WorkoutSet | `workoutId`, `exerciseId`, `position`, `type` (`warmup`, `work`), `weight?`, `unit?`, `reps?`, `effort?` (1 to 10), `durationSec?`, `distanceM?`, `completedAt` |
| BodyMetric | `measuredAt`, `weight?`, `unit?`, `waistCm?`, `notes?` |
| Preferences | `bodyWeightUnit` (`kg`, `lb`), `exerciseUnit` (`kg`, `lb`) |
| Profile (M7) | `goal` (`fat_loss`, `muscle_gain`, `recomposition`, `health`), `experience` (`new`, `intermediate`, `advanced`), `daysPerWeek`, `minutesPerSession`, `equipment[]`, `gear[]`, `excludedExerciseIds[]`, `excludedPatterns[]`, `birthYear`, `sex` (`male`, `female`), `heightCm`, `dailyActivity` (`low`, `medium`, `high`), `clearedAt?`, `noDailyTargets` |
| Program (M7) | `status` (`draft`, `active`, `ended`), `startedAt?`, `endedAt?`, `profile` (a copy), `rulesVersion`, `decisions[]`: `ruleId`, `values`; `cardioMinutes` |
| NutritionTarget (M8) | `startsOn`, `kcal`, `proteinG`, `decisions[]` |
| WeeklyCheck (M8) | `weekStart`, `metTargets` (`yes`, `partly`, `no`), `ignored[]`: `ruleId` |
| CoachLink (M6) | `coachId`, `clientId`, `permissions[]` (`view_progress`, `assign_routines`), `grantedAt`, `revokedAt?` |

Rules:

- Timestamps are ISO 8601 strings in UTC. `deletedAt` is `null` while the row is alive.
- `muscleGroup` is one of `chest`, `back`, `shoulders`, `biceps`, `triceps`, `quads`, `hamstrings`, `glutes`, `calves`, `core`, `full_body`, `cardio`, `other`.
- `pattern` is one of `squat`, `hinge`, `horizontal_push`, `horizontal_pull`, `vertical_push`, `vertical_pull`, `isolation`, `core`, `cardio`. The generator does not use an exercise without it.
- `gear` is what an exercise needs besides its equipment: `bench`, `pull_up_bar`, `dip_bars`.
- `equipment` is one of `barbell`, `dumbbell`, `machine`, `cable`, `smith`, `bodyweight`, `kettlebell`, `band`, `cardio_machine`, `other`.
- `status` and `source` exist from M1, although M1 only uses `active` and `self`. From M3 on, every server row has a `userId`. M4 to M6 build on these without changing existing data.
- Body weight and exercise weight have separate unit settings, for example body weight in kg and machines in lb.
- Each exercise can override the general unit, because one gym can mix machines in lb and plates in kg. The unit can also be switched while logging a set.
- Every weight, body or exercise, is stored as typed, with its unit. Calculations convert to kg internally (1 lb = 0.45359237 kg).
- Results and charts are shown in the unit chosen for that exercise, or for body weight. Converted values are rounded to one decimal and marked; a value shown in its own unit appears exactly as typed.
- Changing a setting only changes what is shown and the default for new entries. It never rewrites saved data.
- `per_side` means the weight of one dumbbell or one side.
- Deleting an exercise only sets `deletedAt`: it leaves the list and can no longer be picked. The app asks first, and names the routines that use it. Those routines and past workouts keep it and show its name.
- `bodyweight` stores only added weight. It counts for sets and reps, not for volume or estimated max.
- At most one workout has no `finishedAt`: the active one.
- At most one program is `active`.
- `Preferences` is a normal entity with a single row, so it syncs like the rest.
- The `Preferences` row and the preloaded exercises have fixed ids, equal on every device, so sync does not duplicate them. That is why the key of every server row is `userId` plus `id`.

## 5. Calculations

Pure functions in `packages/core`, no I/O. Only `work` sets count. Weeks start on Monday, in the device time zone.

| Metric | Definition |
| --- | --- |
| Volume | Sum of kg × reps; `per_side` counts double |
| Estimated 1RM | Epley: kg × (1 + reps / 30), for sets of 2 to 12 reps. One rep returns the weight itself; above 12 reps returns nothing |
| Records | Heaviest weight and best estimated 1RM per exercise |
| Weekly sets | Work sets per muscle group: 1 for the main muscle, 0.5 for each secondary muscle |
| Attendance | Finished workouts per week |
| Weight trend | Average of the last 7 days, with 3 or more entries |
| Weight projection | Linear fit over the last 28 days, extended 4 weeks and shown as a range (line ± 2 standard deviations of the residuals). Needs 8 or more entries spanning at least 14 days; otherwise show "not enough data" |
| Next weight | Up by one step of 2.5 kg or 5 lb, or down by one or more, in the unit of that exercise, with the rules `add-weight` and `lower-weight` of `docs/routine-generator.md`, section 7. It is a suggestion and is never applied automatically |

Example: 60 kg × 10 reps gives an estimated 1RM of 80 kg.

## 6. Screens

| Screen | Must do |
| --- | --- |
| Today | Suggest the next session of the active program (M7) or, without one, the routine not done for the longest time; start any routine or an empty workout; resume the active one; last workouts |
| Active workout | Show last session's sets, prefill weight and reps, complete a set in one tap, edit any set, go to any exercise of the routine without leaving the screen, add or skip exercises, rest timer, finish |
| History | List by date; open, edit or delete a workout |
| Routines | Create, edit, reorder, duplicate, delete |
| Exercises | Search, filter by muscle group and equipment, create, edit, delete; show the last weight used; 42 common exercises preloaded in Spanish |
| Progress (M2) | Charts for one exercise, weekly sets, attendance, body weight |
| Program (M7) | Answer the profile, see the proposed program with the reason for each decision, change exercises, activate it; weekly review and daily targets (M8) |
| Settings | Appearance (automatic, light, dark), unit for body weight, unit for exercises, export, import, app version |

Details that matter in the gym:

- Closing or killing the app never loses the active workout. Sets are saved in the database when they are completed. What is not a set yet (the exercise on screen, the values being typed, the added exercises and the end of the rest) is kept in `localStorage`, belongs to the device, and is not exported or synced.
- Importing never deletes: for the same `id`, the row with the latest `updatedAt` stays. It is not possible during an active workout.
- Effort is asked as how many more reps the user could do, and it is optional.
- Touch targets are 48 px or larger. The screen stays on during a workout where the browser allows it.
- The rest timer is computed from timestamps, so it is still right after locking the phone. The alert is only guaranteed while the app is open.
- A new app version never reloads the page during an active workout; it asks first.
- Appearance follows the phone unless the user chooses otherwise. The choice belongs to each device: it is kept in `localStorage`, not in `Preferences`, and does not sync.
- On wide screens the navigation is a side menu, and lists, forms and settings use two columns. Lists with detail and charts side by side come in M2 and M3, because until sync exists the data stays on one device.

## 7. Milestones

Each milestone ends when the owner confirms its acceptance criteria on the phone.

The numbers only identify them. The order is M1, M2, M7, M8, M3, M4, M5, M6, M9. The scientific review of M7 is documentation, so it can start during M1.

### M1: Usable at the gym (no server)

- A full real session is logged in airplane mode, with no lost sets.
- Killing the app mid-workout and reopening it restores the exact state.
- The app is installed on the phone from an HTTPS URL and opens offline.
- Export and import JSON restores everything on a clean browser.
- Switching any unit from kg to lb and back leaves every saved weight unchanged.

Until M3 the only copy of the data is on the phone. The app requests persistent storage and reminds the user to export once a week. Older workouts can be loaded through the same JSON format.

### M2: Progress

- Every metric in section 5 matches the hand-calculated cases in its task card.
- Body weight can be logged in under 10 seconds.
- Screens with too little data say so instead of drawing a misleading chart.
- Every preloaded exercise has its secondary muscles and gear, and its pattern if the generator can use it. Data from M1 keeps working.

### M3: Backup and sync

- API with one pre-created account, session cookie and no public sign-up. Every row has a `userId`, and every query filters by it.
- Changes go to a local outbox, then to the server in batches. Upserts by `id`, so retries never duplicate.
- The latest `updatedAt` wins. The server gives each change a growing `rev`, and devices pull everything after the last `rev` they saw.
- A session logged offline on the phone appears on the desktop after reconnecting. Sending the same batch twice changes nothing.

### M4: Claude through MCP

- Read tools: `list_workouts`, `get_exercise_history`, `get_progress_summary`, `get_body_trend`, `list_routines`.
- One write tool: `propose_routine`. It creates a draft that the owner approves or discards in the app.
- Tools live in a shared layer in `apps/api`, so M5 reuses them.
- Numbers come from `packages/core`, the same code the app uses.
- Auth: private bearer token in the `Authorization` header. Confirm at the start of M4 that the custom connector offers request headers; if not, use OAuth.
- Done when Claude answers "how did my bench press go this month?" with the same numbers as the Progress screen, and requests without a valid token get a 401.

### M5: AI inside the app

- The user can ask about their own data, and ask for a routine or a change to one. New programs come from the generator of M7: the AI helps to complete the profile and explains the result.
- It uses the same tools as MCP. Routines come back as structured output, are validated with Zod and saved as drafts.
- The API key stays on the server. There is a monthly limit per user, and the cost of each call is recorded.
- Before first use, the app says which provider processes the data and asks for consent. Without consent, the rest of the app works the same.
- Pain, injury or diet questions get a referral to a professional, not a plan. The AI can explain the daily targets of M8, but not change them.
- Evals run before changing the prompt or the model. Every number in an answer exists in the tool results, routines only use the user's equipment, and limitations are respected.
- Done when the evals pass the thresholds set at the start of M5 and the owner has used it for a real routine change.

### M6: Coach

- Accounts for more people, by invitation. The client invites the coach with a link and chooses the permissions.
- The coach sees a list of clients with last session, attendance and progress, and can assign a routine, which arrives as a draft.
- The client can revoke access at any time, and it takes effect on the coach's next request.
- Permissions are enforced in the API and with PostgreSQL row-level security.
- Before opening accounts to others: privacy notice, express written consent for health data, data export and account deletion. MCP moves to OAuth.
- Done when a real coach assigns a routine to the owner and follows it for 2 weeks, and tests show that a coach without permission, or with revoked permission, gets nothing.

### M7: Routine generator

- `docs/evidence.md` answers the 12 questions of the design, and the owner has approved the value and the level of each rule.
- The owner completes the profile and gets a program in under 3 minutes, in airplane mode.
- The program fits the days, minutes and equipment of the profile. If it cannot meet a target, it says what is missing.
- Every decision shows its reason, its source and its level.
- The 1,080 combinations and the 6 written cases of the design pass.
- A person who needs clearance does not get a program before confirming it, and never gets daily targets.
- Done when the owner has trained one full week with a generated program.

### M8: Daily targets and weekly review

- Calories and protein match the hand-calculated cases of their task cards, and never pass the safety limits of the design.
- The weekly review suggests changes, and none is applied without the user.
- Done when the owner has used it for 4 weeks, with 3 weights and one waist measure each week.

### M9: Health Connect

- An Android version of the same app, installed on the owner's phone, with the data of the web app.
- It reads what the owner allows: nutrition, weight and cardio. Without permission, the rest of the app works the same.
- Exercise is never counted twice in the daily energy.
- Starts only after checking that Fitia writes nutrition to Health Connect. If it does not, the owner decides if weight and cardio are enough.

M5 and M6 get a short design note before their task cards, using what was learned in M1 to M4.

## 8. M1 tasks

One task, one branch. In the order of the table unless "Needs" says otherwise; the numbers only identify tasks.

| ID | Task | Needs |
| --- | --- | --- |
| T-01 | Workspace, strict TypeScript, lint, format, Vitest, `pnpm check`, CI | None |
| T-02 | `packages/core`: Zod schemas, types, unit conversion | T-01 |
| T-15 | Pull request template, opened by the executor | T-02 |
| T-03 | Dexie database and repositories | T-02, T-15 |
| T-16 | Preloaded exercises | T-03 |
| T-04 | App layout, navigation, `strings.es.ts` | T-01 |
| T-17 | Theme, font and navigation style | T-04 |
| T-18 | Base components | T-17 |
| T-19 | Settings screen: appearance and units | T-03, T-18 |
| T-21 | Playwright setup, for checking each screen | T-19 |
| T-05 | Exercises: list, search, filters and last weight | T-16, T-19 |
| T-22 | Exercises: create, edit and delete | T-05 |
| T-20 | Wide screens: side menu and two columns | T-22 |
| T-06 | Routines: list, create and edit with their exercises | T-20 |
| T-23 | Routines: reorder them and their exercises, duplicate and delete | T-06 |
| T-14 | HTTPS deploy, with an address for each pull request | None |
| T-07 | Workout: start, resume and finish | T-06 |
| T-24 | Today: suggested routine | T-07 |
| T-08 | Workout: what comes next, prefill and state | T-07 |
| T-25 | Controls to log a set | T-08 |
| T-31 | Active workout: log sets | T-25 |
| T-28 | Active workout: add exercises | T-31 |
| T-26 | Barbell | T-24, T-31 |
| T-27 | Edit or delete a set | T-31 |
| T-09 | Rest timer and screen wake lock | T-26 |
| T-10 | History: list, detail, edit, delete; last workouts in Today | T-27 |
| T-11 | Export and import JSON | T-08 |
| T-29 | Weekly export reminder | T-10, T-11 |
| T-12 | Install and open offline | T-14, T-31 |
| T-30 | New version notice, app version, persistent storage | T-12 |
| T-13 | Playwright: full workout offline, in the CI | T-09, T-10, T-28, T-29, T-30 |

T-01 is done by the coordinator, because it sets the versions and patterns that every other task copies. T-14 is done by the owner.

## 9. Open decisions

| Decision | Default if nobody objects | Needed by |
| --- | --- | --- |
| Starting units | kg for both, changeable in Settings and per exercise | T-03 |
| API and database host | Compared on cost and effort, including AWS | M3 |
| Plugin for Health Connect | Compare `@capgo/capacitor-health` and `@capacitor/health-fitness` | M9 |
| Order of M5 and M6 | AI first; swap them if a coach is ready to try it | End of M4 |
