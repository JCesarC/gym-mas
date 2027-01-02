# Routine generator: design

Status: approved on 2026-12-31. The values of sections 5 to 8 come from `docs/evidence.md`, and the merge of its pull request approves them

This file says how the generator works and why. `docs/spec.md` has the product, the data model and the milestones. If they disagree, the spec wins.

## 1. Why

Many apps log workouts or offer a standard plan. Some also generate and adjust routines, such as MacroFactor Workouts and RP Hypertrophy. In a quick search we found none that shows which study supports each decision, and how sure that evidence is.

GymMás will build a routine from the goal, time, equipment and experience of the user, and **explain every decision**.

The first user is the owner, and other people may use it later. The first goal to polish is body recomposition: lose fat and gain muscle at the same time.

**It succeeds if** the owner follows a generated program for 8 weeks with 80% attendance or more, the waist goes down, and the estimated 1RM of the compound exercises with weight stays or goes up.

## 2. Scope

| In | Out |
| --- | --- |
| Goals: fat loss, muscle gain, recomposition, general health | Strength or power as a goal, sports, rehabilitation |
| A program of 1 to 6 days a week, with its reasons | Supersets, drop sets and other techniques that the workout screen cannot log |
| Weekly suggestions to adjust the program | Changes that apply themselves |
| Daily targets for calories and protein | Food log, meal plans, fat and carbohydrate targets. Apps such as Fitia already do that |
| Link with Health Connect, last | Any link with Fitia itself: we found no public API |

**It fails if** it promises results, hides that a rule is our own decision, or gives a plan to somebody who should see a doctor first.

## 3. Approaches considered

| Decision | Options | Chosen by the owner |
| --- | --- | --- |
| How to generate | 1. Templates: simple, but it is the standard plan that we want to avoid. 2. Rules in steps: each step keeps its reason and can be tested. 3. Optimizer: handles rare cases, but we would invent the scores and it is hard to explain | Rules in steps |
| Nutrition | A. Training only. B. Daily targets, without a food log. C. Food log | B |
| Fitia | Now, later or never | Later, with an estimate from now |

A language model does not generate routines: the same data could give different results, and the spec says that code calculates.

## 4. Evidence

The scientific review is in `docs/evidence.md`: the sources, the answers and the level of each rule. It changed five values of this design, and lists them at the start.

### Levels

| Level | When | What the user sees |
| --- | --- | --- |
| `strong` | A position stand or a meta-analysis supports it, we read its results, limits and conclusion in the full text, and no source of the same quality contradicts it | "Evidencia fuerte" |
| `weak` | Few or small studies, only the abstract was available, or good sources disagree | "Evidencia débil" |
| `own` | No study answers it, or we chose a number inside a range | "Decisión nuestra" |

When good sources disagree, the rule is `weak`, its text says so, and we choose the option that asks for less time or fatigue. Example: the ACSM found no consistent benefit of training to failure, and Robinson 2024 found more muscle growth closer to failure.

### Questions for the review

| # | Question | First sources |
| --- | --- | --- |
| 1 | Weekly sets per muscle, by goal and experience | ACSM 2026, Pelland 2026, Currier 2023 |
| 2 | How to count secondary muscles | Pelland 2026 |
| 3 | Days per week and split | Ramos-Campo 2024, Pelland 2026 |
| 4 | Minimum that still works | Iversen 2021, Nuzzo 2024, Behm 2024 |
| 5 | Repetitions and load | Lopez 2021, ACSM 2026 |
| 6 | Effort | Robinson 2024, Halperin 2022, ACSM 2026 |
| 7 | Rest between sets | Singer 2024 |
| 8 | Free weights, machines, order and variety of exercises | Haugen 2023, ACSM 2026 |
| 9 | Progress, lighter weeks, breaks and when to change | Plotkin 2022, autoregulation 2022, deload 2024 |
| 10 | Cardio: how much, and if it slows muscle growth | WHO 2020, Schumann 2022, Jayedi 2024 |
| 11 | Energy, protein and realistic results | Murphy 2022, Morton 2018, Lopez 2022, Benito 2020 |
| 12 | Age, sex, and who needs a doctor first | Fragala 2019, Refalo 2025, Riebe 2015 |

We still have no source for injuries, the energy formula, or validation of a complete generator. The review looks for them. If it finds nothing, the rule is `own`.

