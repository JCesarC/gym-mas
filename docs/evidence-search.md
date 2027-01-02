# Searches for the evidence

The record that `docs/evidence-protocol.md` asks for: what we searched, what we accepted, and what we left out and why.

## Block A: progress (2027-01-02)

**Where.** Europe PMC in two rounds with different words, and a third one in OpenAlex. We took the first 40 results of each search in Europe PMC, and the first 25 in OpenAlex. A script removed the titles about patients, animals, children, single sports and supplements, and we read the other ones. The third round brought no new review that enters, so the search ended there.

**Against.** The searches with `against` in their name look for studies that contradict the rule of today. What they and the other searches found against our rules: Tavares 2017 (a break takes much more strength), Enes 2024 and 2025 (adding sets helps), Scarpelli 2022 (sets based on the past of each person are better), and Huang 2025 (automatic adjustment is better, not equal). The independent review added Scarpelli 2022.

### Accepted

They are in the sources of `docs/evidence.md`. Quality of the reviews that we read in full:

| Review | Registered plan | Judges the bias of its studies | Looks for unpublished results | Limits for us |
| --- | --- | --- | --- | --- |
| Hickmott 2022 | Yes | Yes | Yes | Mostly men with experience |
| Huang 2025 | Yes | Yes | Yes | Its ranking does not say how big the difference is, and adjusting only by effort did not clearly win |
| Grgic 2020 | No | Yes | No | The test is a maximum in a laboratory, not a normal session |
| Nuzzo 2024b | No | No  | No | Most data is from the bench press and the leg press |
| Encarnação 2022 | Yes | Yes | Yes | Only two studies in its analysis of strength |
| Grgic 2022 | No | Yes | No | Six studies, only older adults, only the thigh |

### Left out

| Source | Why |
| --- | --- |
| Bosquet 2013 (10.1111/sms.12047) | A review before 2016. It also finds that strength goes down without training |
| Blocquiaux 2020, Psilander 2019, and studies on muscle memory | They explain the return, but give no number for the program |
| Travis 2020 and other studies on preparing for a competition | They look for the best day, not for months of progress |
| Bell 2020 (10.1080/02640414.2020.1763077) | Same conclusion as Grandou 2020 |
| Bautista 2026 and O'Leary 2026 | Not reviewed by other scientists yet, and with very low certainty |
| Zhang 2026 (10.3389/fphys.2026.1891899) | It mixes every type of exercise |
| Studies with equipment that measures the speed of the bar | The app cannot measure it |
| Studies only with patients, athletes of one sport, children or animals | Out of the protocol |

### We could not read in full

Barsuhn 2025, Camargo 2026 and Steele 2023 have a free copy, but their sites refuse automatic downloads. A person can open them. The other ones marked "Abstract" are not free.

### The simulation of question A3

An invented person trains with the rules of the design and leaves 2 repetitions. Their real strength grows by a fixed percentage each week, and each day it changes at random with a typical size of 3%, 4.2% (the middle value of Grgic 2020) or 5.5% (untrained people). The progress value uses whole repetitions.

- **"No new record in N sessions":** one exercise twice a week, 8 to 12 repetitions, 12 weeks, real progress of 0.5 to 1% a week, 3% and 4.2%, 1,500 people. Wrong alarms of 82 to 97% with N = 6, and 20 to 65% with N = 10.
- **`plateau`:** two exercises of the same muscle, each once a week, 6 to 10 repetitions, 3,000 people, one look. It gives the table of answer 9. With one exercise twice a week the result is almost the same. A person who really stopped is detected half of the time in each review.
- **`lighter-week`:** 4 or 6 exercises once a week, half of the daily change shared by all of them, 1,500 people, a look every week, 3% and 4.2%. Wrong offers of 0 to 6% in 12 weeks, in a person who is improving or stable. It detects 92 to 98% of the people who lose 4% a week, in the first 4 weeks, and 33 to 38% of the ones who lose 2%. With a limit of 3% and only one review, the wrong offers went up to 86%.
- **`add-weight` and `lower-weight`:** a stable person gets 1 or 2 suggestions to go down in 24 sessions.

