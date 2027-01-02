# Evidence for the routine generator

Status: first version, 2027-01-02. The merge of this file approves its values to start with. A deeper search, with its questions and rules written first, can still change them.

It answers the 12 questions of `docs/routine-generator.md`, section 4. Each rule of the generator cites an answer of this file.

**How to read it.** "Text" means that the full text was open and we read the parts about our question, with the main results and the conclusion, not every page. For a `strong` rule we also read the limits of its main source. "Abstract" means that we have read only the abstract, so that source alone never makes a rule `strong`. Six of those twelve sources have a free full text that we have not read yet: Pelland 2026, Robinson 2024, Halperin 2022, Murphy 2022, Helms 2023 and Riebe 2015. We searched Europe PMC and did not do a systematic review. Most studies last 6 to 12 weeks, in young adults. Results are averages of groups: they do not predict what one person will get.

## What changes in the design

| Value | Before | Now | Why |
| --- | --- | --- | --- |
| Activity factor: low, medium, high | 1.4, 1.6, 1.8 | **1.5, 1.7, 1.9** | The factor includes training, and 1.40 is the lowest value for a person who does not train (answer 11) |
| Protein in `fat_loss` and `recomposition` | 1.6 g/kg | **1.8 g/kg** | In a deficit, the reviews ask for more than 1.6 (answer 11) |
| Minimum calories | To be decided | **1,200 for women, 1,500 for men** | The lower end of a clinical guideline (answer 11) |
| Cardio, weekly goal | 150, 90 or 60 minutes | **150 for every goal** | It is the WHO recommendation for health, with little or no effect on muscle growth (answer 10) |
| Safety questions | Perhaps the ones of the PAR-Q+ | **Our own** | The PAR-Q+ does not allow its use in an app, or a translation, without written permission (answer 12) |

The other values stay. What the program does after the first week was missing, and answer 9 adds it. Most of them are a number that we chose inside a range that the evidence supports, and the level says so.

## Answers

### 1. Weekly sets per muscle

- With 10 sets or more per muscle a week, muscle grows more (ACSM 2026, text). Growth keeps increasing with more sets, and each set adds less (Pelland 2026, abstract: 67 studies, 2,058 people). The ACSM sees a plateau near 18 to 20.
- In a deficit, recovery is worse, so very high volumes are not advised (Naddafha 2026, text, a narrative review).
- More total sets in one workout went with slightly less muscle (Benito 2020, text: 111 studies, only men). It is one reason to spread the sets over the week.

| Rule | Level |
| --- | --- |
| 10 sets or more a week give more muscle than fewer | `strong` |
| The exact numbers for each goal and experience (4 to 14) | `own` |
| 60% for small muscles | `own` |

### 2. Secondary muscles

Counting an indirect set as half a set explained the results better than counting it as 1 or 0 (Pelland 2026, abstract). Level: `weak`, because we have not read the full text yet.

### 3. Days and split

- With the same weekly sets, full body and split routines give the same strength and muscle (Ramos-Campo 2024, abstract: 14 studies, 392 people). The same is true for the number of days (ACSM 2026, text; Schoenfeld 2019, abstract: 25 studies).
- The WHO recommends 2 days or more a week of strength work for all the major muscles (Bull 2020, text).

| Rule | Level |
| --- | --- |
| The user chooses the days: what matters is the weekly total | `strong` |
| With 1 day, say that 2 are better for health | `strong` |
| The table of splits, and the limit of 8 sets per muscle in one session | `own` |

### 4. Minimum that still works

- 4 weekly sets per muscle is the minimum that Iversen 2021 recommends (text, a narrative review).
- One session a week, or one set per exercise, already increases strength in beginners (Nuzzo 2024, text; Behm 2024, text). It is not known if that is enough after 8 to 12 weeks.

The minimum of 4 sets is `weak`.

### 5. Repetitions and load

Muscle grows about the same with light and heavy loads when the effort is high (Lopez 2021, text; Currier 2023, text: 119 studies, 3,364 people; ACSM 2026, text). Heavy loads give more strength.