Each answer has: the sources with DOI, who was studied, the finding, the level, the value for the rule, and if we read the full text or the abstract.

## 5. Profile

| Field | Values | Used for |
| --- | --- | --- |
| `goal` | `fat_loss`, `muscle_gain`, `recomposition`, `health` | Every step |
| `experience` | `new` (under 6 months of regular training), `intermediate` (6 months to 2 years), `advanced` (over 2 years) | Weekly sets |
| `daysPerWeek` | 1 to 6 | Split |
| `minutesPerSession` | 30, 45, 60, 75, 90 | How much fits |
| `equipment[]`, `gear[]` | The values of `Exercise.equipment` and `Exercise.gear`. Presets: full gym, dumbbells at home, body weight only | Exercises |
| `excludedExerciseIds[]`, `excludedPatterns[]` | What the user cannot or does not want to do | Exercises |
| `birthYear`, `sex` (`male`, `female`), `heightCm` | | Safety, and energy in M8 |
| `dailyActivity` | `low`, `medium`, `high`, without counting training | Energy in M8 |

Body weight comes from `BodyMetric`. Weight and height do not change the training: in Benito 2020 they did not explain muscle gain. They only matter for energy and protein.

### Safety

Before **each** new program, the app asks if the user has symptoms with exercise, a known heart, metabolic or kidney disease, an injury under treatment, a pregnancy, or a past or present eating disorder. The exact questions are in `docs/evidence.md`, answer 12. They are ours: the PAR-Q+ does not allow its use in an app without permission.

- One "yes": the app recommends to see a professional, and continues only when the user confirms that they have clearance for exercise. It also sets `noDailyTargets`: the app gives no calories and no protein, because clearance to exercise is not clearance for a diet.
- The app keeps `clearedAt` and `noDailyTargets`, never the answers.
- Under 18: no program and no targets. Only the year of birth is known, so the age is the current year − `birthYear` − 1.

## 6. How it builds a program

`generateProgram(profile, exercises, history, today)` is a pure function in `packages/core`. The same input always gives the same program. Each step adds its decisions, with the rule that it used.

### Step 1: weekly sets per muscle

Target for chest, back, shoulders, quads, hamstrings and glutes:

| Goal | `new` | `intermediate` | `advanced` |
| --- | --- | --- | --- |
| `muscle_gain` | 8 | 10 | 14 |
| `recomposition` | 8 | 10 | 12 |
| `fat_loss` | 6 | 8 | 10 |
| `health` | 4 | 6 | 6 |

Biceps, triceps, calves and core: 60% of that number, rounded up, and never under 4. With 1 day a week, every target is 4, and the app calls it a minimum.

A set counts 1 for the main muscle and 0.5 for each secondary muscle. A target is met from 1 set under it.

### Step 2: split

| Days | Sessions |
| --- | --- |
| 1 | Full body. The app says that 2 days are better |
| 2, 3 | Full body each day |
| 4 | Upper, lower, upper, lower |
| 5 | Upper, lower, push, pull, legs |
| 6 | Push, pull, legs, twice |

A muscle never gets more than 8 sets as the main muscle in one session. From 2 days and 45 minutes on, chest, back, shoulders, quads, hamstrings and glutes are trained twice a week or more. Sets as a secondary muscle count for this.

### Step 3: exercises that can be used

1. Keep the exercises that use the equipment and the gear of the user, are not excluded or deleted, and have a `pattern`.
2. Between two valid exercises, choose first the one that the user has logged, then the one that covers more of what is missing, then the order of the preloaded list.
3. The second session of the same type uses another exercise for each pattern, if there is one.

`Exercise.equipment` cannot say that pull-ups need a bar, so exercises and the profile also have `gear[]`: `bench`, `pull_up_bar`, `dip_bars`. The full gym preset has all of it. The two home presets ask. If no exercise trains a muscle, such as the back with body weight and no bar, the app says so and says what gear would solve it.

Exercises that are measured in seconds, such as the plank, have no `pattern`: a routine cannot store seconds as a target.

### Step 4: sets, repetitions, rest and effort

| | Compound | Isolation and core |
| --- | --- | --- |
| Sets per exercise | 2 to 4 | 2 to 4 |
| Repetitions | 6 to 10 | 10 to 15 |
| Rest | 120 s | 90 s |
| Effort | 8 of 10 | 8 of 10 |

Effort 8 fits the "Next weight" rule of the spec. The program does not give a starting weight: it uses the last one logged, or asks the user to find one that reaches the repetitions with effort 8.