It assumes that the days are independent, that the progress is constant, and that the formula of the 1RM is exact. All are simpler than reality, so the real data of the owner has to confirm it.

### Searches

Common parts: `RT` is "resistance training" or its synonyms, `REVIEW` is meta-analysis, systematic review, position stand and similar, and every search has publication dates from 2016-01-01 to 2027-01-02.

| Search | Results | Words |
| --- | --- | --- |
| A1-1 | 75 | `RT AND TITLE_ABS:("progressive overload" OR "load progression" OR "repetition progression" OR "overload progression")` |
| A1-2 | 12 | `RT AND TITLE_ABS:("progression model" OR "progression models" OR "double progression" OR "progressing volume" OR "set progression" OR "volume progression" OR "progressive increase in volume")` |
| A1-against | 2 | `RT AND TITLE_ABS:("progressive" ) AND TITLE_ABS:("constant volume" OR "fixed volume" OR "non-progressive" OR "without progression" OR "previous volume" OR "individualized volume" OR "individualised volume")` |
| A2-1 | 6 | `RT AND TITLE_ABS:("autoregulation" OR "autoregulated" OR "autoregulatory" OR "APRE" OR "RPE-based" OR "repetitions in reserve-based") AND REVIEW` |
| A2-2 | 36 | `RT AND TITLE_ABS:("load increment" OR "load increments" OR "microloading" OR "load increase" OR "load adjustment" OR "load adjustments" OR "repetition maximum zone" OR "set-to-set")` |
| A2-against | 24 | `RT AND TITLE_ABS:("percentage-based" OR "fixed loading" OR "standardized load" OR "standardised load") AND TITLE_ABS:("autoregulated" OR "autoregulation" OR "RPE" OR "velocity-based")` |
| A3-1 | 7 | `TITLE_ABS:("one-repetition maximum" OR "1RM" OR "one repetition maximum" OR "repetitions to failure") AND TITLE_ABS:(reliability OR "test-retest" OR "smallest detectable" OR "typical error" OR "minimal detectable") AND REVIEW` |
| A3-2 | 12 | `RT AND TITLE_ABS:(plateau OR plateaus OR "non-responders" OR "non-response" OR "time course") AND TITLE_ABS:(strength OR hypertrophy) AND REVIEW` |
| A3-3 | 12 | `RT AND TITLE_ABS:("day-to-day variation" OR "day-to-day variability" OR "daily variation" OR "daily variability" OR "daily fluctuations" OR "between-day") AND TITLE_ABS:("1RM" OR "repetitions" OR "one-repetition maximum")` |
| A3-against | 3 | `RT AND TITLE_ABS:("plateau") AND TITLE_ABS:("increase volume" OR "increased volume" OR "overcome" OR "break" OR "stagnation")` |
| A4-1 | 9 | `RT AND TITLE_ABS:(deload OR deloading OR "de-load")` |
| A4-2 | 3 | `RT AND TITLE_ABS:(tapering OR taper OR "step taper" OR "training cessation" OR "recovery week" OR "reduced training") AND REVIEW` |
| A4-3 | 6 | `RT AND TITLE_ABS:(overreaching OR overtraining OR "overtraining syndrome") AND REVIEW` |
| A4-against | 1 | `RT AND TITLE_ABS:("continuous training" OR "continuous resistance training" OR "periodic" OR "training break" OR "planned break") AND TITLE_ABS:(hypertrophy OR "muscle size" OR strength) AND TITLE_ABS:(break OR cessation OR detraining OR deload)` |
| A5-1 | 5 | `RT AND TITLE_ABS:(detraining OR "training cessation" OR "training interruption") AND REVIEW` |
| A5-2 | 58 | `RT AND TITLE_ABS:(retraining OR "muscle memory")` |
| A5-3 | 61 | `RT AND TITLE_ABS:("maintenance dose" OR "maintain strength" OR "minimal dose" OR "minimum dose" OR "reduced frequency" OR "maintenance training" OR "maintenance program")` |
| A5-against | 27 | `RT AND TITLE_ABS:("short-term detraining" OR "short-term training cessation" OR "two weeks" OR "2 weeks" OR "3 weeks") AND TITLE_ABS:(detraining OR cessation OR "without training")` |
| A1-3 | 59 | `RT AND TITLE:(progression OR progressing OR progressive OR overload) AND TITLE_ABS:(hypertrophy OR "muscle thickness" OR "cross-sectional area")` |
| A1-4 | 24 | `RT AND TITLE_ABS:("increasing load" OR "increasing repetitions" OR "increase in repetitions" OR "increases in load" OR "adding sets" OR "additional sets" OR "volume load progression") AND TITLE_ABS:(hypertrophy OR strength)` |
| A2-3 | 41 | `TITLE_ABS:("repetitions" AND ("% of 1RM" OR "percentage of 1RM" OR "percentages of the one-repetition maximum" OR "%1RM")) AND TITLE_ABS:("meta-regression" OR "relationship" OR "prediction") AND TITLE:(repetitions OR repetition)` |
| A2-4 | 75 | `RT AND TITLE_ABS:("rating of perceived exertion" OR "repetitions in reserve") AND TITLE:(load OR loads OR loading OR prescription)` |
| A3-4 | 32 | `RT AND TITLE_ABS:("minimal detectable change" OR "smallest worthwhile change" OR "measurement error" OR "coefficient of variation" OR "typical error") AND TITLE_ABS:("strength" AND ("1RM" OR "one-repetition maximum" OR "repetition maximum"))` |
| A3-5 | 115 | `RT AND TITLE_ABS:("rate of strength gain" OR "strength gains over time" OR "long-term strength" OR "years of training" OR "growth modeling" OR "longitudinal" ) AND TITLE:(strength OR powerlifting OR powerlifters)` |
| A3-6 | 4 | `RT AND TITLE_ABS:("individual response" OR "interindividual" OR "inter-individual" OR "response heterogeneity" OR "individual responses") AND TITLE_ABS:(hypertrophy OR strength) AND REVIEW` |
| A4-4 | 22 | `RT AND TITLE_ABS:(taper OR tapering OR peaking) AND TITLE_ABS:("maximal strength" OR powerlifting OR powerlifters)` |
| A4-5 | 9 | `RT AND TITLE_ABS:(fatigue OR recovery) AND TITLE_ABS:("accumulated" OR "cumulative" OR "functional overreaching" OR "nonfunctional overreaching") AND TITLE:(strength OR resistance OR overreaching OR overtraining) AND REVIEW` |
| A5-4 | 17 | `TITLE:(detraining OR "training cessation" OR "cessation" ) AND TITLE_ABS:(strength OR "muscle mass" OR "muscle size") AND REVIEW` |
| A5-5 | 0 | `TITLE_ABS:("maintaining" OR maintain OR maintenance OR "preserve") AND TITLE_ABS:("minimal dose" OR "minimum dose" OR "reduced volume" OR "reduced training volume" OR "one session per week" OR "once per week" OR "once a week") AND TITLE_ABS:(strength AND (muscle OR endurance)) AND REVIEW` |
| A5-6 | 33 | `RT AND TITLE_ABS:(detraining OR cessation OR "training break") AND TITLE_ABS:("muscle thickness" OR "cross-sectional area" OR "1RM") AND TITLE_ABS:(weeks) AND TITLE_ABS:(young OR trained OR adults OR men OR women)` |

OpenAlex, in order of relevance:

| Search | Results | Words |
| --- | --- | --- |
| A1 | 1664 | progressive overload resistance training hypertrophy load versus repetitions progression |
| A1b | 3443 | increasing weekly set volume resistance-trained hypertrophy randomized |
| A2 | 83 | autoregulated load adjustment resistance training repetitions in reserve meta-analysis |
| A2b | 3851 | failure to complete prescribed repetitions load reduction resistance training |
| A3 | 4123 | strength plateau resistance training time course long-term trained |
| A3b | 13289 | day-to-day variability one repetition maximum repetitions to failure reliability |
| A4 | 85 | deload week resistance training hypertrophy strength trial |
| A4b | 25991 | reduced volume recovery week resistance training fatigue |
| A5 | 484 | resistance training detraining retraining strength muscle size meta-analysis |
| A5b | 15746 | minimum training volume to maintain muscle mass and strength reduced frequency |