| Rule | Level |
| --- | --- |
| For muscle, many repetition ranges work | `strong` |
| 6 to 10 for compound exercises, and 10 to 15 for isolation | `own` |

### 6. Effort

- Training to failure is not needed. The ACSM suggests stopping 2 or 3 repetitions before it, and says that the exact number is not proven (ACSM 2026, text).
- Another analysis found more muscle growth closer to failure, and calls itself exploratory (Robinson 2024, abstract).
- People guess well: on average they can do about 1 repetition more than they think (Halperin 2022, abstract).

Effort 8, which is 2 repetitions left, fits all three. Level: `weak`, because good sources disagree.

### 7. Rest

Resting more than 60 s gives a small advantage for muscle, with a lot of uncertainty (Singer 2024, text). The ACSM found no clear effect. So 120 s and 90 s are normal, and 90 s and 60 s are acceptable when time is short. Level: `weak`.

### 8. Equipment, order and choice of exercises

- Free weights and machines give the same muscle growth. Strength improves most in the equipment that is trained (Haugen 2023, text: 13 studies, 1,016 people). Only 5 of them measured muscle.
- The first exercise of the session gains more strength. For muscle, the order does not matter (Nunes 2021, abstract: 11 studies).
- Upper and lower body, pushing and pulling, are enough to cover the major muscles, in the opinion of the ACSM authors (ACSM 2026, text).

| Rule | Level |
| --- | --- |
| Use what the user has or prefers | `weak` |
| Compound exercises first | `weak` |
| Fill the basic patterns first | `weak` |
| Another exercise in the second session | `own` |

### 9. Progress after the first week

It answers the questions A1 to A5 of `docs/evidence-protocol.md`, with the full method. The searches are in `docs/evidence-search.md`.

**A1. What should grow first?**

- The work has to grow. With the same weight and repetitions for 8 weeks, untrained women still gained muscle, but about half: 0.22 cm in the triceps, against 0.40 cm (Kassiano 2026a, abstract; Kassiano 2026b, abstract, found the same in the biceps). In another study the legs with more weight grew faster only after session 18, and the final size was not clearly different (Ferrari 2026, abstract).
- Adding repetitions and adding weight give the same muscle and strength, in people with experience (Plotkin 2022, text) and without it (Chaves 2024, abstract). Some people respond better to one of them, and nobody knows who before trying (Scarpelli 2025, abstract).
- Adding sets is not clearly better. 30 or 60% more sets gave the same muscle as no increase (Barsuhn 2025, abstract). Going up by 120% was not better than by 20% (Camargo 2026, abstract). Two trials found more strength with more sets, and perhaps a little more muscle (Enes 2024, Enes 2025, abstracts). When sets go up, doing it every 2 or every 4 weeks gives the same (Enes 2026, abstract). Starting from what each person did before, plus 20%, gave more muscle than the same 22 sets for everybody (Scarpelli 2022, abstract).

| Rule | Level |
| --- | --- |
| The work has to grow: first repetitions, then weight | `weak` |
| Sets never grow by themselves. They are an option when progress stops | `weak` |

**A2. How big is each step, and what if the person fails?**

- In the formula of the app, near 10 repetitions, each one is about 2.4% of the maximum. In the largest analysis it is about 2%. So 2.5 kg more on a 60 kg bar costs about 2 repetitions, and on a 10 kg dumbbell, from 8 to 10. That is why a light weight needs more repetitions before going up. The relation between repetitions and weight changes from one person to another: at 80% of the maximum, by 2.5 repetitions (Nuzzo 2024b, text: 269 studies, 7,289 people).
- A trial of 20 weeks published its table, for sets of 8 to 10 repetitions to the limit: the weight stays with 8 to 10, goes up with 11 or more, goes down one or two steps with 6 or 7, and more with fewer than 5. Both of its groups gained strength and muscle (Halonen 2024, text).
- Adjusting the weight with each session is at least as good as a fixed plan. One review finds the same strength (Hickmott 2022, text), and another one more strength with one of the methods, which uses sets to the limit (Huang 2025, text).