### Step 5: fill the time

Minutes = 5 of warm-up + 1 per exercise + sets × (40 s + rest).

The program is filled in this order, and it stops when the targets are met or the time is over. What comes last is what a short session loses.

1. **Basic patterns** of the session, 2 sets each: `squat`, `hinge`, `horizontal_push`, `horizontal_pull`.
2. `vertical_push` and `vertical_pull`, 2 sets each.
3. More sets of those exercises, up to 4 each, for the muscle that is furthest from its target.
4. `isolation` and `core` exercises for the muscles that are still under their target. Calves and core can go in any session with free time.

If a target is not met, it tries again with short rests: 90 s for compound and 60 s for isolation. It keeps the version that misses fewer targets. If something is still missing, the app says what, and how many days or minutes would solve it.

Example: 4 compound exercises with 10 sets, and 3 isolation exercises with 6 sets. 5 + 7 + 10 × 160 / 60 + 6 × 130 / 60 = 51.7, shown as 52 minutes.

With 30 minutes, 4 basic patterns with 2 sets each and short rests take 26.3 minutes. Six patterns would take 43 with normal rests, so they do not fit.

### Step 6: cardio

Every goal: 150 minutes a week, moderate. Walking counts.

It goes at the end of the sessions that have 10 free minutes or more. The app shows the rest as a weekly goal outside the gym.

### Result

A `Program` with one draft routine for each session. The user sees it, can change exercises, and activates it. There is one active program at most. Activating another one ends the previous one and hides its routines; past workouts keep their names. Today suggests the next session of the active program, in order. The user's own routines are still there.

If an edit leaves a muscle under its target, the app says so and allows it.

```text
Recomposición · 4 días · 60 min

Día 1: Torso                                52 min
  Press de banca con barra    3 × 6-10    2 min
  ...

¿Por qué 10 series de pecho por semana?
  Con 10 o más se gana más músculo.
  ACSM 2026 · Evidencia fuerte
¿Por qué 150 minutos de cardio?
  Es lo que recomienda la OMS para la salud. Caminar cuenta.
  OMS 2020 · Evidencia fuerte
```

## 7. Weekly review

Once a week the app compares the plan with what was logged. Nothing changes alone.

| It sees | It suggests |
| --- | --- |
| Less than 70% attendance for 3 weeks | A program with the days that the user really trains |
| 8 weeks with the same program | Review the profile and generate again |
| The daily targets do not match the results (section 8) | New targets |

An accepted suggestion makes a new `Program` or a new `NutritionTarget`; the old one stays as history. An ignored one does not come back for 4 weeks.

"Next weight" stays in the workout screen, where it is useful.

### After the first week

The rules come from answer 9 of `docs/evidence.md`. All of them suggest, and the user decides. They also work when the user did not write the effort.

**Terms**

- **Step:** 2.5 kg or 5 lb. Weights are rounded to steps.
- **Weight:** the one that is logged. In `bodyweight` exercises, the last body weight plus the added weight.
- **Repetitions left:** 10 − `effort`.
- **Progress value:** the formula of the estimated 1RM, without its limit of 12 repetitions, for the best `work` set of a session. It only compares an exercise with itself, and the user never sees it as a 1RM.
- **Main exercises:** the ones with a weight and a range of 6 to 10. The isolation ones only use `add-weight` and `lower-weight`.

