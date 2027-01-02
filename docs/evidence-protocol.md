# What we look for in the science

Status: proposed on 2027-01-02. The merge of this file approves it, and no search starts before.

This file says which concepts the routine generator needs, which decision each one changes, and how we search and judge the studies. We write it **before** the search, so that the results do not choose the questions. The answers go in `docs/evidence.md`, and the rules in `docs/routine-generator.md`.

## 1. Which concepts enter

A concept enters only if the three answers are yes:

1. Does it change something that the generator decides or suggests?
2. Does the app have the data, or can it ask for it with one simple question?
3. Can it be written as a rule, with a condition, an action and a limit?

If not, it can be a text that explains, but not a rule.

**The biggest gap today.** The design builds a good first week, but it says little about the following ones. It has one rule to add weight, and nothing for when the user fails, stops improving, is tired or comes back after a break. That is block A, and it goes first.

## 2. Principles

They are the base of the rules. Each one must end in at least one rule, or the app must say that it does not cover it.

| Principle | What it means | Today in the design | Questions |
| --- | --- | --- | --- |
| Progressive overload | The work has to grow as the body adapts | Partly: only the weight | A1, A2 |
| Specificity | You improve in what you train | Partly: muscles and exercises | B4, C4 |
| Individualization | The plan follows the person and how they respond | Partly: the profile, but not the response | A3, D3 |
| Dose and response | More work gives more, and each addition gives less | Yes, with numbers of our own | C1, C2 |
| Fatigue and recovery | Training improves you only if you recover | Almost nothing | A4, C2, C3 |
| Variation | Changing exercises or repetitions, in an orderly way | Almost nothing | A6 |
| Reversibility | What you stop training, you lose | Nothing | A5 |
| Adherence | The best plan is the one that the person follows | Partly: attendance | E1 |

## 3. Terms

Studies use the same word for different things. These are our definitions. When a study uses another one, we write it down.

| Term | Definition | In the app |
| --- | --- | --- |
| Muscular failure | The person tries to finish one more repetition and cannot, with good technique | Effort 10 is the last complete repetition |
| Repetitions in reserve | How many more the person could do | 10 − `effort`. It is optional, and the person estimates it |
| Effective set | A `work` set close enough to failure to count for the muscle. B2 decides how close | Today every `work` set counts |
| Volume | Effective sets per muscle a week. It is not the kg × repetitions of the spec | "Weekly sets" |
| Load | The weight, as a percentage of the most that the person can lift once | Estimated 1RM, with Epley |
| Plateau | No progress for long enough that it is not chance. A3 decides how long | It does not exist |
| Lighter week | A planned week with less work, also called deload | It does not exist |
| Maintenance | The least work that keeps what was gained | It does not exist |
| Recomposition | Losing fat and gaining muscle in the same period | A goal of the profile |

## 4. Questions

"Today" is what the design does now.

### Priority 1: the full method of section 5

They change the program of every user.

| # | Question | Today | What it would decide |
| --- | --- | --- | --- |
| A1 | What should grow first: repetitions, weight or sets? When do sets grow? | Repetitions, then weight. Sets never | The order of progress |
| A2 | How big is each step, and what happens when the person does not reach the minimum repetitions? | 2.5 kg or 5 lb for every exercise. Nothing when they fail | The step for each type of exercise, and when to lower the weight |
| A3 | How many sessions without progress are a real plateau, if we count the normal variation from day to day? | Left for later | When the app suggests a change, and which one |
| A4 | When does a lighter week help, and what goes down: sets, weight or effort? | Nothing | If it exists, when, and how |
| A5 | How much is lost after 1, 2, 4 or more weeks without training? How does one come back? How little is enough to maintain? | Nothing | The weight and the sets of the return, and a program for busy weeks |
| B1 | How close to failure? Does it change with the exercise, the load, the experience or the deficit? | Effort 8 for everything | The effort of each type of set |
| B2 | Which sets count: how close to failure, and how much for the secondary muscles? | All, and 0.5 for secondary muscles | How the weekly sets are counted |
| B3 | How much rest, by type of exercise? | 120 s and 90 s, or 90 s and 60 s | The rest, and how many exercises fit |
| C1 | How many weekly sets, by goal, experience and muscle? Fewer in a deficit? | From 4 to 14 | The table of step 1 |
| C2 | From how many sets of a muscle in one session do more stop helping? | 8 | The limit per session |
| D1 | Which deficit allows gaining or keeping muscle, by body fat and experience? How fast should the weight go down? | −10% or −20%, up to 500 kcal | The calories of `recomposition` and `fat_loss` |
| D2 | How much protein, in a deficit and without it? Does it matter how it is divided in the day? | 1.8 and 1.6 g/kg | The protein target |

### Priority 2: the best recent review, and one search against it