| Rule | Level |
| --- | --- |
| Adjust with what the person did, up and down | `weak` |
| The exact steps, and the repetitions before each one | `own` |

**A3. When is it a real plateau?**

- The same person, without changing anything, lifts about 4.2% more or less from one day to another (Grgic 2020, text: 32 studies, 1,595 people). That is almost 2 repetitions.
- Progress slows down for everybody. With one session a week, 14,690 people gained 30 to 50% of strength in the first year, and were at 50 to 60% after six years (Steele 2023, abstract).
- No study says how many sessions are a plateau, so we simulated it. "No new record in 6 sessions" is wrong for more than 80% of the people who are improving. Comparing the average of several weeks, once in each review and with all the main exercises of a muscle together, is much better:

| Real progress | Wrong alarms, 4 weeks against 4 | Wrong alarms, 8 weeks against 8 |
| --- | --- | --- |
| 1% a week, a beginner | 0 to 7% | 0% |
| 0.5% a week | 10 to 22% | 0 to 2% |
| 0.25% a week, a person with experience | 26 to 34% | 4 to 15% |

If the app looked every week instead of once in each review, it would end up accusing most of the people who are not beginners.

| Rule | Level |
| --- | --- |
| Do not call it a plateau before 8 weeks of data, or 16 for a person with experience | `own`, from a simulation |

**A4. When does a lighter week help?**

- It is not needed to grow. One week without training in the middle of 9 weeks gave the same muscle and less leg strength (Coleman 2024, text). Two weeks with fewer sets in a plan of 8 gave the same results (Pancar 2026, text: 19 untrained men).
- People who compete do one about every 5.6 weeks, for 6.4 days, with fewer sets and also less weight (Rogerson 2024, text). Coaches also recommend it, but that is opinion (Bell 2023, text). We keep the weight, because it is what keeps the strength (A5).
- Only one sign of too much training is reliable: performance goes down and stays down (Grandou 2020, abstract).

| Rule | Level |
| --- | --- |
| No lighter week by calendar | `weak` |
| Offer one when performance goes down and stays down, or when the person asks | `own` |
| One week, same exercises and weights, half of the sets | `own` |

**A5. Breaks, and how little is enough**

- A break of 10 weeks took 4 to 5% of strength and 7 to 10% of muscle. Five weeks of training brought both back (Halonen 2024, text). With breaks of 3 weeks, the final result was the same as without them (Ogasawara 2013, abstract).
- **Against it:** in another trial, 8 weeks without training took 22.6% of the squat (Tavares 2017, abstract). So the return has to start lighter and adjust fast.
- With 3 weeks without training, strength went down 2 to 3% (Ogasawara 2013, as cited by Halonen 2024). It comes back soon, but it is a loss.
- Nobody knows well how long the gains last. The review on strength says that there is not enough good evidence, and its two studies with numbers are small (Encarnação 2022, text). In older adults, muscle clearly goes down after 31 weeks or more (Grgic 2022, text).
- To keep what was gained, one session a week with one set per exercise and the same weight was enough for up to 32 weeks in young people (Spiering 2021, abstract, a narrative review; Bickel 2011, abstract). From 60 on, it was not enough to keep the muscle.

| Rule | Level |
| --- | --- |
| After a break of less than 3 weeks, the program does not change | `weak` |
| After a longer one, less weight and fewer sets the first week | `own` |
| For busy weeks, one session with the same weights | `weak` |

**Other rules.** Review the program every 8 weeks: `own`. It is also the first moment when a plateau can be seen.

**Limits of this answer.** Most trials last 8 to 12 weeks, measure only the thigh or the arm, and have fewer than 45 people. We read only the abstract of most of the ones of 2024 to 2026. None of these rules is `strong`. Coleman 2024 was paid by Renaissance Periodization, a company that sells training programs and took part in the design, and two authors of Plotkin 2022 work there.

### 10. Cardio