```text
Rule     add-weight
If       every target set reached the needed repetitions, with effort 8 or less
Needed   the larger of repMax and  30 × ((1 + (repMin + 2) / 30) × (1 + step / weight) − 1) − 2
         rounded up. After the step, the user can still do repMin
Then     suggest one step more
Limit    if it needs more than 30, or a body weight exercise has no added weight yet:
         suggest more repetitions, not more weight
Without  effort: the same result in two sessions in a row
Level    weak. The formula is own
Test     60 kg, 6-10 needs 10 · 20 kg, 6-10 needs 11 · 15 kg, 10-15 needs 17
         10 kg, 10-15 needs 21 · 5 kg, 10-15 needs 31, so only repetitions

Rule     lower-weight
If       the first set is 1 or 2 repetitions under repMin, in two sessions in a row
         or 3 or more under repMin, in one session
         Only with effort 8 or more. With less, the user stopped before
Then     weight × (1 + (repetitions + repetitions left) / 30) / (1 + (repMin + 2) / 30)
         rounded to the nearest step, and one step less as a minimum
Limit    never under one step
Without  effort: 0 repetitions left
Level    weak. The formula is own
Test     60 kg, 6-10: 5 and 5 without effort, 55 · 5 and 5 with effort 8, 57.5 · 5 and then 7, nothing
         100 kg, 6-10: 3 with effort 10, 87.5 · 10 kg, 10-15: 7 without effort, 7.5

Rule     plateau
When     once, in the review of the 8 weeks. Not every week
If       for the main exercises of a muscle, the average change is zero or less:
         progress value of the last 4 weeks against the 4 before
         `advanced`: 8 weeks against 8, in every second review
Data     exercises with 2 sessions or more in each half, and 6 or more in each half for the muscle
         With fewer, or with a break of 3 weeks or more inside, the app says that it cannot know
Then     the first that applies:
         1. most sets with 3 or more repetitions left: get closer to 2
         2. goal `fat_loss`: say that keeping the strength is already good
         3. under 14 weekly sets for the muscle, there is time, and the goal is not `recomposition`:
            2 sets more a week
         4. another exercise with the same pattern
Without  effort: start at 2
Level    own
Test     averages 80 and 80, plateau · 80 and 81, nothing · 5 sessions in one half, cannot know

Rule     lighter-week
When     in each weekly review
If       average change of all the main exercises under −5%, in two reviews in a row:
         progress value of the last 2 weeks against the 4 before
         or the user asks for it, at any time
Data     4 main exercises or more, each with 1 session in the 2 weeks and 2 in the 4 before
Then     one week with the same exercises and weights, and half of the sets, rounded up
Limit    the app does not offer it in the 6 weeks after a `return` or after another lighter week
Level    own
Test     −6% and −6%, offer it · −6% and −3%, nothing · 3 sets become 2

Rule     return
If       days since the last time of that exercise
Then     0 to 20: nothing changes
         21 to 55: 10% less weight, rounded down to a step
         56 or more: 20% less weight, rounded down to a step
         If it was a break of the whole training of 21 days or more, half of the sets in the first week,
         and with 56 or more, also a new program
Limit    never under one step
Level    weak for less than 3 weeks. The rest is own
Test     100 kg after 20 days, 100 · after 21, 90 · after 56, 80 · 20 kg after 21, 17.5

Rule     busy-week
If       the user says that they have little time
Then     one session of the whole body, 1 or 2 sets per exercise, with the same weights
Limit    from 60 years on, the app says that it may not be enough to keep the muscle
Level    weak
Test     a program of 4 days becomes 1 session, and every weight stays the same
```

**Left for later:** when to change exercises or repetitions without a plateau (question A6).

## 8. Daily targets

Resting energy, Mifflin-St Jeor: 10 × kg + 6.25 × cm − 5 × age, and + 5 for men or − 161 for women.
Daily energy: resting energy × 1.5, 1.7 or 1.9 for `low`, `medium` or `high`. Training is included.

| Goal | Change over the daily energy |
| --- | --- |
| `fat_loss` | − 20% |
| `recomposition` | − 10% |
| `health` | 0 |
| `muscle_gain` | + 5% |

- **Limits:** never a deficit over 500 kcal, never under the resting energy, never under 1,200 kcal for women or 1,500 for men, and no deficit with a BMI under 18.5. A limit never raises the target over the daily energy.
- **Protein:** 1.8 g per kg a day in `fat_loss` and `recomposition`, and 1.6 in the others. Over a BMI of 30, use the weight that gives a BMI of 30.
- **Rounding:** calories to 50, always up when there is a deficit; protein to 5 g.
- **Expected change in weight:** daily difference × 7 / 7700 kg a week, ± 0.25% of the body weight.

Examples, with invented data:

| Person | Resting | Daily | Target |
| --- | --- | --- | --- |
| Man, 30 years, 80 kg, 175 cm, `medium`, `recomposition` | 1748.75 | 2972.88 | 2675.59, shown as **2700 kcal**. Protein 144 g, shown as **145 g** |
| The same man, `fat_loss` | 1748.75 | 2972.88 | 20% is more than 500, so 2472.88, shown as **2500 kcal** |
| Woman, 45 years, 50 kg, 155 cm, `low`, `fat_loss` | 1082.75 | 1624.13 | 1299.3, shown as **1300 kcal**. Protein **90 g** |
| Woman, 60 years, 45 kg, 150 cm, `low`, `fat_loss` | 926.5 | 1389.75 | 20% gives 1111.8, under the minimum, so **1200 kcal**. Protein 81 g, shown as **80 g** |