| # | Question | Today |
| --- | --- | --- |
| A6 | When to change exercises or repetition ranges? | Review after 8 weeks |
| A7 | How to find the first weight of a new exercise? | The user tries until effort 8 |
| B4 | Which repetitions for each type of exercise, and which is the lightest load that works? | 6 to 10, and 10 to 15 |
| B5 | Do range of motion, the stretched position and the speed of the repetition change the choice of exercise or its instructions? | Nothing |
| B6 | How to warm up, and how many lighter sets before the first heavy one? | 5 minutes, without instructions |
| C3 | How many days between two sessions of the same muscle? Which split? | A table by days |
| C4 | How many exercises per muscle, of which type and in which order? | Basic patterns first |
| C5 | Do supersets, drop sets or rest-pause save time without losing results? | Out of the design |
| D3 | How to correct the calories with the real weight, if water moves it every day? | 100 kcal after two weeks |
| D4 | How much cardio, of which type and when? Do steps count? | 150 minutes, and walking counts |
| D5 | Which results are normal, by experience? | One average of a group |
| E1 | What makes people keep training? | Fewer days if attendance is low |
| E2 | What changes with age, from 50 and from 65? | Nothing |
| E3 | What to do when an exercise hurts? | The user excludes it |
| E4 | Who needs to see a professional first? | Five questions of our own |

### Priority 3: one search

| # | Question | Today |
| --- | --- | --- |
| D6 | Do breaks in the diet help? | Nothing |
| E5 | Do sleep and stress change how much to train? | Nothing |
| E6 | Does sex change the training? | No |

### Out

| Topic | Why |
| --- | --- |
| Why a muscle grows: tension, metabolic stress, damage | It explains, but it gives no number to the program |
| Supplements | The app does not recommend products |
| Fat and carbohydrate targets | Out of the product. If D1 finds a minimum for safety, we show it to the owner |
| Maximum strength, power and sports | They are not goals of the app |
| Rehabilitation, pregnancy and diseases | They need a professional |
| Menstrual cycle | It asks for very private data. Only if E6 finds a clear effect |
| Body types, blood flow restriction, genetics | The app cannot measure them, or they need supervision |

## 5. How we search and judge

**Where.** Europe PMC, which includes PubMed, and OpenAlex to find free copies. Also the references of the reviews that we accept. First we read the full texts that we already know and have not read.

**What enters**

| | Enters | Does not |
| --- | --- | --- |
| Type | Position stands and systematic reviews from 2016 on. One trial only if there is no review, or if it is newer than the last one | Books, videos, web pages, and opinion, except to find studies |
| People | Healthy adults. We write down age, sex, experience and if they were in a deficit | Only elite athletes, only people with a disease, animals |
| Duration | 6 weeks or more of training. A5 also accepts breaks of any length | Effects of one session as the main support |
| Result | Muscle size, strength, fat, waist, attendance, injuries | Hormones or muscle activation as the main support |

**How we avoid choosing what we like**

1. Each search is saved in `docs/evidence-search.md`: words, date, number of results, what we accepted, and what we discarded and why.
2. Each question of priority 1 has a second search **against** the rule of today. The best source against it is always named, even if the rule stays.
3. A search ends when two searches with different words bring no new review that enters.
4. Somebody who did not write the answers checks every number of priority 1 in its source, and tries to lower each level.

**Quality of each review.** With the critical points of [AMSTAR 2](https://doi.org/10.1136/bmj.j4008): a plan written before, a complete search, a list of what was left out, the risk of bias of its studies, correct statistics, and results that were not published. We also write down who paid, and if an author sells training programs or apps.

**Size of the effect.** We write the number with its interval, and what it means in practice. An effect that is real but too small to notice does not make the program more complicated.

## 6. From an answer to a rule

We decide this before we know the results:

| What we find | What we do |
| --- | --- |
| Good sources agree, and we read the full text | The rule is `strong` |
| Good sources disagree, or there are only small studies, or we read only the abstract | The rule is `weak`, with the option that takes less time or fatigue |
| Nobody studied it | The rule is `own`, as simple as possible, and the app says so |
| The value of today is inside the range of the evidence | It does not change |
| The value of today is outside | It changes, and the owner sees the before and the after |
| It needs data that the app does not have | The owner decides before we add it |

The levels are the ones of the design, section 4. Each rule is written like this, so that it can be tested:

```text
Rule     add-weight
If       every target set reached the maximum repetitions, with effort 8 or less
Then     suggest one step more
Limit    it never applies itself
Data     sets, repetitions, effort
Without  if the effort is missing: <what it does>
Source   <name>, <level>
Test     <input> gives <result>
```

Two limits for every rule:

- It works when the user did not write the effort, because it is optional.
- It suggests, and the user decides.

## 7. Order of the work

1. Priority 1, in this order: A, B, C and D. One pull request for each block, with the answers, the searches and the values that change.
2. Priority 2 and 3, in a second pull request.
3. The design changes in the same pull request as the evidence that changes it. New data goes to the owner first.

It ends when each question has an answer, a level and a rule, or says that there is no evidence. Later, one search a year to see if something changed.

## 8. What this does not give

More studies do not prove that the complete program works, because nobody has tested this generator. For that there are the written cases, a qualified coach and the real use, as the design says in section 10.