- It does not reduce muscle growth or maximum strength (Schumann 2022, text: 43 studies). At the level of the fiber there may be a small loss, more with running than with cycling (Lundberg 2022, text).
- For health, 150 to 300 minutes a week of moderate activity (Bull 2020, text).
- In people with overweight, 150 minutes or more a week reduce fat and waist in an amount that matters (Jayedi 2024, text: 116 studies, 6,880 people).

| Rule | Level |
| --- | --- |
| Weekly goal of 150 minutes, moderate. Walking counts | `strong` |
| It does not slow muscle growth | `weak` |
| At the end of the session, and only if it fits | `own` |

### 11. Energy, protein and recomposition

**Is recomposition possible?** Yes, and more in beginners and in people with more body fat. In trained or lean people the change is small (Naddafha 2026, text). Strength training during a deficit protects muscle and increases the loss of fat (Binmahfoz 2025, text: 25 studies, in people with overweight). In another analysis, strength training with a deficit was the option that reduced fat the most, and muscle stayed about the same (Lopez 2022, text: 114 trials, in people with overweight).

**Deficit.** Over about 500 kcal a day, muscle stops growing (Murphy 2022, abstract). Naddafha 2026 suggests 10 to 20% for beginners and 5 to 15% for trained people. So −10% for `recomposition` fits both. −20% for `fat_loss` is the limit for beginners and more than what is suggested for trained people, who can lose some muscle with it. The cap of 500 kcal reduces it for most of them: it acts from 2,500 kcal a day. Level: `weak`.

**Surplus.** Sources disagree. Slater 2019 (text) suggests 1,500 to 2,000 kJ a day, which is 360 to 480 kcal. A small study compared 0, 5 and 15%, and concluded that larger surpluses mainly add fat, not muscle or strength (Helms 2023, abstract: 17 people). We take 5%. Level: `weak`.

**Protein.** With strength training, 1.6 g per kg a day is enough (Morton 2018, text: the estimate is 1.62, and the interval goes from 1.03 to 2.20; Nunes 2022, text: 62 studies). In a deficit, Naddafha 2026 suggests 1.8 to 2.4 for beginners and 2.0 to 2.7 for trained people, and an earlier review also asks for more in lean athletes (Helms 2014, abstract). We take the lowest, 1.8, because it is the easiest to follow.

| Rule | Level |
| --- | --- |
| 1.6 g/kg in `muscle_gain` and `health` | `strong` |
| 1.8 g/kg in `fat_loss` and `recomposition` | `weak` |
| Over a BMI of 30, use the weight of a BMI of 30 | `own` |

In healthy people, more protein than the official minimum did not damage the kidneys, in studies of limited quality (Van Elswyk 2018, text). With kidney disease the advice is the opposite, and that is why the safety questions block the targets.