### Adjustment

Once a week the app asks "¿Cumpliste tus metas?": yes, partly or no. It needs the weight trend of the spec: 3 weights a week or more.

- Two weeks with "yes" and a change in weight outside the expected range: the estimate of the daily energy was wrong. Suggest to correct it by 100 kcal and calculate the target again, with the same limits.
- After two corrections down in a row, or at a limit: do not go lower. Suggest to check the food log.
- "Partly" or "no": the target does not change. The app offers an easier one.
- In `recomposition`, if the waist goes down and the strength holds, a stable weight is a good result, and the app says so.

GymMás shows the targets and the user copies them to Fitia. The app tells the user to turn off the import of exercise calories there: the daily energy already includes training, so it would count twice.

Results of studies are shown as an average of a group, never as a promise. Example: about 1.5 kg of muscle in studies of about 10 weeks (Benito 2020, only men from 18 to 40 years).

## 9. Data

Changes to the model are in the spec, section 4. What matters for the build:

- `secondaryMuscles[]`, `pattern` and `gear[]` are new in `Exercise`. The preloaded ones get their values in a Dexie migration. The ones created by the user start with empty lists and no pattern, so the generator does not use them until the user completes them.
- This change goes in M2, so that "Weekly sets" never shows a number that later changes.
- The preloaded list grows from 42 to about 80. Today it has 1 exercise for glutes, 1 for calves and 2 for hamstrings. With a full gym, every pattern has 3 options or more and every muscle has 3 or more.
- The export file of T-11 has a version number, so that files from M1 still work after this change.
- Rules live in `packages/core/src/generator/`. Each one has `id`, `level` and `sources[]`. The text that the user reads is in `strings.es.ts`, by rule `id`.
- `Program` keeps a copy of the profile and the version of the rules. An old program can always say why it was made.

## 10. How we know that it works

1. **Every combination:** 4 goals × 3 levels of experience × 6 days × 5 durations × 3 equipment presets = 1,080 programs. All of them fit the time, use only the equipment and gear of the user, use nothing excluded, and have a rule for every decision. With a full gym, these must also meet **every** weekly target:

   | Days | Minutes | Experience |
   | --- | --- | --- |
   | 4, 5, 6 | 60 or more | All |
   | 3 | 75 or more | All |
   | 3 | 60 | `new`, `intermediate` |
   | 2 | 75 or more | `new`, `intermediate` |
   | 1 | 75 or more | All, with the minimum of 4 |

   We checked this table with a throwaway simulation and typical secondary muscles. The other combinations can miss a target, and then they must say which one.
2. **Written cases:** 6 invented people, with the complete program that we expect. The owner approves them before the code.
3. **Evidence:** a test fails if a rule has no text, or if a `strong` or `weak` rule has no source in `docs/evidence.md`.
4. **Real use:** the owner, 8 weeks.
5. **Before other people use it:** a qualified coach reviews the 6 cases.

## 11. Link with Health Connect, estimated

It is the last milestone, M9, and about 4 cards: Android app with Capacitor, permissions and reading, use of the data in the weekly review, and tests on a real phone.

- **First, one check:** Health Connect must show that Fitia can *write* nutrition. The permission exists, but we do not know yet if it is to read or to write. If it only reads, the link brings weight and cardio, not food.
- **Needs:** T-11 or M3. The Android app has its own storage and does not see the data of the web app.
- **Plugin:** `@capgo/capacitor-health` 9 reads calories, protein (only on Android) and workouts, but does not write workouts. `@capacitor/health-fitness` was not evaluated. It is a new dependency, so the owner decides at the start of M9.
- Health Connect asks for a privacy policy.
- With real intake, the weekly review uses it instead of the question.

## 12. Decided by the coordinator

The owner can change any of these: the names and limits of the experience levels, no strength goal in the first version, the split table, the order of the milestones, the 8 weeks, the `strong` level only with the full text, no daily targets after a "yes" in the safety questions, leaving the automatic change of sets for after the 8 weeks, and every number marked as a starting value.

## 13. Left to the builder

File names inside `packages/core/src/generator/`, the form of the internal steps, the layout of the screens inside `docs/design.md`, and the exact text in Spanish.