**Resting energy.** Of four common formulas, Mifflin-St Jeor is the one that is most often within 10% of the real value (Frankenfield 2005, abstract). In athletes it makes larger errors (O'Neill 2023, text). Level: `weak`. The weekly adjustment exists because of this error.

**Activity.** The FAO gives 1.40 to 1.69 for a sedentary or light life, and 1.70 to 1.99 for an active one. Its example: one hour of exercise every day takes an office worker from 1.55 to 1.75. Our 1.5, 1.7 and 1.9 include 3 to 5 hours of training a week. Level: `own`, inside those ranges.

**Minimum.** The 2013 guideline of the AHA, ACC and TOS uses 1,200 to 1,500 kcal for women and 1,500 to 1,800 for men who want to lose weight (Jensen 2014, text). We take the lower end as a floor. Level: `weak`.

### 12. Safety, age and sex

- Strength training is safe for healthy adults of all ages. In more than 38,000 people, exercise did not increase serious problems (ACSM 2026, text).
- To decide who needs a professional first, the ACSM looks at three things: current activity, symptoms or known disease of the heart, the kidneys or the metabolism, and the intensity that the person wants (Riebe 2015, abstract).
- Men and women gain muscle in the same proportion, so sex does not change the training (Refalo 2025, text: 29 studies).
- We found no review that says which exercises to avoid after an injury in the gym. The user excludes them, and the app does not diagnose. Level: `own`.
- For people over 65 there is a specific position statement (Fragala 2019), and we could only read the abstract. The generator has no rule by age yet. Before people of that age use it, somebody has to read it.

The PAR-Q+ is the most common questionnaire. Its [terms](https://eparmedx.com/about/terms-and-conditions/) ask for written permission to put it in an app or to translate it, so we do not copy it. Our questions, in our own words. Level: `own`:

1. ¿Sientes dolor en el pecho, mareos, desmayos o falta de aire fuera de lo normal, en reposo o con esfuerzo?
2. ¿Tienes una enfermedad del corazón, de los riñones o metabólica, como diabetes?
3. ¿Tienes una lesión o un dolor que esté en tratamiento, o que empeore al moverte?
4. ¿Estás embarazada, o tuviste un bebé en los últimos meses?
5. ¿Tienes o has tenido un trastorno de la alimentación?

A health professional should read them before other people use the app.

## Has somebody validated a generator like this one?

We found no trial that tests a complete generator with rules. What exists evaluates plans written by language models:

- Coaches rated the plans of GPT-4 higher than the ones of Gemini, and the plans improved with more detail in the request (Havers 2025, text).
- For people with health conditions, the plans of GPT-4 were safe but not precise, and too careful to be effective (Dergaa 2024, text).

So each rule can have evidence, and **the complete program does not**. The app must not say that the program is scientifically proven. It can say which evidence is behind each decision.

## Sources

| Source | DOI | Type | Read |
| --- | --- | --- | --- |
| ACSM 2026 | 10.1249/mss.0000000000003897 | Position stand, 137 reviews | Text |
| Pelland 2026 | 10.1007/s40279-025-02344-w | Meta-regression | Abstract |
| Currier 2023 | 10.1136/bjsports-2023-106807 | Network meta-analysis | Text |
| Ramos-Campo 2024 | 10.1519/jsc.0000000000004774 | Meta-analysis | Abstract |
| Schoenfeld 2019 | 10.1080/02640414.2018.1555906 | Meta-analysis | Abstract |
| Iversen 2021 | 10.1007/s40279-021-01490-1 | Narrative review | Text |
| Nuzzo 2024 | 10.1007/s40279-024-02009-0 | Overview | Text |
| Behm 2024 | 10.1007/s40279-023-01949-3 | Narrative review | Text |
| Lopez 2021 | 10.1249/mss.0000000000002585 | Network meta-analysis | Text |
| Lopez 2022 | 10.1111/obr.13428 | Meta-analysis | Text |
| Benito 2020 | 10.3390/ijerph17041285 | Meta-analysis | Text |
| Robinson 2024 | 10.1007/s40279-024-02069-2 | Meta-regression | Abstract |
| Halperin 2022 | 10.1007/s40279-021-01559-x | Meta-analysis | Abstract |
| Singer 2024 | 10.3389/fspor.2024.1429789 | Meta-analysis | Text |
| Haugen 2023 | 10.1186/s13102-023-00713-4 | Meta-analysis | Text |
| Nunes 2021 | 10.1080/17461391.2020.1733672 | Meta-analysis | Abstract |
| Kassiano 2026a | 10.1249/mss.0000000000003968 | One trial | Abstract |
| Kassiano 2026b | 10.1519/jsc.0000000000005659 | One trial | Abstract |
| Ferrari 2026 | 10.1055/a-2980-6473 | One trial | Abstract |
| Chaves 2024 | 10.1055/a-2256-5857 | One trial | Abstract |
| Scarpelli 2022 | 10.1519/jsc.0000000000003558 | One trial | Abstract |
| Scarpelli 2025 | 10.1007/s00421-025-05817-y | One trial | Abstract |
| Enes 2024 | 10.1249/mss.0000000000003317 | One trial | Abstract |
| Enes 2025 | 10.1080/02640414.2025.2459003 | One trial | Abstract |
| Enes 2026 | 10.1519/jsc.0000000000005747 | One trial | Abstract |
| Barsuhn 2025 | 10.1152/japplphysiol.00476.2024 | One trial | Abstract |
| Camargo 2026 | 10.1152/japplphysiol.00284.2026 | One trial | Abstract |
| Nuzzo 2024b | 10.1007/s40279-023-01937-7 | Meta-regression | Text |
| Halonen 2024 | 10.1111/sms.14739 | One trial | Text |
| Huang 2025 | 10.1016/j.jesf.2025.07.006 | Network meta-analysis | Text |
| Grgic 2020 | 10.1186/s40798-020-00260-z | Systematic review | Text |
| Steele 2023 | 10.1080/02701367.2022.2070592 | Records of 14,690 people | Abstract |
| Pancar 2026 | 10.1038/s41598-026-40612-5 | One trial | Text |
| Rogerson 2024 | 10.1186/s40798-024-00691-y | Survey | Text |
| Bell 2023 | 10.1186/s40798-023-00633-0 | Consensus of coaches | Text |
| Grandou 2020 | 10.1007/s40279-019-01242-2 | Systematic review | Abstract |
| Ogasawara 2013 | 10.1007/s00421-012-2511-9 | One trial | Abstract |
| Tavares 2017 | 10.1080/17461391.2017.1298673 | One trial | Abstract |
| Encarnação 2022 | 10.3390/muscles1010001 | Meta-analysis | Text |
| Grgic 2022 | 10.3390/ijerph192114048 | Meta-analysis | Text |
| Spiering 2021 | 10.1519/jsc.0000000000003964 | Narrative review | Abstract |
| Bickel 2011 | 10.1249/mss.0b013e318207c15d | One trial | Abstract |
| Plotkin 2022 | 10.7717/peerj.14142 | One trial | Text |
| Hickmott 2022 | 10.1186/s40798-021-00404-9 | Meta-analysis | Text |
| Coleman 2024 | 10.7717/peerj.16777 | One trial | Text |
| Schumann 2022 | 10.1007/s40279-021-01587-7 | Meta-analysis | Text |
| Lundberg 2022 | 10.1007/s40279-022-01688-x | Meta-analysis | Text |
| Bull 2020 | 10.1136/bjsports-2020-102955 | WHO guideline | Text |
| Jayedi 2024 | 10.1001/jamanetworkopen.2024.52185 | Meta-analysis | Text |
| Naddafha 2026 | 10.1080/15502783.2026.2743880 | Narrative review | Text |
| Binmahfoz 2025 | 10.1136/bmjsem-2024-002363 | Meta-analysis | Text |
| Murphy 2022 | 10.1111/sms.14075 | Meta-analysis | Abstract |
| Slater 2019 | 10.3389/fnut.2019.00131 | Narrative review | Text |
| Helms 2014 | 10.1123/ijsnem.2013-0054 | Systematic review | Abstract |
| Helms 2023 | 10.1186/s40798-023-00651-y | One trial | Abstract |
| Morton 2018 | 10.1136/bjsports-2017-097608 | Meta-analysis | Text |
| Nunes 2022 | 10.1002/jcsm.12922 | Meta-analysis | Text |
| Van Elswyk 2018 | 10.1093/advances/nmy026 | Systematic review | Text |
| Frankenfield 2005 | 10.1016/j.jada.2005.02.005 | Systematic review | Abstract |
| O'Neill 2023 | 10.1007/s40279-023-01896-z | Meta-analysis | Text |
| FAO/WHO/UNU 2001 | [Chapter 5](https://www.fao.org/4/y5686e/y5686e07.htm) | Expert report | Text |
| Jensen 2014 | 10.1161/01.cir.0000437739.71477.ee | Guideline | Text |
| Riebe 2015 | 10.1249/mss.0000000000000664 | Expert report | Abstract |
| Refalo 2025 | 10.7717/peerj.19042 | Meta-analysis | Text |
| Fragala 2019 | 10.1519/jsc.0000000000003230 | Position statement | Abstract |
| Havers 2025 | 10.5114/biolsport.2025.145911 | Evaluation by coaches | Text |
| Dergaa 2024 | 10.5114/biolsport.2024.133661 | Evaluation by experts | Text |
