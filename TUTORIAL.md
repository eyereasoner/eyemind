# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> From data to proof

```text
Title:      From data to proof: a tutorial in Logic Markdown
Version:    eyemind 1.5.15
Date:       2027-01-02
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

In a side street there is a shed with four hundred tools. Neighbours borrow a drill
for an afternoon instead of buying one for a lifetime. It is run by volunteers, and
volunteers get questions. May Noor take the chainsaw home? What does Sam owe? Who
broke the drill?

In this tutorial you answer those questions by writing pages. Each page is ordinary
Markdown that a neighbour can read, and eyemind can run it and prove its answers. You need no
installation and no programming experience. Under every page is a link that opens it
in the playground. Press **Run**, change something with **Edit source**, and run it again.
Nothing you do there leaves your browser unless you share it.

<img src="assets/diagrams/data-to-proof.svg" alt="Data and rules meet on a page. eyemind answers the page and writes a proof. A separate checker compares the proof with the page." width="560">

| Chapter | The question in the shed | What you learn |
| --- | --- | --- |
| [1. A page that answers](#1-a-page-that-answers) | May Noor borrow the chainsaw? | facts, rules, questions |
| [2. Say what you expect](#2-say-what-you-expect) | Did we write the rule we meant? | expectations, checks |
| [3. What is not written down](#3-what-is-not-written-down) | What is on the shelf? | `not` |
| [4. Days and money](#4-days-and-money) | What does Sam owe? | dates, counting days, exact sums |
| [5. Follow the thread](#5-follow-the-thread) | What must come before the course? | recursion |
| [6. Something without a name](#6-something-without-a-name) | Which locker? | `some` |
| [7. One of the two](#7-one-of-the-two) | Who broke the drill? | `or`, `never`, `certain`, `open` |
| [8. Names that travel](#8-names-that-travel) | Whose Noor, which saw? | links, properties |
| [9. Facts from elsewhere](#9-facts-from-elsewhere) | Where is the saw? | RDF data |
| [10. Words that promise more](#10-words-that-promise-more) | Do I need gloves? Can I lift it? | SKOS, QUDT, OWL, SHACL, ODRL |
| [11. News that keeps coming](#11-news-that-keeps-coming) | What came back broken? | messages, one by one |
| [12. Do not take my word for it](#12-do-not-take-my-word-for-it) | Is the answer right? | explanations, proofs, checking |
| [13. Prove it and keep it secret](#13-prove-it-and-keep-it-secret) | Are you old enough? | selective disclosure |
| [14. One logic, many tongues](#14-one-logic-many-tongues) | Can my colleague use Prolog? | the other languages |
| [15. Take it home](#15-take-it-home) | And now? | command line, library, limits |

Each chapter takes a few minutes. The first seven teach the language, and the others build on them. The history at the end of each is there because
these ideas are older than computers, and the people who had them make good company.

### Why Markdown?

From the eleventh to the nineteenth century, sailors and merchants around the
Mediterranean spoke a language that was nobody's mother tongue. It was mostly Italian, with
Spanish, Arabic, Turkish and Greek words. People used it for trade and diplomacy, and called it *lingua franca*. It
was no match for the poetry of any of those languages. It was good enough for everybody
to agree on the price of a cargo.
[Mediterranean Lingua Franca](https://en.wikipedia.org/wiki/Mediterranean_Lingua_Franca)

Markdown has a similar place today. Programmers write it, and so do people who
have never programmed. Language models read and write it. John Gruber, who published it in 2004, wanted it above all to be
[as readable as possible](https://daringfireball.net/projects/markdown/). Logic Markdown keeps that
aim and adds one thing: a list on the page can be a fact or a condition with an exact meaning.
So the person who knows the rule, the program that applies it and the person who has to live with the result
can look at the same page.

The dream behind it is older still. In 1706 Gottfried Leibniz looked back on a plan for a language so exact that in any dispute
"one could always say: let us calculate".
[Leibniz's universal characteristic](https://en.wikipedia.org/wiki/Characteristica_universalis)

And the shed? The Rotary Club of Grosse Pointe, Michigan, says that it started the first
tool library in 1943. Berkeley has had one since 1979.
[Tool library](https://en.wikipedia.org/wiki/Tool_library)

## 1. A page that answers

*May Noor borrow the chainsaw?*

The shed has one rule about dangerous tools: you follow a course first. Here is that rule, with what we know.

<!-- file borrow.md -->

```markdown
# Who may borrow what?

A member may borrow a tool after a course that covers it.

## Facts

- member(Noor)
- member(Sam)
- followed(Noor, chainsaw course)
- covers(chainsaw course, chainsaw)
- covers(chainsaw course, hedge trimmer)

## Rules

### mayBorrow(?person, ?tool) if

- member(?person)
- followed(?person, ?course)
- covers(?course, ?tool)

## Questions

- mayBorrow(?person, ?tool)
```

<!-- run borrow.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA31RsU7DQAz9FctZUumoxJolgoERqTCwZHEvDomUO6M7pwFV_Xd0l1RtQbDZes_P79lHPGB1bzDKFCxjdURPjrHCvYQg89a1aFD5U7HCAt56AUdfsIAw96R14xv_AI7dnsM1SKAiI1CnHIDAyhQig_akYOXAIcKg2zRcFPBEVmOq71ah8lkkbK76V3K57WQcZeY2EwzYngYfaV7lM2VRL39AF-6_pJ7bdwYNg3OcDGR7L9PIcamLFPExJyzrDw5RvIE6Jd3A0N1EWOFb25eZ347rs4lFb12-mzjqIP58n7_WNx5PBp206Xt4-gZ14Naq2QEAAA)

<!-- answer -->

```markdown
## Answers

### mayBorrow(?person, ?tool)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)
```

A **fact** is a relation with values between parentheses. You choose the word. A **rule** has its conclusion as
a heading, the word `if`, and its conditions as the list below it. `?person` is a variable: a blank to be filled in, and the
same blank everywhere in the rule. The conditions `followed(?person, ?course)` and
`covers(?course, ?tool)` share a course, and that is how Noor reaches the hedge trimmer, which nobody mentioned with Noor's name.

Under the headings `## Facts`, `## Rules` and `## Questions`, eyemind reads the lists, and the rule headings that start with `###`. Ordinary
sentences are for people. Give them a paragraph of their own, with an empty line before it.

**Try it.** Let Sam follow the chainsaw course. How many answers do you get?

<details><summary>Answer</summary><p>Add <code>- followed(Sam, chainsaw course)</code> to the list under <code>## Facts</code>. There are now four answers: two people, two tools each. The rule did not change.</p></details>

**Where it comes from.** Aristotle described a deduction as speech in which, "certain things having been supposed",
something different from them "results of necessity". Replace *speech* by *page*, and that is what you have just run.
[Aristotle's logic](https://plato.stanford.edu/entries/aristotle-logic/)

**Next deck:** [Three generations](https://eyereasoner.github.io/eyemind/examples/deck/family-md)

## 2. Say what you expect

*Did we write the rule we meant?*

A rule can be clear and still be wrong. So write down a few cases you are sure of, and let the page test itself. A
ticked box must be an answer. An empty box must not be.

<!-- file expect.md -->

```markdown
## Facts

- member(Noor)
- member(Sam)
- followed(Noor, chainsaw course)
- covers(chainsaw course, chainsaw)

## Rules

### mayBorrow(?person, ?tool) if

- member(?person)
- covers(?course, ?tool)

## Questions

- mayBorrow(?person, ?tool)

## Expectations

- [x] mayBorrow(Noor, chainsaw)
- [ ] mayBorrow(Sam, chainsaw)
```

<!-- run expect.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA3WQQQvCMAyF_0pILxtUwesuA0GPgnpUD7WLOFgbaTs3Ef-7WCd2greE9728JHe8YjGT6Ll1mrC4o1WGsEDqL6TD1FQoMVAfsEAhYKl08Hu7txMwZI7kshWzy5N-q0xsT9w03FEVAQn6rGrrVQeaW-cpIpqv5Hz2I33Z_BUkBGzahvy7FmDUbc7OcZeVF3KerYQyMDc51KfRYoOcJpWfhLdjGL9uyYea7eeufwEDvoiPUYlj1x8S1_jeGL-DFNgqM9LxIdFw9Xo6Pp6mzOa_kAEAAA) and it refuses to answer:

<!-- answer -->

```text
eyemind: expect.md: line 22: Logic Markdown: unmet expectation [ ] mayBorrow(Sam, chainsaw)
```

A condition has gone missing from the rule, and now everybody may start up a chainsaw. Nobody would notice from Noor's answer, because
Noor's answer is right. The empty box catches it.

**Try it.** Repair the rule.

<details><summary>Answer</summary><p>Put back the condition <code>- followed(?person, ?course)</code>. Both boxes hold, and the page answers again.</p></details>

Sometimes you do not know the answer in advance. Eleven people come to the chainsaw course, and a trainer takes four.
A check asks of every answer whether it makes sense. Do the trainers have room for everybody, and would one trainer less be too few?

<!-- file trainers.md -->

```markdown
## Facts

- comes(chainsaw course, 11)
- perTrainer(4)

## Rules

### trainers(?course, ?number) if

- comes(?course, ?people)
- perTrainer(?group)
- ?number = floor(?people / ?group)

## Questions

- trainers(?course, ?number)

## Checks

### trainers(?course, ?number) only if

- comes(?course, ?people)
- perTrainer(?group)
- ?number * ?group >= ?people
- (?number - 1) * ?group < ?people
```

<!-- run trainers.md -->

[▶ Run this page with a check](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA6WRTWvCQBCG_8owe9lItAQ8BW0OBe8tHr2s61iD2Z2wH21F_O8S3RgRBKG3Yd6PeZY94g-WRY6eo9OE5RGtMoQlBqdqS85PzAZzDPQXsEQhYKF08Cu7smPQbMhLvVO19eoXNEfnKYeiyDq1Jbe8dshp1gWEgK_YkL_OAvoLsuqTlY1mTS6Dent_YdBb4rahx_rq23FsL9vUAHPYNsxOpgS8wc10AfmM5EPNNr3kOUryf-xI718hZ9sc_o8_SrjwPu9TnSx7fQxFNphmgwdPORredB-IpzPUVFUS3AEAAA)

<!-- answer -->

```text
## Answers

### trainers(?course, ?number)

- trainers(chainsaw course, 2)

## Check results

- [ ] trainers(?course, ?number): fails for 1 of 1 answers, shares only comes and perTrainer: trainers(chainsaw course, 2)
eyemind: trainers.md: line 20: Logic Markdown: failed check trainers(?course, ?number)
```

Two trainers take eight people, so three would stand outside. The answer does follow from the rule, but the rule is wrong.

**Try it.** Repair this rule too.

<details><summary>Answer</summary><p>Round up: write <code>ceiling</code> instead of <code>floor</code>. Three trainers it is, and the check holds.</p></details>

From here on, most pages check their own answers. How good such a check is, you can ask as well: `eyemind --test-checks` makes mistakes
in the rules of a page and lists those that nothing on the page notices.

**Where it comes from.** In 2002 Ward Cunningham made Fit, in which customers wrote examples in an ordinary document and
the cells turned green or red. Programmers still had to connect each document to their software. Here the rule and its test
are on one page.
[Framework for integrated test](https://en.wikipedia.org/wiki/Framework_for_integrated_test)

**Next deck:** [A travel discount](https://eyereasoner.github.io/eyemind/examples/deck/discount-md) ·
[How many pizzas do we order?](https://eyereasoner.github.io/eyemind/examples/deck/pizza-order-md)

## 3. What is not written down

*What is on the shelf?*

Nobody keeps a list of tools that are *not* on loan. We conclude it from the list of those that are.

<!-- file shelf.md -->

```markdown
## Facts

- tool(chainsaw)
- tool(drill)
- tool(ladder)
- onLoan(drill, Sam)
- onLoan(ladder, Lena)

## Rules

### lent(?tool) if

- onLoan(?tool, ?person)

### onTheShelf(?tool) if

- tool(?tool)
- not lent(?tool)

## Questions

- onTheShelf(?tool)

## Checks

Every tool is in one place: on the shelf or with somebody.

### tool(?tool) only if

- 1 = count(onTheShelf(?tool)) + count(onLoan(?tool, ?person))
```

<!-- run shelf.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA21Ry07DMBD8ldXmkohQqddIqAcEp16gHHMxzla2cHYr22mJqv47ivMgKtw849mZ8fqKZ6y2JQbpvCasrsiqJawwGHLHTdtgiZG-I1aYZfCqdAw11_wIUcTl2ijLQV2KhWm8de4XOtU05BMW3oviUVDCQbVrdtSVsCdWxRCQZfDeOQrjOQNHHPPd4FmAPY4VptnElrA7kQ_CxTwh_GHoMLzifi41G7kBssS1_ZT-1lGIVjjMWXduk-zZkP5Kmpcz-T55gw1gGYQJTk5pqkAYoiFIOwXxcLHRQJCWPqXpN3PjVS8Qdv1SeAtPoKXjmP-pUcDDcvXfNoqa8VZiK83wqXj7AS_tm53wAQAA)

<!-- answer -->

```markdown
## Answers

### onTheShelf(?tool)

- onTheShelf(chainsaw)

## Check results

- [x] tool(?tool): holds for 3 answers, shares only tool
```

The rule for `lent` is there to leave out *who* has the tool: `?person` appears in its condition and not in its heading. A condition
with `not` may only use blanks that another condition fills in.

`not` means that the page gives no reason to believe something. It is a strong word, since it treats the list
as complete. For loans that is reasonable: the volunteers write down every one. For
`not allergic(?person, bees)` it would be reckless. An empty field is not a no.

**Try it.** Sam brings the drill back. What do you change?

<details><summary>Answer</summary><p>Remove <code>- onLoan(drill, Sam)</code>, and the drill is on the shelf. You took a fact away and gained an answer, which only <code>not</code> can do. It works the other way round too: a new loan takes an answer away.</p><p>Keep one loan on the page. eyemind refuses a relation without any fact or rule, because it could be a typing mistake.</p></details>

**Where it comes from.** A timetable lists the trains that run and says nothing about the others. In 1978 Raymond Reiter gave
this way of reading the name *closed-world assumption*, and in the same volume Keith Clark worked out when a failed search may count as a no.
[Clark, *Negation as Failure*](https://www.krichardson.me/files/naf.pdf)

**Next deck:** [A day of track repairs](https://eyereasoner.github.io/eyemind/examples/deck/routes-md)

## 4. Days and money

*What does Sam owe?*

<!-- file costs.md -->

```markdown
## Facts

- today(2027-03-20)
- loan(Noor, chainsaw, 2027-03-18)
- loan(Sam, drill, 2027-03-17)
- price(chainsaw, 12.50)
- price(drill, 0.10)

## Rules

A loan has the day it began. Two days later the tool is due.

### costs(?person, ?tool, ?total) if

- loan(?person, ?tool, ?from)
- today(?today)
- price(?tool, ?perDay)
- ?days = ?today - ?from
- ?total = ?days * ?perDay

### overdue(?person, ?tool) if

- loan(?person, ?tool, ?from)
- today(?today)
- ?from + 2 < ?today

## Questions

- costs(?person, ?tool, ?total)
- overdue(?person, ?tool)

## Checks

Whoever is overdue has had the tool for at least three days.

### overdue(?person, ?tool) only if

- loan(?person, ?tool, ?from)
- today(?today)
- ?today - ?from >= 3
```

<!-- run costs.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA51TXUvDQBD8K8vlJdUkJBGpBGsQxUfBD_AlL2dua4KX23J3aS2l_11ySUhVVOjTwc7sZHaG7NiaZUnADLW6RJbtmOINsoyVZKyJGsECZvHDsox5Htzx0ppCFSoES4Jv_TRO52F8FqbxrBtK4sq_J9IBlBWvleGbAEZOcjFxnngTgNC1lAf43OErXZfoT-tJGp3HB8iwFUdJNy2U58FjK9HZunbqUHEDtkIQfAu1hVd84yqC5w11EwOSW9SOYIkk1AZEi1Gv5YE73M9XqA2pAPKO4x7L5QzqZX--u-IHaampmU3p5O458D7yVqhvByB3lhbQcyHsRRziPtlBjnIyro1GaY1atPjNxfEWHQSnkMLl4GaI96FFY2tSQ_N_BtQRfjE2qN1UWL47qZeKcI26K2BYcc1VXEzlLEkDtyCRGwu20uhaNdF_IZCS2-OT-NIFXC3grFBsH7CGRPdvsP0nN3-NxzcDAAA)

<!-- answer -->

```markdown
## Answers

### costs(?person, ?tool, ?total)

- costs(Noor, chainsaw, 25)
- costs(Sam, drill, 0.3)

### overdue(?person, ?tool)

- overdue(Sam, drill)

## Check results

- [x] overdue(?person, ?tool): holds for 1 answer, shares only loan and today
```

Three times ten cents is thirty cents. That sounds obvious, but many programs answer 0.30000000000000004, because
they count in binary fractions. eyemind adds, subtracts and multiplies
decimals exactly. A division that never ends, such as 25 / 3, is rounded after at least 34 digits. Square roots, logarithms and sines are
rounded sooner, and end in an exponent such as `e0` so that you can tell.

The page has to state what day it is. That is on purpose: the same page gives the same answer tomorrow, and its proof stays
valid. One date minus another is a number of days, and a date plus a number of days is a date again. eyemind knows how long February is.

**Try it.** Give everybody a discount of ten percent. Then make today the 21st. What changes?

<details><summary>Answer</summary><p>Write <code>- ?total = ?days * ?perDay * 0.9</code>. Noor pays 22.5 and Sam 0.27. Keep the spaces around the operators. A day later Noor pays 33.75 and Sam 0.36, and Noor is overdue too.</p></details>

**Where it comes from.** In 1585 Simon Stevin, who is assumed to come from Bruges, published *De Thiende*, a booklet in Dutch for surveyors, measurers of
tapestry and merchants. Stevin did not invent decimal fractions, but helped to make them everybody's business, and thought that decimal
coins were only a question of time.
[De Thiende](https://en.wikipedia.org/wiki/De_Thiende) · [Simon Stevin](https://en.wikipedia.org/wiki/Simon_Stevin)

**Next decks:** [Which school trip can we afford?](https://eyereasoner.github.io/eyemind/examples/deck/school-trip-md) ·
[Who may borrow another tool?](https://eyereasoner.github.io/eyemind/examples/deck/loan-limit-md), which counts loans ·
[What did the stall take?](https://eyereasoner.github.io/eyemind/examples/deck/market-day-md), which adds up sales ·
[Which number squares to minus one?](https://eyereasoner.github.io/eyemind/examples/deck/complex-md)

## 5. Follow the thread

*What must come before the chainsaw course?*

The chainsaw course asks for the power tool course, which asks for the safety evening. How long can such a
chain be? A rule does not need to know. It can use its own conclusion.

<!-- file courses.md -->

```markdown
## Facts

- needs(chainsaw course, power tool course)
- needs(power tool course, safety evening)
- needs(welding course, safety evening)

## Rules

### before(?first, ?course) if

- needs(?course, ?first)

### before(?first, ?course) if

- needs(?course, ?middle)
- before(?first, ?middle)

## Questions

- before(?first, chainsaw course)

## Checks

Some course asks for the first one, and the last one asks for something.

### before(?first, ?course) only if

- needs(?next, ?first)
- needs(?course, ?something)
```

<!-- run courses.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA51Sy2rDMBD8lWV9iUEN9OqLD4Xe2159Ua21LSLvFq0cJ4T8e6ntPHAohd7E7MxoZ9gT7rF4NqgyxJqwOCHbnrDAWoaopNveocFEh4QFZhm82jppxRU_ARM53dSd9ax2hFlg4EtGipBEwgLlN_LDzIDahtIRaE_sub3jjhSc5_Z3YsVZBu9DIJ3fGXxSI5E2ZeOjJgPl8j_45n7j8uI48_L_qnvvXJjTraXX0bTj20CavPDS24q8KvAieumo3k2KD-lpGYLVnUIjEVJHMBmAMBmw7CYo2Bm5EVV6Sp3ndvtXTuFwXIdlOqS7oh5LuNrnFePZYC_u53rw_A0zo1n5WQIAAA)

<!-- answer -->

```markdown
## Answers

### before(?first, chainsaw course)

- before(power tool course, chainsaw course)
- before(safety evening, chainsaw course)

## Check results

- [x] before(?first, ?course): holds for 4 answers, shares only needs
```

Two headings with the same words are two ways to reach one conclusion. The first starts the chain. The second makes it one link longer.
eyemind repeats the rules until nothing new appears, so even a chain that bites its own tail comes to an end.

**Try it.** Let the safety evening need the chainsaw course. What comes before what?

<details><summary>Answer</summary><p>Add <code>- needs(safety evening, chainsaw course)</code> to the facts. The run still ends, and one of the answers says that the chainsaw course comes before itself. So nobody can ever start it.</p></details>

Can the page catch that mistake? Ask `before(?course, ?course)`, and the answers are the courses that come before themselves. A question
only reports them, though. To make the page refuse, say what can never be. `### never if` is a fuse: when its conditions hold, the page answers nothing.

<!-- file timetable.md -->

```markdown
## Facts

- needs(chainsaw course, power tool course)
- needs(power tool course, safety evening)
- needs(safety evening, chainsaw course)

## Rules

### before(?first, ?course) if

- needs(?course, ?first)

### before(?first, ?course) if

- needs(?course, ?middle)
- before(?first, ?middle)

### never if

- before(?course, ?course)

## Questions

- before(?course, ?course)
```

<!-- run timetable.md -->

[▶ Run this impossible timetable](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA52RMU_DQAyF_4rlWxrpQGLNko0d5i7X3AuclPOhs5OCqv53VKUNbRmQ2Cy_z8_P8oFnbp88a5lqD24PLCGDW7aUYWE34jFH9mz4NG7ZOXoOvelWtvJAAkTd9O8hiYY99WWqCk8fZY9KVsp4bjU_8C_Nk4YB9kWYIUnerthbwdPdouYUwjl6nUboUjvaYSgVm25IVc1Td0YpDdeRu8vuhWv-O51TjONy3v3oKi3Oghl19bnAq9HtRS8T1FIR_Yvmo-dc4ulffPwGGTT6y8sBAAA)

<!-- answer -->

```text
## Answers

The facts and rules contradict each other, so no question has an answer.

The rule never if on line 18 says that this cannot be: before(chainsaw course, chainsaw course).
```

Remove the third fact, and the page has no more complaints: no course comes before itself.

**Where it comes from.** In 1976 Maarten van Emden and Robert Kowalski showed that repeating rules until nothing changes gives
exactly the smallest world in which all of them are true. The procedure and the meaning turn out to be the same thing.
[*The Semantics of Predicate Logic as a Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/kowalski-van_emden.pdf)

**Next deck:** [What rests on this work?](https://eyereasoner.github.io/eyemind/examples/deck/open-web-md)

## 6. Something without a name

*Which locker?*

Every booking gets a locker. We do not know which one yet, only that there is one.

<!-- file lockers.md -->

```markdown
## Facts

- booked(Noor, chainsaw)
- booked(Sam, drill)

## Rules

### locker(?person, ?tool, ?locker) if

- booked(?person, ?tool)
- some ?locker

## Questions

- locker(?person, ?tool, ?locker)

## Checks

Nobody has to share a locker.

### locker(?person, ?tool, ?locker) only if

- 1 = count(locker(?anybody, ?any, ?locker))
```

<!-- run lockers.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42QwWrDMAyGX0XIlwS8Qq-BkcNgx8K2ay6urZEQWxqWsy2UvvtIk27rabsJSZ--H53wHZu9RZUpe8LmhOwSYYNR_EhZdymgxUKfBRs0Bh6dL9pxx3dwFBkpVAeRbMH3bmB1H_WvyYtLFkIeYqwXwhh4niLpWhtYDVX7RlmFLbRFJFpo134Nw-uN53bv4lFJdN3fDE8TaRmEt4x_ODbooSc_XoiDHCXM0DuFIqC9ywRuu7L7b3DhOH-n38M9eJm4VFfM8bxILCzVD1Z3jGeLScLyfjx_AfC6o6SaAQAA)

<!-- answer -->

```markdown
## Answers

### locker(?person, ?tool, ?locker)

- locker(Noor, chainsaw, *locker 1*)
- locker(Sam, drill, *locker 2*)

## Check results

- [x] locker(?person, ?tool, ?locker): holds for 2 answers, shares the rules of locker
```

The names in italics are made up for this answer. They stand for lockers that we know nothing else about.
Which locker it is depends on the other values in the conclusion, here the person and the tool.

**Try it.** Give each person one locker, however many tools they book.

<details><summary>Answer</summary><p>Make the heading <code>### locker(?person, ?locker) if</code>, change the question and the check in the same way, and book a second tool for Noor. The tool is no longer in the conclusion, so both bookings lead to one locker.</p></details>

**Where it comes from.** The Norwegian logician Thoralf Skolem replaced "there is something" by a name built from the things it depends on. eyemind
does the same behind the italics.
[Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

**Next deck:** [Somebody's parent, somebody's invoice](https://eyereasoner.github.io/eyemind/examples/deck/existential-rules-md)

## 7. One of the two

*Who broke the drill?*

It was fine on Friday. Noor had it on Saturday and Sam on Sunday, and on Monday it is broken. Must we know who it was before we send the bill?

<!-- file broken.md -->

```markdown
## Facts

- group(Noor, garden group)
- group(Sam, garden group)

## Rules

### broke(Noor) or broke(Sam)

### pays(?group) if

- broke(?person)
- group(?person, ?group)

## Questions

- certain pays(?group)
- certain broke(?person)
- open broke(Noor)

## Checks

Both people who had the drill are in the group that pays.

### certain pays(?group) only if

- 2 = count(group(?person, ?group))
```

<!-- run broken.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA22RQWvDMAyF_4pQLglkhe4YGIENehysvebixVodakvGdraV0v8-5qRbSnuzn8T73kMn_MRmXWOUMfSEzQlZOcIG34MciFdOY42JvhM2WBSwUX2KHXf8APsgoy9fRUINexU08SRV_8OdcjezjosCtqOlOL0LyKRsVIGE-btTrroseHWMZTsZwPAx4ae11lOIwgvmrNTQXhHfRoppEJ7D9xSSGvjKeqnfuosnXkadfV8M9Yds-izJgCfxluDLCBilIRkCHQZrQQWCgbOQaZCMShm_utS8lwmE7fGv8yM8QS8jp_J-16pjPNfoRP9eEM8_Iki_0N0BAAA)

<!-- answer -->

```markdown
## Answers

### certain pays(?group)

- certain pays(garden group)

### certain broke(?person)

No answers.

### open broke(Noor)

- open broke(Noor): broke(Sam), pays(garden group), never broke(Noor)

## Check results

- [x] certain pays(?group): holds for 1 answer, shares only group
```

A heading without conditions has no `if` and simply states something. This one says that Noor broke the drill, or Sam did, or perhaps both.

The garden group pays, whoever it was. `certain` asks what holds in every case. `open` asks for a case in which
something does *not* hold, and describes one after the colon. An open case is often the more useful answer, as it
tells you what to go and ask.

Sam turns out to have been abroad. Under `## Rules`, add the heading `### never broke(Sam)`. Now `certain broke(Noor)` holds, by
elimination. Note the two ways to say no: `not` is "we have no reason to think so", and `never` is "it is false".

An amount can be unknown too. The repair needs a switch and a battery. Neither costs more than 12 euros, and there are 30 in the jar.

<!-- file repair.md -->

```markdown
## Facts

- part(switch)
- part(battery)

## Rules

### price(?part) >= 0 if

- part(?part)

### price(?part) <= 12 if

- part(?part)

### enough(jar) if

- price(switch) + price(battery) <= 30

## Questions

- certain enough(jar)

## Checks

Pay the highest price for every part, and it is still enough.

### certain enough(jar) only if

- 12 * count(part(?part)) <= 30
```

<!-- run repair.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RsU7DMBBAf-V0XhIIVVO2iMKAxAzMXYxzrQ2JHdnnQlT131ESN2So2Hzy0_M7-YRHrMoCg4teEVYntLIlrNBTJ41ftTUWyPTDWKEQ8CIVh53d2TvopOcsfBtWOp_nD8lMvs8HRAh4jw2F6Syg80ZR9jRwOTxuYQ1mv1BNF1fhhy2Um_9osi4edPYpff6HjYYUCLdpvgQOzvt1ynyLFNg4mzZT5Fkau7Qm8FmT-hqpV9kDawJtDpoCT3bYOw90JN-PkQVIW4NhMAECm6ZJxtUl-8pD4GzTzzuUG7gB5aLlbLH1HI_nAltXD9-F51-VhkwpygEAAA)

<!-- answer -->

```markdown
## Answers

### certain enough(jar)

Yes.

## Check results

- [x] certain enough(jar): holds for 1 answer, shares only part
```

Nobody has looked up a price, and the answer is certain all the same.

**Try it.** Go back to the broken drill, and put Sam in the paint group. Who pays?

<details><summary>Answer</summary><p>Change the second fact to <code>- group(Sam, paint group)</code>. No group is certain to pay any more. Ask <code>open pays(garden group)</code> to see the case in which it does not.</p></details>

**Where it comes from.** If one of two things holds, and each leads to the same conclusion, the conclusion stands. Stanisław Jaśkowski and Gerhard Gentzen
gave this step its place in logic in the 1930s, in systems that follow the way people really argue.
[Natural deduction](https://plato.stanford.edu/entries/natural-deduction/)

**Next decks:** [Beetle](https://eyereasoner.github.io/eyemind/examples/deck/beetle-md) ·
[Five pigeons and four holes](https://eyereasoner.github.io/eyemind/examples/deck/pigeonhole-md) ·
[Can you finish something that has no end?](https://eyereasoner.github.io/eyemind/examples/deck/endless-lamp-md)

## 8. Names that travel

*Whose Noor, and which saw?*

So far `Noor` was a word on our page. Another shed may have another Noor. On the Web, a name that everybody can
share is an address, and Markdown has had a tidy way to write those for years: put the name in brackets and its address
at the end of the page.

<!-- file names.md -->

```markdown
## Facts

- [followed]([Noor], [chainsaw course])
- [covers]([chainsaw course], [chainsaw])
- [type]([saw 7], [chainsaw])

## Rules

### mayBorrow(?person, ?tool) if

- [followed](?person, ?course)
- [covers](?course, ?kind)
- [type](?tool, ?kind)

## Questions

- mayBorrow([Noor], ?tool)

## Checks

Every tool can be borrowed by somebody.

### [type](?tool, ?kind) only if

- mayBorrow(?person, ?tool)

[Noor]: https://example.org/people/noor
[chainsaw course]: https://example.org/tools#ChainsawCourse
[chainsaw]: https://example.org/tools#Chainsaw
[saw 7]: https://example.org/tools#saw7
[followed]: https://example.org/tools#followed
[covers]: https://example.org/tools#covers
[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
```

<!-- run names.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42TTW-CQBCG_8pkuWDCR7WHRi4mNe2xSXsFDguMlQgzZHcRifG_N3xYbLWmpyU7z7s8O5M9ir0I5o7QXKsURXAUJEsUQb9or8yEIwwejAiEZcGrTI2OKCIXwg0XBTeYxXb4xqxiB8J0K3PSsoGUa6UxnvVgyntUOravyheJETVthbEddszT73JElgUfdYF6-LaglO0zK8WNvapQaSYHVoa5mEG-uZKckOHvP93GTQdWu5yyS5n-xGm_t3ivUZucaWzF5HHuxKAx0ustprsefdmjaqGrQSoJEoSkz2EGSQuaS0w4a73z_W4ZAFPRft_vzw505UEmgK0xlQ58Hw-yrAr0WH36FXJVoE_MKqKrwdzOdAdraz2y6x69CP8rFdE43Huwls1TRNPs7rFnqBMZZnmPHpCIhs4OZOD7TdN4zWPPzZfLpf-w8BcLV2UbV7dk5MElbXWJiMTJESVn3QMRpy9S1_OQPAMAAA)

<!-- answer -->

```markdown
## Answers

### mayBorrow([Noor], ?tool)

- mayBorrow([Noor], [saw 7])

## Check results

- [x] [type](?tool, ?kind): holds for 1 answer, shares only [type]

[Noor]: https://example.org/people/noor
[saw 7]: https://example.org/tools#saw7
[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
```

The address is the name, and the word in brackets is only how we show it. If another page writes `[N. Peeters]` with the same address, the
two are one person. eyemind compares addresses and never visits them. A relation can have an address as well. `[type]` here is the property that
the whole Web of data uses to say what kind of thing something is.

Something that has no address can still have a name on this page alone, such as `[the torn glove](#glove)`.

**Try it.** Delete the last line of the page and run it.

<details><summary>Answer</summary><p>eyemind stops and asks you to give <code>[type]</code> an address. It cannot help with a mistake in a plain word or in the address itself: <code>Nor</code> is simply somebody else, and has followed no course. The boxes of chapter 2 are there for that.</p></details>

**Where it comes from.** In March 1989 Tim Berners-Lee proposed a web of notes to CERN, where knowledge kept leaving with the people who had it. The arrows between the notes had labels
that said what kind of link it was. The Web that conquered the world mostly dropped the labels. On this page they are back.
[*Information Management: A Proposal*](https://www.w3.org/History/1989/proposal.html)

**Next decks:** [Is Socrates mortal?](https://eyereasoner.github.io/eyemind/examples/deck/socrates-md) ·
[Whose umbrella is this?](https://eyereasoner.github.io/eyemind/examples/deck/lost-umbrellas-md)

## 9. Facts from elsewhere

*Where is the saw?*

The shed already keeps its stock in a database that publishes RDF, the Web's common form for data. We should not
copy it by hand.

<!-- file stock.ttl -->

```turtle
@prefix : <https://example.org/tools#> .

:saw7 a :Chainsaw ; :shelf "B2" .
:saw9 a :Chainsaw ; :shelf "C1" .
:drill3 a :Drill ; :shelf "A4" .
```

A section `## Data` says which of those facts the page wants, and what to call them.

<!-- file fetch.md -->

```markdown
## Data

- chainsaw(?tool) is a [chainsaw]
- shelf(?tool, ?place) is [shelf]

## Facts

- followed(Noor, chainsaw course)

## Rules

### fetch(?person, ?tool, ?place) if

- followed(?person, chainsaw course)
- chainsaw(?tool)
- shelf(?tool, ?place)

## Questions

- fetch(?person, ?tool, ?place)

## Checks

No chainsaw in the data is left out.

### chainsaw(?tool) only if

- fetch(?person, ?tool, ?place)

[chainsaw]: https://example.org/tools#Chainsaw
[shelf]: https://example.org/tools#shelf
[saw 7]: https://example.org/tools#saw7
[saw 9]: https://example.org/tools#saw9
```

<!-- run fetch.md stock.ttl -->

[▶ Run this page with its data](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA4WS0WvCMBDG_5Xj-qLQKW4DMRtzm7JHYXu1PoT0uhbTXGnS1SH-7yO11aGobyH53Xffd5ct_qAYhWi5KhWh2KKROaHAhJxKB3mMITraOBQYBDCXTkYmMnegUpkZK-ve1DHrPmQWJCy725VHbEo62b-HMC20VNRwy-Zh5XWCAD6kcnavmbDWXFPcWzCX4aEFKK5KS_224KvSZPfnABqXvWlBpWUTwmmz5ET4AJ5rn0W6FKG18VmRdRmbzvs1I23JLCW1bvgFHx1kBlxKEEsn_XQ0JQ64coMu4umk2ejfY7JbbY8rEZA6V1gxHNJG5oWmAZffQ19gg1kLRaZdzjW4ITwpaxhfJ2U9bsHJLXASGQxRcV5I48eKYnn4i9axWg-c08fP-FqUlGQbEPB8WfYFmikK7wMkiC4mPIFoUkCE7_cResxDk0vQbNRCcZlp_eCxuT_9Z94e9wzuVrsQc469c9z9AW23OZZhAwAA)

<!-- answer -->

```markdown
## Answers

### fetch(?person, ?tool, ?place)

- fetch(Noor, [saw 7], B2)
- fetch(Noor, [saw 9], C1)

## Check results

- [x] chainsaw(?tool): holds for 2 answers, shares only chainsaw

[saw 7]: https://example.org/tools#saw7
[saw 9]: https://example.org/tools#saw9
```

The last two lines of the page only give the saws a short name. Without them the answer shows their full address. In the playground, **Edit stock.ttl** below the page
opens the data. Move the first saw to shelf D4, and run again.

Another shed may publish the same facts as JSON-LD. The page does not change by a letter, and neither does the answer.

<!-- file stock.jsonld -->

```json
{
  "@context": {"@vocab": "https://example.org/tools#", "@base": "https://example.org/tools"},
  "@graph": [
    {"@id": "#saw7", "@type": "Chainsaw", "shelf": "B2"},
    {"@id": "#saw9", "@type": "Chainsaw", "shelf": "C1"},
    {"@id": "#drill3", "@type": "Drill", "shelf": "A4"}
  ]
}
```

<!-- run fetch.md stock.jsonld -->

[▶ Run it with the JSON-LD data](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42SS0_DMAyA_4rlXoYUNvGQ0HoZMMQRCa7LDiZN10IaV03KQFP_O0rbbWjVNm5t_PnzI9ngF8ZXAh3XldIYb9BSoTHGVHuVjYsEBXr97THGKIIn8iSttJegMsqto_Vo5pnNBeQOCBbb02VAXKZN2sUFzEpDSrfcog0sgyeK4JmUd50zZWN4rZPRC3MldiVAcV05fdEnvNVGu-47grbL0azUlWMr4LBYeiDegUP3YKRjI_RtvNba-ZzttvdTjfQp80yrz5Z_4X0HuQWfaUjIU9iO0akHrv14O-Lhptman_1k58rurySGzPvSxZOJ_qaiNHrM1WoSElw07yFp-8s5BbdEIGkNd6dJWt_14PQcOJUWBSouSrJhrRgvdm_ReVaf4w_H1vx5jxtpASTeK7bhRGIMG4n3X6zoPfxIPF5Qogip7-T0GVRiI_pCq4rKLOCLcABttTzp8rtZO6v_KXvrbq9toFtcG3i83nqHmun_NfOrI5qkyo25GYiewvHA8nArsQmSpbSNtNgsG4EFJ2H12PwCUSN-KSIEAAA)

<!-- answer -->

```markdown
## Answers

### fetch(?person, ?tool, ?place)

- fetch(Noor, [saw 7], B2)
- fetch(Noor, [saw 9], C1)

## Check results

- [x] chainsaw(?tool): holds for 2 answers, shares only chainsaw

[saw 7]: https://example.org/tools#saw7
[saw 9]: https://example.org/tools#saw9
```

eyemind reads Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD, Jelly and the data embedded in web pages, and
[converts between most of them](https://eyereasoner.github.io/eyemind/BOOK#18-rdf-formats).

**Try it.** A relation with an address can read the data directly. Remove the line about `shelf` under `## Data`. What must the rule say instead?

<details><summary>Answer</summary><p>Write <code>- [shelf](?tool, ?place)</code> in the rule. The answers stay the same. <code>## Data</code> lets you choose a friendlier name, and shows at the top what the page takes from elsewhere.</p></details>

**Where it comes from.** W3C published the first RDF recommendation in 1999. Its idea is small: say everything in sentences of three words, a subject, a
property and a value. That is also what `[shelf](?tool, ?place)` is.
[RDF Model and Syntax](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/)

**Next deck:** [Reminders for overdue loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-md)

## 10. Words that promise more

*Do I need gloves?*

A catalogue files chainsaws under saws, and saws under sharp tools. It leaves the conclusion to you.

<!-- file kinds.ttl -->

```turtle
@prefix : <https://example.org/tools#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

:chainsaw skos:broader :saw .
:saw skos:broader :sharpTool .

:saw7 :kind :chainsaw .
:drill3 :kind :drill .
```

<!-- file gloves.md -->

```markdown
## Data

- kind(?tool, ?kind) is [kind]
- under(?kind, ?wider) is [broader transitive]

## Rules

### wearGloves(?tool) if

- kind(?tool, ?kind)
- under(?kind, [sharp tool])

## Questions

- wearGloves(?tool)

## Checks

The catalogue files the kind of such a tool under something wider.

### wearGloves(?tool) only if

- kind(?tool, ?kind)
- [broader](?kind, ?wider)

[kind]: https://example.org/tools#kind
[broader transitive]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[broader]: http://www.w3.org/2004/02/skos/core#broader
[sharp tool]: https://example.org/tools#sharpTool
[saw 7]: https://example.org/tools#saw7
```

<!-- run gloves.md kinds.ttl --skos -->

[▶ Run this page with SKOS](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA5VSTWvjMBD9K8P40oDXTtuFgiibhV3ouSW32AetPYlFZMlIcpyl5L8vI9vN0jYtvUma9zFvNM94QHGdore9qwjFMxrZEgrcaXsgn7U1phjoGFBgksBvGWRhCvMN9srUV6tgrU5hxZcFKA8bPpVc701N7ipWUlgNqiY3Iv44K2tyEJw0XgV1oJIVkwSeek1-PCcwkHQPsYfRZQFqe8n5jd_GN9J1wJhyMak_9uSDssaPKm_0J9ivhqp9xKwbgkoGqe2uJ9gqTR5CQ9Ef7BZ8XzUgo8noDt62FBpldhDzZpezWKP_fhJoHlT5aojMGccsoAmh8yLP6SjbTlNm3S5nHZ8woDDvDXtkiTwfhiEbbiPnZrn8ni9vcr-3Pq-so2Qirl94Z7GvKRTm_8_4qOUIW1urmSIHuPsYLYe7wmCKlW07afhjUWxe1pfz-ywEfV7fn52jrTqCgPvLsj8gK8yM5DAT-rO0kVcYUTVSGe4-cufxC37JCiPeqcypJwHOBSLu2FmMqbVTWt_OpXjjdzyVpxRbW3NqTJHVUQTX0-kfhBy_ktwDAAA)

<!-- answer -->

```markdown
## Answers

### wearGloves(?tool)

- wearGloves([saw 7])

## Check results

- [x] wearGloves(?tool): holds for 1 answer, shares only kind

[saw 7]: https://example.org/tools#saw7
```

The data uses SKOS, a vocabulary for thesauri. There `broader` is one step up, and `broader transitive` is any number of steps. With the option
`--skos` eyemind works out the second from the first. Switch it off in the playground, and the gloves stay at home.

*Can I lift it?*

One supplier weighs in pounds and another in kilograms. With `--qudt` every weight is converted to kilograms, every length to metres, and so on.

<!-- file weights.ttl -->

```turtle
@prefix : <https://example.org/tools#> .
@prefix cdt: <https://w3id.org/cdt/> .

:saw7 :weight "11 [lb_av]"^^cdt:mass .
:saw9 :weight "6.4 kg"^^cdt:mass .
```

<!-- file light.md -->

```markdown
## Rules

### light(?tool) if

- [quantity](?tool, ?weight)
- [value](?weight, ?kilos)
- ?kilos < 5.5

## Questions

- light(?tool)

## Checks

The rule compares kilograms, so the weight must be in kilograms.

### light(?tool) only if

- [quantity](?tool, ?weight)
- [unit](?weight, [kilogram])

[quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[value]: http://qudt.org/schema/qudt/numericValue
[unit]: http://qudt.org/schema/qudt/unit
[kilogram]: http://qudt.org/vocab/unit/KiloGM
[saw 7]: https://example.org/tools#saw7
```

<!-- run light.md weights.ttl --qudt -->

[▶ Run this page with QUDT](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42STW_UQAyG_4rlXFopJFpBqRhVLBIHDohDEeKSSdFs4m5GOx_b-dgPqv3vaCYpG0GLuCX249d-PX7EHbJFid5G1xGyRzRCEzJUcj2ESvdYYqBDQIZFAV-jIs8NN0VRQCYulsFadQnyPoVfQfMQhQkyHNsxU8JyTwm8zNmdUJHaiylWwnIjlfU5N37CDVxVV2MLuI3kg7TGj9rzhhPxcaBuk9PfBgIXFUFn9VY48pD01k5oX4K3EAaCsSvo6AOsCKQ5M9WzrqxRx_-1Fo0MM2fNk3SbZz0XMxhC2HpW13QkR8JbQ65ayzDEVSVtimpp-voh9qEw1mmh5E_qb6d6bqYljjqszmBl3br23UBa5P_aRE1Odt8Tys043L8rEsLNeey_6Z3txCpz9Wep7Kcv3DRe7OF67ukg9FZR5tOSfOHF_pobLDE_jEnPiaz5fWfjvnwVgjqf2oeto3t5AAY3Lwu_h4qbJ7Lrwwzev5Z9Jrs-1JnjhqVBgE03wHGxgEatfohdy_HuLtVr4X1iE_luRr6t3sBm_SeFp_ZUorZ9coElpjUhCy7S6Rd-SYlnVQMAAA)

<!-- answer -->

```markdown
## Answers

### light(?tool)

- light([saw 7])

## Check results

- [x] light(?tool): holds for 1 answer, shares only [quantity]

[saw 7]: https://example.org/tools#saw7
[quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
```

This page reads the data directly, without `## Data`. `[quantity]` leads from a tool to its converted weight, and `[value]` from that weight to the number of kilograms.
The check looks at the unit, because a number without its unit can mislead.

**Try it.** Somebody strong comes in. Let everything under 7 kilograms count as light.

<details><summary>Answer</summary><p>Write <code>- ?kilos &lt; 7</code>. The second saw joins the answers, under its full address, as the page has no short name for it.</p></details>

There are five such promises. They can be combined, and the proof covers their rules as well.

| Option | What it adds | See it at work |
| --- | --- | --- |
| `--owl2rl` | What classes and properties imply: whoever teaches is a person, and two names can mean one thing. | [People](https://eyereasoner.github.io/eyemind/playground/#example=people-owl2rl) |
| `--skos` | Broader and narrower, through a whole thesaurus. | [A thesaurus](https://eyereasoner.github.io/eyemind/playground/#example=thesaurus-skos) |
| `--qudt` | Quantities in one system of units. | [Quantities](https://eyereasoner.github.io/eyemind/playground/#example=quantities-qudt) |
| `--shacl` | A report on records that are incomplete or wrong. | [A directory](https://eyereasoner.github.io/eyemind/playground/#example=people-shacl) |
| `--odrl` | What a policy permits, forbids and demands. | [Research access](https://eyereasoner.github.io/eyemind/playground/#example=research-access-odrl) |

**Where it comes from.** On 23 September 1999 the Mars Climate Orbiter reached Mars and was never heard from again. One program had
given its results in pound-force seconds, and another had read newton-seconds. The numbers arrived safely. Their
meaning did not.
[Mars Climate Orbiter](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)

**Next deck:** [Science books for the reading list](https://eyereasoner.github.io/eyemind/examples/deck/reading-list-md)

## 11. News that keeps coming

*What came back broken?*

At the counter, every return is a small message. This is a log of three.

<!-- file returns.trig -->

```trig
VERSION "1.2-messages"
PREFIX : <https://example.org/tools#>

:saw7 :returnedBy "Noor" ; :state "sharp" .
MESSAGE
:drill3 :returnedBy "Sam" ; :state "broken" .
MESSAGE
:saw9 :returnedBy "Lena" ; :state "blunt" .
```

<!-- file jobs.md -->

```markdown
## Data

- returnedBy(?tool, ?person) is [returned by]
- state(?tool, ?state) is [state]

## Facts

- needsWork(broken, repair)
- needsWork(blunt, sharpening)

## Rules

### job(?tool, ?work, ?person) if

- state(?tool, ?state)
- needsWork(?state, ?work)
- returnedBy(?tool, ?person)

## Questions

- job(?tool, ?work, ?person)

## Checks

Whoever brought the tool back is on the job, and nothing broken is forgotten.

### job(?tool, ?work, ?person) only if

- returnedBy(?tool, ?person)

### state(?tool, broken) only if

- job(?tool, repair, ?person)

[returned by]: https://example.org/tools#returnedBy
[state]: https://example.org/tools#state
[drill 3]: https://example.org/tools#drill3
[saw 9]: https://example.org/tools#saw9
```

<!-- run jobs.md returns.trig --stream-messages -->

[▶ Run this page over the messages](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA41T227bMAz9FUJ-aQDHQdeHodqwYpd0KLB1WwKsA6I8yDFrO7FJQ5KbBkX-fZCVJY2xZnvT5ZxD8pB8Eg9CnsfCcmsWKOSTIF2jkGLJqU3qTMTC4aMTUkQRfNJOK1I0BIOuNYTZh83ZlWOuYrhq0FimAZQWZn--Id3MPdw67XCP7G4B2B3nXjOK4FovnA36hJjZOzars9TwCikGg40uzaD3WbXkYrCFNg1SSflgJzVpK7ThHMGS033sNZvV82TvQ7y_JXgcKjzuFAanPdgl8aNF60qmXU0vp7HDfyxwserAdwXjAxpIDbd54cAVCJ4JqV6svHFM3duS0xg0ZUDsipJyCG55xD2bnJ1DSv7DBqZqs_fiX3VFx26FkD2NZ7FC445FjgZEQuFcY-VohI-6bipM2OQjT7bRIRdFu2E5Be8QimaZKasKLk5iO8yFl9VruDwtq9eXikQsFlw3mnxLhZztVyUkaRNnyvywLz_Hk-nNt1tQ4jx5NazRWp2jVULR98n4-uYXSHj7csh33iZp9fo1yIMJoMQts1EC3oDsigUluulXAhJFX8fT6fvPY0UyVNfjTnV9TA2963N9uT3mFyTdo_rVC0yxnW9jUXPmzRgOrTOo633FYvsbq9n-nGQEAAA). Every message gets its own answer:

<!-- answer -->

```markdown
# Message 1

## Answers

### job(?tool, ?work, ?person)

No answers.

## Check results

- [ ] job(?tool, ?work, ?person): nothing to check
- [ ] state(?tool, broken): nothing to check

# Message 2

## Answers

### job(?tool, ?work, ?person)

- job([drill 3], repair, Sam)

## Check results

- [x] job(?tool, ?work, ?person): holds for 1 answer, shares only returnedBy
- [x] state(?tool, broken): holds for 1 answer, shares only state

[drill 3]: https://example.org/tools#drill3

# Message 3

## Answers

### job(?tool, ?work, ?person)

- job([saw 9], sharpening, Lena)

## Check results

- [x] job(?tool, ?work, ?person): holds for 1 answer, shares only returnedBy
- [ ] state(?tool, broken): nothing to check

[saw 9]: https://example.org/tools#saw9
```

With `--stream-messages` the page answers each message by itself, under its own heading, as soon as it arrives. The sharp saw of the first message needs no work. Nothing
of one message leaks into the next.

**Try it.** Sharp tools have to be cleaned. Which message brings the work?

<details><summary>Answer</summary><p>Add <code>- needsWork(sharp, cleaning)</code> to the facts. Now the first message, with the saw that Noor returned, gives a job as well.</p></details>

Answers given message by message come without a proof. To get one, let the page read the whole log at once. Each message then stays apart, and the page can also be careful about whom it believes. Three decks show how, with
the door of an office:

- [Whatever a message says](https://eyereasoner.github.io/eyemind/examples/deck/quoted-badges-md): the page knows what a message says without taking it for true.
- [Who may say so](https://eyereasoner.github.io/eyemind/examples/deck/signed-badges-md): messages are signed, and the page lists who may state what. The HR office may say who has clearance, and nobody else may.
- [Who has checked it](https://eyereasoner.github.io/eyemind/examples/deck/checked-badges-md): a message says what it may be used for, and head office signs that it checked a message for which the page has no key.

**Where it comes from.** Since 2013 a W3C community group has worked on streams of RDF. Its RDF Messages draft says where one message ends and the
next begins, which sounds dull until two sensors get mixed up.
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages)

**Next deck:** [Who may open the door](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-md)

## 12. Do not take my word for it

*Is the answer right?*

Go back to the page of chapter 1. This time, ask why.

<!-- run borrow.md --explain -->

[▶ Ask for an explanation](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA31RsWrDQAz9FSEvDtiBrl5MO3QstB26eFFsuT7wncKdHKeE_Hu5s0OSlnaTeE9P70knPGD1UGCQybeM1QkdWcYKd-K9zFvbYYHKR8UKM_gYBCx9wQLCPJDWjWvcI1i2O_a3IIGKjEC9sgeCViYfGHQghVYO7AMY3cbhLINnajXEulyF8hcRv7np38mmtpdxlJm7RCigHci4QPMqnyiLev4DunL_JQ3cfTKoN9ZyNJDsvU0jh6XOYsSnlDCv9-yDuALqmHQDpr-LsML3tq8zvx3XFxOL3rr8deKgRtzlPn-tbxyeC7TSxe-VJR_3IxmH528X27lW4gEAAA)

<!-- answer -->

```markdown
## Answers

### mayBorrow(?person, ?tool)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)

## Evidence

- mayBorrow(Noor, chainsaw) follows from member(Noor) and followed(Noor, chainsaw course) and covers(chainsaw course, chainsaw) (borrow.md, line 15).
- mayBorrow(Noor, hedge trimmer) follows from member(Noor) and followed(Noor, chainsaw course) and covers(chainsaw course, hedge trimmer) (borrow.md, line 15).
- member(Noor) is a given fact.
- followed(Noor, chainsaw course) is a given fact.
- covers(chainsaw course, chainsaw) is a given fact.
- covers(chainsaw course, hedge trimmer) is a given fact.
```

Sam asks for the chainsaw and gets nothing. A "no" deserves a reason too. Name what you expected, written as on the page:

```sh
eyemind --why-not "mayBorrow(Sam, chainsaw)" borrow.md
```

```markdown
## Why not mayBorrow(Sam, chainsaw)

- mayBorrow(Sam, chainsaw) does not follow from the rule (borrow.md, line 15): member(Sam) holds, but followed(Sam, ?course) does not.
- No fact matches followed(Sam, ?course). The only fact is followed(Noor, chainsaw course).
```

Now Sam knows what to do. In the playground, put `- mayBorrow(Sam, chainsaw)` under `## Questions` and ask for an explanation:
it gives the reason for every question without an answer.

An explanation is for a reader. A proof is for somebody who does not trust you. It holds every step, and each step looks like the rule it uses, with the blanks filled in.

<!-- run borrow.md --proof -->

[▶ Write the proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA31RsW6DUAz8FcssRIJIXVlQO3SslHbowuKAKUi858jPhFZR_r16QJSkVbvZuvP5zj7hEYuHDIOMWjMWJ_TkGAvci6pMW9dghsafhgUm8N4JOPqCBYSpIysrX_lHcOz2rLcggYkMQK2xAkEtowYG68igliNrgN62cThJ4JlqC7HOV6H0RUQ3N_0bubltZRhk4mYmZFB31PtA0yo_Uxb19Ad05f5L6rj5YDDtneNoYLb3Og4cljqJEZ_mhGl5YA3iMyhj0g307V2EFb63fZ357bi8mFj01uW7kYP14i_3-Wt95fGcoZMmfi_PDyrS4vkb5PN9jOABAAA)

<!-- answer -->

```markdown
# Proof in Logic Markdown

## Answers

### mayBorrow(?person, ?tool)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)

## Steps

### question 1(Noor, chainsaw)

Clause 7, line 23:

?person = Noor, ?tool = chainsaw

- mayBorrow(Noor, chainsaw)

### mayBorrow(Noor, chainsaw)

Clause 6, line 15:

?person = Noor, ?course = chainsaw course, ?tool = chainsaw

- member(Noor)
- followed(Noor, chainsaw course)
- covers(chainsaw course, chainsaw)

### question 1(Noor, hedge trimmer)

Clause 7, line 23:

?person = Noor, ?tool = hedge trimmer

- mayBorrow(Noor, hedge trimmer)

### mayBorrow(Noor, hedge trimmer)

Clause 6, line 15:

?person = Noor, ?course = chainsaw course, ?tool = hedge trimmer

- member(Noor)
- followed(Noor, chainsaw course)
- covers(chainsaw course, hedge trimmer)

## Derived facts

### question 1(?A, ?B)

- question 1(Noor, chainsaw)
- question 1(Noor, hedge trimmer)

### mayBorrow(?A, ?B)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)

## Calls

### question 1(?A, ?B)

- question 1(Noor, chainsaw)
- question 1(Noor, hedge trimmer)

### mayBorrow(?C, ?D)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)
```

Under `## Steps`, clause 6 is the sixth thing that the page states, after its five facts: the rule on line 15. Clause 7 is the question. The two
lists at the end are for the checker. They hold everything that was concluded and everything that was asked, so that it can see that nothing is missing.

Another part of eyemind, the checker, compares the proof with the page. It never asks the reasoner for help.

<!-- run borrow.md --prove-and-check -->

[▶ Prove it and check it](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA31RsU7DQAz9FctZUimpxJolgoERCRhYsrgXl4vInas7JwFV_Xd0Saq2INhsvefn9-wjjljdFRhlCIaxOqInx1jhTkKQaetaLFD5U7HCDN6sgKMvWECYLGnd-Mbfg2O343ANEqhID7RXDkBgZAiRQS0pGBk5ROh0m4azDB7JaEx1uQrlTyJhc9W_kpvbvfS9TNzOhAKMpc5Hmlb5mbKo5z-gC_dfkuX2nUFD5xwnA7O9l6HnuNRZivgwJ8zrA4covoA6Jd1At7-JsMK3ti8zvx3XZxOL3rr8eeConfjzff5a33g8FeikTd8ry0OQkUvybWksmw88fQNp36Pu6gEAAA)

<!-- answer -->

```markdown
# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### mayBorrow(?person, ?tool)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
```

*All* the answers: the checker also makes sure that nothing was left out.

Now cheat. The next link opens the same page with a proof in which every `Noor` has become `Sam`.

<!-- run borrow.md --check-proof forged.md Noor=Sam -->

[▶ Check a forged proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA72UTU_jMBCG_8rIuRTJQeoiWClSFZWiPQECethLLyaZNBaxp2s7DQj1v6MkLm3TlIJAe4qT-XrmnXFe2ZJFQ84slSZBFr0yLRSyiD2SMVSdqpRx5vDZsYgF8DcnUOIFWiNUuXDxTM_0GBSqRzTbRgGOqACROTQgIKHSWASXCwcJLdFYkO60Dg4C-CMSZ-tz6BMNbonMydb7VKjmNaOioArTxoFDkguprah8-salzT7omDa-HzrlmM4RnJFKYQ3Q4D2UBdr2HNQtXjYdDuIFGkuaQ1x3egIy22nBm3exNzH7xPEaos3ni9-XaJ0kvdbnUPmZZivOFKX19MIwyTF5CheGKGOctc_NdDMyc0w7072rnUBquKa5TOBGmKeUKu05xtpWaI7L0MWcCtXRvmPrlXzqcPFe65-XAIZ72WZ6UojSIvzmUEiN8Ossqr96KBhBE9Ggweg98hhkt8eDZS982eF5b1m_9SPYW7QDRAe2faf-F5e9X8N91b8k5E54r5p9Yw2OO_2Urn2APyVu78ZeoZFLTCFb_8s6qsdjDvGlvx4fbHT4iVF1LuB25u9evIkoiv-MP-EQX30fn61Wb43cVVbOBgAA)

<!-- answer -->

```markdown
# Proof check

The proof is **not valid**, so it establishes nothing.

## Failures

- derived facts of $md:mayBorrow/2 leave out struct('$md:mayBorrow', 'Noor', 'chainsaw'), which clause 6 derives
- the check does not use the step of struct('$answer:0', 'Sam', 'chainsaw')
- the check does not use the step of struct('$md:mayBorrow', 'Sam', 'chainsaw')
- the check does not use the step of struct('$answer:0', 'Sam', 'hedge trimmer')
- the check does not use the step of struct('$md:mayBorrow', 'Sam', 'hedge trimmer')
```

The names with a `$` are eyemind's own way of writing the relations of the page. The first failure says that by the rule Noor may borrow the chainsaw, and this proof
leaves that out. The others say that nothing on the page supports the steps about Sam.

**Try it.** Can you do better? Leave the page as it is, and edit only the text under *Proof to check*. If you get a proof accepted that lets Sam borrow the chainsaw, please
[tell us](https://github.com/eyereasoner/eyemind/issues).

Keep in mind what a proof does not say. It shows that the answers follow from the page. It does not show that the facts are true or that the rule is
wise. That remains our work, and it is why the page has to be readable.

It is also a good division of labour with a language model. Let it draft the page from a regulation. You read the page, eyemind
answers, and the checker checks. Nobody has to believe the model.

**Where it comes from.** In 1966 Nicolaas de Bruijn conceived Automath, a language in which a mathematical text could be checked by a computer. The
idea to keep the checker separate, small and suspicious has served proofs ever since.
[De Bruijn, *The AUTOMATH Mathematics Checking Project*](https://pure.tue.nl/ws/portalfiles/portal/4304253/696505.pdf)

**Next deck:** [Can I get there before the doors close?](https://eyereasoner.github.io/eyemind/examples/deck/pickup-md)

## 13. Prove it and keep it secret

*Are you old enough?*

A shed that lends chainsaws may ask whether you are an adult. It has no need for your year of birth. Can Noor prove the one without telling the other?

Three parties each write a page. The town hall knows when Noor was born, and signs it.

<!-- file birth.md -->

```markdown
## Facts

- born(Noor, 2001)

## Credential

- issuer: town-hall
- holder key: 24edce178acef7771196a623744abcfc21cd38677b5ad84afb80231906b2f5b1
- valid from: 2027-01-01T00:00:00Z
- valid until: 2027-12-31T23:59:59Z
- seed: town hall demo seed
```

<!-- run birth.md -->

[▶ Sign the fact](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA0WQu2rEMBREf0VcNwnYQVd-yFYbSJlqq-BGj2tsIksgy5uEZf892BsITHU4DMPc4AoKS9jiniyBukHQK4ECs6Q8v6wOSsj0nUFBUbA3bfM2hjFUzMQUnt5jTCUTnOPzQYuCvSZyFPKi_UNbtm2npFiOX6GatfcHnKN3lNgn_SgmGnKWUPba0iSlRBw63YlaNo02drICrav7TkrTatc3ejI9FzUOvDNiag0efVftF8emFFfFBBey4lhxvHCuznz8O3vIi_-TUFQ1XkSt2kG1wyltRO6xlR1bmaM1nnAMcC9hje64Bu6_qwOEmDYBAAA)

<!-- answer -->

```json
{
  "@type": "Credential",
  "issuer": "town-hall",
  "key": "4502c663cfde5f6e7a267a8d735c9f9277e071ab6dcf95d62297fd654f0ae977",
  "id": "0c1ca3205b251f4d473d2fdfda41ba54",
  "holder": "Noor",
  "holderKey": "24edce178acef7771196a623744abcfc21cd38677b5ad84afb80231906b2f5b1",
  "validFrom": "2027-01-01T00:00:00Z",
  "validUntil": "2027-12-31T23:59:59Z",
  "digests": [
    "27dc46ae290c74fc2277a2fa8be2e1afc788bd58316927d4db584e9a347baeed"
  ],
  "signature": "fe4533a5f8139262147457caccd9723ebbe40b3d7ae14c8d60e28d9de8e3280a2415a685425cd277d6fa9aae6d23f6e7456a41f90fc635504c1275097fea970a",
  "claims": [
    {
      "claim": "born('Noor', 2001)",
      "form": "born('Noor', struct('ls:commitment', 'cca8e79318817a3419635b667fdfde8eb19857b43e952ba9a9123bda3bd209cb'))",
      "salt": "e5e5eacb23bfcaee365d736dd0c2f578",
      "openings": [
        {
          "position": 1,
          "value": "2001",
          "blinding": "0fa3e7dfb58e0758f62a0519705886a73b2b0a042a6603253b300e528538c664"
        }
      ]
    }
  ]
}
```

<!-- made birth.json by birth.md -->

This is a *credential*, and only Noor gets it. The number after `ls:commitment` is a seal: it belongs to 2001 and to nothing else, but nobody can
read 2001 in it. The signature covers the seal, and the *holder key* is Noor's, so that nobody else can use the credential.

In this demonstration the `seed` stands for a secret key, and `at` for the clock, so that you get the same answers as printed here. A real secret key stays in a file of its own.

The shed publishes its rule on a page of its own, and Noor uses exactly that page. Whoever was born more than eighteen years before 2027 is certainly an adult.

<!-- file rule.md -->

```markdown
## Rules

### mayBorrow(?person, chainsaw) if

- born(?person, ?year)
- 2027 - ?year > 18

## Questions

- mayBorrow(Noor, chainsaw)
```

Noor adds whom the proof is for, and what has to stay hidden. The *nonce* is a number that the shed chose for this one occasion, so that nobody can use the proof again.

<!-- file noor.md -->

```markdown
## Presentation

- audience: tool library
- nonce: 7f3a19c2
- hide: born
- seed: noor demo seed
- at: 2027-03-20T12:00:00Z
```

<!-- run rule.md noor.md birth.json -->

[▶ Make Noor's proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA21UTW_jNhD9KwJz8AawF-TwW4du0QK9FCjaIr10ncOQHCZqZTKQ5KRBkP--kJTY8aK6iDPv8c0Hh3xhj6wVWzbW4xCJtS-s4IFYy4ZjT58PiW3ZRP9NrGVXV82fx57GfdmXq6ur5oDPP9VhqE-fvjzQMNaybeI9dmXEp-umyzNt14Q6lDP-5ZlwuJ79wME2u9XR_NAIt6o2fxxpnLpaxnX7OcZvtQ4fAuwL27JYDw9YZjZrv54SL7UO3yf--0AjlQln6VUZj6mjEqltplr7pu_CgMPzjJS6uG2WKHyE2XXfJWqXWmZrJEptM4dpEh3qYi-SU7vUteNyB_xGQMt5y_nf-8Jet6f0QjdM95__GWs5Z_iyL02zZz9Ozw-0Z22zZz8PlKhMHfZ7tl3RbhyPNKzwVJ_K7h77M_ovPa-Q0hyiMTLmRDobsgjGoktW6uizB2uJW4HBpJi9TgbA25yMVpkjeWvP8dIqyKOIKIHrAFpklZSVCXLKCZUIqNVpw33t03uC83F9B_z6niEoSpGEdRgpW2uF8AYNSKsUhpgjiJikM9YGjckpzMFxkMJzEyDrIE66j9h36ZehHt50l96LHRc3S-OX3l9w_ypT138gC9hJcQOy1b7V_kxO3R2N0zgzv86e2Qc2RWWQwPNoVY4A1iJkdIGABOZonQtJOymMB5tUCtop8iiVDThPCJuVbt8ijN1dwek4vB13JqWlRJ2dkB4MCGWVthFjTN6CpBBI8SCTRRIqumQ4gUs-kSMJjiMoodE4rUDHBNYmk9Ejkkkg5xlQ2qAS2fMcjdSaqyjAau5tJvSW46ny2GN3-Fj4y_o7YWu-y7XezIe82TbAubh-U1iZuQ7_Rxyn4RinT5t-bGM9HLrpQGXabJtNjOjIeimcExalEt5IHYyx85iRoyC80zYoSV5DQI9egAwJZUjAfQyb68v4I_bTGp80acIYQIYckUganaw0KfEIWVt3sa0-UOnK3cfyL1qwsh7q2C3vCGsbsb3EHrE_0vuAcfFBfcVD35XUlbu3m5VRkk05aEfcapcNINfCW66dM2hlgMCRK0BjuAQtg-ScNDgtXTRGrSO1fq_vy9t1sdi3-_I6vz63r1t2qGl-ftjrN97myQTyBQAA). It is long, and meant for a computer. It begins like this:

<!-- answer -->

```json
{
  "@type": "Presentation",
  "conclusion": "mayBorrow('Noor', 'chainsaw')",
  "rules": "e45b7ca78083bb80f1d7f7bcd5abbdfc6af4db7a89d6c299e673a03046401dc5",
  "audience": "tool library",
  "nonce": "7f3a19c2",
```

<!-- made proof.json by rule.md noor.md birth.json -->

Search the rest for 2001. You will not find it, only the seal, and a proof that the number under it is small enough. Then the shed checks it, with the same rule and
a page that says whose signature it trusts, and for what.

<!-- file shed.md -->

```markdown
## Verification

- audience: tool library
- nonce: 7f3a19c2
- trust: town-hall, 4502c663cfde5f6e7a267a8d735c9f9277e071ab6dcf95d62297fd654f0ae977, born
- at: 2027-03-20T12:00:00Z
```

<!-- run rule.md shed.md --check-proof proof.json -->

[▶ Check Noor's proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA6W9W49lx7Em9leIPg8aAdQgIyPjxgePYQN-MWDYxrEfPDoPcckY0UN2C93knJEF_fdB7BZJSYe9BihDDy1W1V6194pcmRHfrf787r-8-wa-fvfpw48f87775s_v3vv399037z7--N3999_Xu6_f_XD_6w_vvnn3T__01f_543f30-_f__79P_3TP331vf_pf_rw8eOHf_13_-GP9-OnD--__ir_4N--_-T_-tuvvu35sd99FR8-vv_l-__hT9c__na-vteWr373-Qtf_Q9fgX6-6lf_x4_30w_ffnj_6fPLf_kd_9uHDx__5hf8_v27r9_lh-__6O_np9998x9_fuOf_nDrH9_4_30_ftvfps-lP1_Zf6xv7_u833z1w4cP33313bfx0T_-ab7z_sPry9LoYLnnSz98_PHTD_OT__r-d3_w7777-qtDayczZtel5iu-WVxLkNLatshdAh5c2UbFe5t0MZ1efk3k69edeb2RH7553Y3fLfzdXv8M-5u1vlnr__n9-3d_-Ze_fP3u-w81n-p3v8s_3PzPv_vjxw8f-t3X7z7_-0u5Xv_97__fTx_e__LB__z791999ft3_-MPf_rj_f27b776_bv__eP9dN__8Pk-vPv68_fzw_v87sdPry_ND_1y038zd_03X3_1m5_u-29--_OrPr7WwusF91BIuuhSjNDVUNISWeQR1cnep0JcrTi32WVBX7gOnwWV9PM1fyrK58v-XWF--pFXdT5__-cK_fxBPt6673_41r97vbH_OF_96qs_f_7nH-7E__zzz_715Z9_4ttPn368H3_6_X8t99_9xH--f_r87f-_S-Dvf299vuhKSMe9KDZBnzqCtbu6_EA4nb970R8-fFc_vdmp1K9883_96d3ucysviHreFhEAY-eNco5Hdm7IQmWRIC893qFrI9ji2E0Bf3ft_-LffVv_y8cP3__12q_lC79b8M-vtftavv_m5_-v9z98-93fvAD27xD-eeM3ZN-Q_f0L6tv_dD_98LdV_Pz1LZWH_W5bKadzbxHf7Rp3X_BOUY0iRWDbUqeC9FxzPBJ-b_3-3U9X-5e_-W2fvv1P7_2HHz_-dWn0PYTo1ApomzccOSTpmWWy8UbcswJL_MJJLV53a1ldvbh1-T5AzkpnU9YWKW4398u1cdbJIfYDbauTkWidhC20TPq6yfKf3uRf5p9_-Wltf-fffv-FZZ1_s5a_-Wr97bJ6X_e__uMXP_l3P_z1waVL1zM2Rqffi0wlyFUrd5Po39WkP3z8a71fm_pPe8OnHz7-mD_8u9989-mb_PD999_-8P19_8Nrz0jXK4agCuJ4wBgpmGWW89UbYEoSB6_RDjc32BjlGLWXZfzmt7_91Tvx6Yf7xy_ciNmT_vHTxof60z-soz__8n9_vrWvl_3y9b98_bfL7nXQzPL4efX8yvv6-OHD67b-9eqf3-jPl_3Lz5vtXOrbT3PE_Xoxf76Jn282xe4VxQhwpY6nc6qAi2U2bt_EJGHxWnUB50RFRs7KvRjsf1fD-PbzQ0Xnb774Ojo-_Xfu0T-8K0-FlNh5V5hs0j6Ex7vXApO7KdbdjWYYuu0k5GWVhQu3LK2_3fz--gvWXzdAclm6T5lCSKcBYtBRK0wuPqEsVMnH3W1dKagVabSNj13Af3th-OuFlQ-DJe-mSohtGXDu4QQ4XHi7N53Am-Uqd6VsS2ARIEs4_G8u_P_99I6ZLXujzPImtMV8pY2PzLkna6_2ZcKq7g2xwBfGajiutK_Av73wT-9YGK8m5W0q98JSKr2aHZ-PktgsRWeLEG-7xKvSOOrg3Kn8Zbn-_Xr-75Q2hEvSuor6ZvpiVYClwTfwlJX0AliptEJaW3JRsHVtuvfA_nJprdO4iZ2EQ_DKpjxOetCueXU1IXMjLaQI48XZXZd3A3T2l0tbd5-SPaUiR-daqMX7gB_akV6wJaBpn8o0JO41B8SyQsbwL5c2rlRukNhdrEawda4WZ2sRrwW07DLu5ICpROzSWq5nozfdL5c2ANUDpIBNLvGRi0mWRtIA4sYeTMVgLGK2Tl9t4IVCCmlvLK3mgYDYDkKn0_FetsbIQDbfYD3LLLigkCw1s0gJBFdhXaQvlxanithnb-mwaIis6nt5H24-kTt9KqS1fa_TIrrFsJIdCPdDaR1lZWf20steirUKBNFC6Wpg0HYMA2tIu14MuS71Abti9eXSEtRKVM1M8pXOHHYXbcDemEeuw96dGmSBESLZNDtXI1rb-nJpb20JQYlQWcd2gnNyxN1IXGR0tmm24YLd7LG3-D3gcdkc8Y2lbZW9RJNAby67BrvVYAXs0rvTEJaZz6cTMNkGTjvWvlrudPXLpc2GvTY41i5epAbTCXHeJDjt1uaNdaHSei2h-Vj32oE0B19fLm0zYAVIsATKPVo6O_RhiYqC5eeuiMurNmwPW2G6vbfT7caHDdkyefvCZoK7wBvVrjAw-bol6ey7JJQ5aoPHIqPaGtudBOvLpfUAhlintM8-0Ray5nTQ3VvQyH1LC8c9We13e-wyN1zGS_OtG3LSWVM-MGRIV6ey-fXgJ8PoeASG7dq282KfxZrLj0umM_T9cmmZdVnApkSxnrV98XSu1yHlW2eW45BLopTNEnvTglNlDQ355dLi8sWHLjLu0JVVwbmOdx1Vqc302haw71GtmHu5pZpKclueh6eWrslKjbV3hIUepXNjLWbZuIhVs7eeXtfmAxyLg67JjcJNXy6t9m0Csua2vg61GGaP3H4InDmF-UiWoOfRsrugdIsGhF_jt27IZqIZdC8j2dpHQe_enlZ2MRyLQEVzN1f6JQ8-LQmufjcofLm0qsAJTankcrxmx_GzkoKbbErgbrKXHUTQiAsbrm5edGrZ-XJp9-oSdzuqQHlsQe3cGWsv3qnT1uS2YnA9S12hUI-rllzZ8vDUniavraxkVqSHVM7r6dmwQWqvm9Ga3bMllxDCzAwXpDBXPZSWFPcBXercQUZoYLb5JMcMaKdLt1ti7OiMYEa2RN8ktxjWW9uo4GKjaVxcCH23Vd7lgQzQJMuULxDJMWLU1IsI53AIZEniw4Y8_WX1tU3byyp3XXIEXWs-o7TtzHb02aELXEgQpGivDLCHsxZkwcpi0ZWxMMh3EV_ATF4i4YHZcixYU9Ni9WbSRjoDLewvl3abWqxIznPo9PE6Kh17SpDTV2abrnQAXzdoY9PJo17oYYRfLm1aKx-c7QtYy0uXAhGQQIPTCbsivWtdxlUdXn4KtPzmFX7rWbsMVgltukS6FRbS8pVhnhKyttCgBORkl-8--xwgua2WrefiQ4d8QVoVcm2ts1VX35jtDJIQpvO5dQyEQu8pyVq24QSXnbUK_Mul9UgW2RYrIZhi9pFYwQNSeZfq4Z2XgWVHXtTFQiyejOsuvw8bsqkDRBXDuXo3gez22HbgTMuncAuBxagADtWVzvlXapbEw1m7ysLbTkFoBWCxAHho3hkSjm9uI1ptdeUAYJVgzcx5NgbRG0srpHwX3FwMp29Bw-V0RImyVOOM3Fw7BA4Tbj8RpYu2bHH3fCitWuD2JZJrrzIsbsg6OymdpvfxgjJXvEvjLjy7JZpmviOML5dWCPJSU_IlKfWr6Zs2UFTPICjkGAyRQDdoRVmZnItNzMv64amNXEnOl7Cit88cFHJ4zTTSIsc6ZPZjrea9bJE5Xk7m7mPxsCHz2SUOrnBy0e5s4XWAz7rX1ibpvajJrpZRe0jMkjpCS6-eN5bWcl3UQQsvZmFFnRl47FxEmx3aaTm48a67RFZIefvVYlZcZQ9nLbYvteiZHBzvqsXSiYcSFlxaMffJ65wlQnZM82An3tq8dn25tOw7UiNPzIMFAaB5BGw3y0I2XbzgNUcaz2hXcvhU97S9N_TLpdV9eSdPP9Egkmf6mxlxs9VcDWtmrk4sPZ1QMR-L_QIfkF_pDn4ubc1T6RCAZBYs24kZXLwGI2AnuhDkF3J5GDh7cWqe2K1671uHn9yicyhtMciazr9XipheJ8dFWMWJBXetPDs777U4QWeD--kvl3bJXdforGPXaR3HvqlNuBxAtPdVs7NxzbRc67ZhQPcOE4Z4QKN82V5ItY_69aqY0fssp1ApkiuFxDogVcTROzv-VuF22FghXy4t5NzdFtN4NdN5T4c4HYP7OlL79h1AJwzyNRmuNZD5yQL4lQ3sl9Kq9V6unRinpl8BJq5Y3HOVhluvGfbeXcuIAmlVMZHM0PVWyGKa4ViJtUB1DVjXXlENFB14u85d-3gIX9kFuvzK3nMWdPvCh7n2MgTZAVReSLAY6hxytjNQXu_SPBa9oOawZ6dIX2dZkfXRh7l2uTJWLXejg2T7rNVLSVvOTdziIH6m26GjO-4SqnVgOoNKiS-XNvfsuBQyh-hCMpKgaL2NS4LSIzwL8xYt8LN59dXg1bCvrscNGSpVQ6TOQFOzR1pqgE_DF8vvPDi-jiYj5i4yXI7NcQHf3CEL0YrhoK6XU1X4PVy60IBO2WxiKRenHtkLtIQxkpdZzuj78NQexk3uA4cvEeOG4oqTnq5iVQ4791pOfm4gs1cOMSlVsmk9bMhyd1Dk9KXKK5MN1pl2TPY6ngV6oO_0NmfGjrUWKVCtzafcH85aP5U7BJU0bcWK4bIuxj67L5vuAbdmPbq6hykq4D0ZgUrxa4f4zz29Oa6DjZ0hutzOnr2Mc9hEO23Msiiv3lpsgRqzNUvte8DwrWdti1ecmd_2wTy6SvveG7yHVTtxwC978k5ffQeqyyX3-r3N5zzRA2v58ikk5RXzhXkbTrYgVTkLVt15TLNVeHfMMIe4VmzX_DUE8-e5Nu2qoQmErTqIa6-duCkY1y6qaVEsiJFagPnwpUHxQAiuPWzIwwcTzUW2GUv2JonGPXchkVecKpaOGdyyhr4c8qAkT7Lmfhh-dOEx7bsLpk-VO4Nr34XrDvsZxHduU6qg5QUacnoB1taZbN9YWvdBLO6BhUf47KY5ZPbpCxpdmXu3YsbZly3PslO9KRlvH057mGvvabpa-xCk1crCzZs2S17mc_XgdRpwmTSPAmprNB1tBwR52JCHxN18NswN2S6K9xR4GWwZehvXsB0-4FMr3SW3fNFMi5XxKxf-ubT35poNwAfdHZ4zFRs44PjVM_zvuXf3PcKKVLp8CIrdJjv61w7xn9Eo31coh3dWXHJytr_eA4mgz_5zLpxLSxIXQYKcjYdwAJ_pK97aIXfhNaaz2rVR2zjcmizWPsM6Jux7dd8zK4DjrJuqx0QcRfthQ54tOw_MSd174Luwme4kNRx39LqLkTEtmXkr3r031l4ENsqSh7O26uS9qHnT3LoSM8pprzjZ809oH-ecG1b7lIei1roYJb8GGv1CaIgO8hfFvfC0byC0ok18t50-O3mzeb_m43V3hiZcUtYhwp7m2oKk5IMEuGaQjaolp2V0BzpDTvQRidtH4rpZmbpfWXbxvhVDluvCp1l4xlsXtsW9-aacSw63y06hs7sOrLNnoJ07-SqbNj8MP9eXLPDoqCPHzkDpu8G3A16PLcHet83ImEtHJwNHbHFuWfYw_MyYbd5d5HKN3Xb24Ax4FtOoKoZ7u37KpY_pHVQ4lA5t_TXe4RfIQhq6tHVOCfQjW6XhBVJEGp-7aifwHL01tPagybuFOwqkHp5aydmsFmL1Gdp7kx9a2jvXuWBI-2JoD1xDiJcyTdnxzHSbrG8sLc250UcDr6qvdTsNGWlZt_KgsJnRNZBGr6U7rx5zkLLrq8W_XNo5Wfp04XTca-GskyO6j8xkfqX3iYEquqe9Ke_rJ4hhCQa2fLm0B8WFVsetHrVHTWd5akecNsBb1TOPpp47T6sgR2hxSOQyeECjZLccN98iOMgVBNJd6meBEiLXPrmYc4jUdAVMceXLOlRfP5B6B2q6ClKWpRRcq3XIx9ELULMRg60tgItOAnGfM6jrJYPZJt_K_DBCBsNCQAYi50JZtLUD8kgHtSiYe4vHOnt7nxfnci3M7IEegNqQ2lt5C8hi8Vp-ZDVtokGi2Y7kJq29HQpRBoM36eOxIp4gi-YFq2O4vOkld-PWu7JkJrVYXjSk1LpdQ68Srj54BzIFrnzokAe2oa1xfSkBXhP2Y-kucVN6X7AhCVgBwntGVHIZ2uHipoenNpOQl-wrMkQeHw8PK99n7q74tT6zTTciqkRc44NOB9GAfb-xtHUwCemgobn50djDagy2WHFjx5wOA8_0Ut22GnqD3bMVE24_oFGLGvcdMUE4yll5nSM91dGGl9dEW4eBLgzSVk7hHhcIIRY9nbULRis22yONipBYuW9p3LAOjT5mRPdG0O4zoFdnXeBdBkQPT20sTVmxTkzL4VWIx9ZuUubex6_jHdBahk0VFj1OfGgl4WxwXy5tYxwb5SklNkLu3jTkcFhr6NYz9F2rVwvA3X2O32Toaruq8Vbm55BhL0BSqtsVqqdG25cOvHMhXK1c6x6QkMRIPBZ1KplLnkqboINKrrNHdDQIRm73W72ykm6uIORTSKTXNDVKT2L1npaRH9AozjrDwvC-UeirZ9vklcwSPeKOKl8yeHxg7ggNZYUDZ1SV-6lDxhk9MlNj6zlriEDFa3utJO5KEnh12bwTjE8UXN6yM0wv2MNZiyNicK3NRbRt92a8DCQWFqaBduMSbOC9p0m3fRqa2DT5zUCjK8H1jTMZ3HURsmsHLvZRBm0eQfLGGvaHZuBCVLONG2TnVnzYkCPQqrIK93UH3dlBB9kDhzAIiwETlhQEXbnK5Ae92QkxnwQ0TnCrcY7SyrLYfvZnndFRypVwr6-XlmNZDuVTtuPyKFiHt3wAGjtkYPRoxlq6o61ne_Ljl8ii1CiYrM6arTjyaAtem-lL8umsHXrhlh3oGpE4-3Czp09TLMYANUfvqmq50yvMcNjbc-dqfzMVPw39YHJMwqvROmEfHfx71XoNXzADADbKYHs0wohThWJ-LsSDNgoVoRJHOtadaCcudhTtWzDiJkBsWqQ0NJCA4sWL7cgZ8UTFO2hT3R1W0TXX6BGOmW7xvhSYdl_H2Wgt1knVtTLP4e224mFDZsEADzm7FsoMzmdwlE6FIW0ldQ1N3h2IZ8NIOoXtxYKibXvia1NpSxvytEYDr8AOTReTbs3Yy7dgNJp4q-S6K0fjjXHywhtLiwN_XW3P1SDmvNNEq_CevXVtBVpNo4_IE4dOgMqe3vRMz9v18NS6S4bDYW8ajThvXHfH4Jjd-2yAdci2rSH47iIQWGcmFb908mmuhbMbx16wR31aJJtkH-Q9NfEh58LVQESHpJGznc-QOj0-jAeVxfDk-9y0c-mmQM-cPZUw79hxI0mk6UZ53po-vVF3OFphPMy1--bqjSqVywY84bN8bTo1Hea1k34HiUlDTz06ZMexPRx_2nkrX3tkDCRUvFjtnhN8Fh_LI6Ps3CcY4Kgbsjv5hohRkmQG-gyYD8OPbGVBu564kT3XULxKSk43e2Sr0LbvaOdv4LKhQsZtEEvy7gegcdQCMAK6kzR0Z84AlXOMl4-CthK8NvXqHDh2v1RAJzw8twA8kHp8lZbiKVjLrLWKVCDZFM91zYsnT0Gfs0dow54zChMPviZPYlXkZWkX9z7p4j5nnUicRkNdTTYC2xJg2kmKZlKw15FMJJQ3lhZizbTTa1RiUdMO7s17XDa2cHdWntIYYmu7Ku49uMo0zm1w-EH2FmvhSkWXgplQkl02sKuno-amwybMwc2a1-4J1oa18IxC5-Gs7TocZijRI7VYKLBqmMPyuem3GUIXcllfPnvN8Ek7p8cCwIfSXthXcp7MwLkPIw_uwepi3r7J7FclA7ANYZKsGIfT7ebmgw98re3ZDwW2gZJoZd-cFmbp4DUdQ-efVcZZAzLcWVRXfGrNt9_aRsE9A1GssS201RkdViOnu1eMIJY5tEa1mbc6owb9MkjmHav2eShtykCHmJWRQS91_IviKOcg86I1451y2jm4qQvTIs-wRMEPEvM7qmjoHkk0iFDLrMgS2Kt2w73r-OiCJPchVfY5ApRaRxWfD1R8k-Byy1HzXLhlzccodjYYX7A9gIjdFuiocnQ4QsgDInvlA1_LhSUpA5Xp5maRZaukRkzP6KNNxTnm3bGnM8kR3A95Ncfvm89aTgPysibaA5IMRHwa-NwCCyzycRMMKZyj1g_AE4Owsrzq8wA0-qWhjzZT22Eez4kfz3g9blVr9IAkgQemJXLcA0_JGtE8I-lDacdNtt3R7BjJPXIXKySxTSMuV3Ucfm0y-_bAoz0oVSLcsF_RhfzSRi2BZR0hWwNLcdeQYOi88qoNJ7UC3baMWn06zOGK0RIsXmKIL0rMb4GrLuVG1XvCak_njsMvw1jkcuiIcZuM_2p7ikZv6qxF9WaVRZBUwCB9JyMVycoSYeVhIRxF5qrB2sptVC4uM2NTHeFR5z8wPwinaE8vAs7bs_EWwAISH4faOWA66FPs0aCb1a2rMoRXJ8jDWXuTe8tBi-OLR5ojYacoC2nuyZETcsxjjYdpl9ChI4XDfOB5UDTCGQ2InGpe7OKHh3gZe4yF6h04Hw91CDDAkO9bmk4Bdyb6g-dnDYwb-94O87oD-vgZEKgOMSHnXHVUQd5-oM5mA9yAkCOC7TdvyCP423XBIBQPycCmIyuarfSQr_GUaYId2Pf4rlSXvsWRvX7FDfELGgUWIy-ZgVmRRnKEQuC4wmdqgVp0Aa33bdSZ1WMeNK6491flGz-fXNdTduvuBBM6zGVDi_mQkQ6pOyTO5dV0HYxzZqKjyrbkej2hUSWmHZbLltO4ngbwGnSxRSCtezCNc9JbKROn07xzMKCu88DX1p7nRJ2810lj6B3NqXCbTlzzRXDGOLcUgkfXd2AfyXFLtbz1qeWeRngbjRZhcyOeHBIrK1cE3DvYGp-0EeXGGHXiQMRoEIXwPGzI1TCkmmUuUz9AL-SX-FaMJUwYFidto3Fmieym4_JqchetX_Fv_G1pw6Ba1fQY2LVYiiRMDksVL02DAiWDvl9KWYdu8cDXdeXhrB1OxKdaY4rZ06sR6rCGdaPEXsa_OTxG-Rg9xAzUmk7_lkA-qCzyypKXIy7aTo7WPW0TDJl2xuu0b69e7YO-wK5zaxvI4I5p9Vag0WiNGWBUQCNKScDtMdwYR9-ZeFRggfLxEraxJkPZoDKYAbEe-Fq8Y5grHZa_7h1Riu4alUt15r4wBN-9Sw8PRp61rUnRjerE04Zs6-7XDlLZvmkwOrwA-27Su5eOM1536iiCbl4XSFovGXoV0VMbZSaBu-9iADyD0FMf8lHFT86A7EtJ_nJY57E-ONMMlhw5px5KK1u6Z93CJTfm2BN3gMYj-YHYDS8qc0hcrorBmEM2aoNekrfytcptUnSHa1Mlsc6eE_aMsGvw_UsmySg6Szfrjrc8z-gOc_d5mGv3VtBkMXf1Tbps1jeZ5sY7yPtASmTBo5GFNCXIuVGwyg8_PLV1eISd4ggOHVdBsqgusw-NX6nrNiJNtIGMZlBcqeGekcSdB9lbb0SpMvQZrXW1jERsnaHDA4he5v_LIwfaiRQXMxYRj5hr5wM9MAx88EWnzTB6VcrtS8UYSjsunbO5ei_TMzKLUejJ5kDyhDdLzEcyclUyiJjuDCjLRn_MUOIjUJ6jcXrHZUnHaBj5gmtxdQmvB3qAcCOE3rwHKwdSX2zWKNvkxmGbhbuk6444Z80UX_du78TpTx8gi8PxGeGoMXbmqrsc0jNujC4wxpHDNOj1S_h7ZNoE4LH7MjzI3lQ32h306SiuM2zAeJHG2ek8mr0aiF03-8YrCrOjXk1dKzx_hbr-BY3axAOI3LP09aBHVbubpc9s6OA5MgRVpdSlN472quEhsQXeWtqSmTfEiMNnixSzVM-2nD3XiexF1MaFkSHqACgvRSjhuWfHfdJGjaR6UMxMMNTKg1S-OnWk99Jm3bCqBiWc1omTRwWRd4ExPHTICwt22zjpB4iTC6tlLja8KnpswmRtlKsiq_rcGfEaWUmf3AMrsAeJYr25KfzFwt9ZMel3sBrHi0gc945uopYsXXrm-A3QJ6ARCDJGEIk6KH1sHP9Lzc3McTvsjughXYKBFe8Y2nltxkqsNwONuXhiFgy3uniuUFyIfMZAefbJ2J5rTN2C1Bg86mN8TRPAdz_NtdOxWuPBpSPUGNMqTJiBDpMqLTXGPLlU2NNfuORAw2sJELQ_iVW5R6zkqWZ5gm3TXYcpMBaukS-UptXR8fBexkEbbY0eJo49zLUZND6wMUSOzdIndKCvULzgfWAM3n5bwqy3THiFxNW9oYcVevD8DErpDYvGQ5jjXzMP33XKGI_ZitaKhZcOOjLwjBYRyXtw4LdKzF_CvTXuvwgbtd7we2tcNL21xtYFNR7WZZW0IWCos6My2SYzPD6dtatgfA-DhmfoeBPYxovA14bU6GPcNoi8I0fxbRw3xyrPpoezdo0nZ5rLuvva0chLkTqY34BfwwNfYD2j9BnybQjSIFMyatgPsrdcUKR7ptfto98_QElAvUPtZZLP7ZcX7oG3NIZd3cbdKkf5AWiEZWvbEAqlkGfT7l3MPgE67eOnQh0VXzSNlCCadYI0qM22XH4zGlVHfcIpEHisxl6ROm35LBwkdCYFHZTczhic5vOP_n-2GNjryYSZJ7tt4EvHoT_HatxtMWLSpXLPJRQb_4MG9WGswFFP2snzpI2SNWxjXB6P4vZVuLGWSRD4HtsWXaQe1pbK79GLHFLhzPvqA4YcPZzdWhrjOlnJk82iMGy_2h5HdWVcEOB1mSxHDU4qtma3e-Jr7xnTzw076EsHfLajrk3njsyKtGzwUpAmY80zvptCKycZMvKtaNQEidXkkjjNSUBO7XhrMLkygDW373CfIQP8jiAJ46y642UFfCD1JliltjffiAmKkR5B5ksKSZp6MhfVYR_FOG_XlXPYBY7wl-mBHsgzGUdHnPYsFzvjqrhrXMCjAV-j5_ao2tdHXXYw4jUFs86J-6CNGmMYWtA-Pv-bVw8RtCZxBfnYUPFLE3LmKLE5gNubIjsanzrk0eTkwZGOw4T4OKBA4txZp7NH1SJUh0LJ8CwiGwYbWw5iyVtLO-pvHFMRBALFxP8QetYdcmtUzmsSO0alOpJZj-WT5yATthbWTxjy0RwRc9ae43NH9jg6MP1UjJAOWiTlGO47E09uAuMIxiOS9CCg2TxhQTz4ruQaj2hoYrnZ8ZHDjWN_oplOYYL6tASTJjCN4kgaHyCLG8ACvpl7hCsHL9lQJWDH86XNMThnuKnZ6yY9qaQHLbSB1B9K24QIq7F5S-eeW2zOC2tEScZjdl3Ka9-AITSYGw7cWNvgJRN721mLBX0zRsc0PFXdnMCq8R2q2o6TeWHthbd4JsM156UVjk8Z4OmsbWWcPJIR15vSEUeqM2tkX4QeyKPOdBIkmiYBB2sjNUj4-RVN6S9ZFjLe6dWXfJQ4efwANmMzj4N2pllxNOcJu8G4a1VsGTJtpqMnibmkA50juwftXjy0AFAO4w5ZpYhL2SdPLlKZwCYTovtOJNN9cMWzXbuoiNiccGQE2kOhQlOBc5-RjLihsPVFPzQBdeuM7Hnk9G89awvyjlB2BIobU3hiAXS_XHnLfIRA7nheRM4Y9Me2ZtG3Tmy9D674gFEqXrW7zAvNM0c0uXj31UPn5iTouEisETlNi3yq1XlVU_RTlsWwTrpfx8Wutfau7JJLEJmhu8LgvrLWxmBbErz1HjibYz3RAy5Eo4w61HQrSjfRWW7X0iZ1R5nusaJJ96gRC0-s1iCcBrfzPCkaM4h18t2oSba-9hcvCxEZc8ZoRo0vDeshdofoh5szmsCqt5J6iw6MBj62lmZUe2INQVzMy4GN7nqdvTd05Ix2AZQZDmbmkoc2yqU7LsroUpZv6GT4zMe65AiKPFNNXHNklFgjRaSOKxeY4AGyQJKx-fUcRmu4t2G6ZTcj1DLDza8Hg0YZKImCg65M350X0h5KOwqf8bcu4tFKR7FWjzwA1y1ncqzr-wieGzPLGLpO0iHy8BIPZ-3Ghe5CAbnZ0ySH1dfysZcfKp1Mo2rckzUm08lZeI6k_SVaemNpLy2cmIcJgRrdRuFi69VgselQVb7cWDa5UqaucjYPOnuZEo0fSb3qmqNFxwCZCLQEhggezc-auJ70UoKaubEXuJkn9NkhR_DBGDLJSha2fZT16zQD57Kz6eLQj804skb2rMEFOFDB52DBLWb4gCGjX4kRDe07SoNrQmPkPZEgWgd7jY1JJg_FTy1dzvdqnCG5VPmhQwY5A08KKE-Gx5JJV5F8JcRYs9kY-Y9ui6Ih5Sds7F6oUL_01qd2WskJeSBLohFpbjq-2kWcwfl-ziZL2q9ADXLIwY9EZA0wf57S3iYsrSdLSHKEVtMnzEbDl5QiA3oFtL82oBnOGQ-vwsYFh_qB1KMQeGn2z2hbGC9uy6VNifhyFjLqIMAaAxjSar7t9WJy1Z6s07VjRqWtTtn5MnIqj8n50A1pW8BjrgCSHmnm2evivA1AsV9jSn6xTqNCB67lNglOEFuNYVwbYyyWPQJ86o3lpG2XVYWG3QTh5sQ3R4J1GIw0uKaAIArT3WSOt2LyGttjDdkyRqvcvu-GydggccGQh7MWpMfCf0QRQAaoHhkL2dgyMeLs1YBZRAKLLvsAPeeC0oaNT_GbY5lYk7Cx8hDgrp6Vo5cspU-PLmHg07v2bhohtZdlUNh-BUU-Qhage_qvl6ZoBJATMig-MtbjHJd21WiIgFrSopWTX0gYMD0IaKwMXgqaCddU9dprbH_jOc1FJ7SmIzXD64xUfNeGjuHDpCnqzSZMRDS9h-lcGw1HTjomhc72ETpZacijurCoFdMJquGicOkJT30wYQqPAHtnhdgZxyvP3RguJiZvZdeLt-TRs-MhPsfwjAB4p-B6mmtZp8_El5sufITIKeP7xuGoek3S3jDBI4_seah9pAuJE4uNT0F-GuPTRxjJ6Cbxbapj15h46kk6NBE-pBtnkJK4Y0FTRhxNEfYD0Nia9_os4i4wv-b3woS1jNhNE9fuQrmjwS8A7TqTuQZmKrf7rXwt-zA74Uf6BKmQjEBocicnOCkXtcVGmDzrgXVGEoTmzbNlbaOHLAsdtxdvurPnMusZ-rQyr460BRj2FFlq_FJnIrMqY0gUTBys7QGNyhwSB9knWHAmkEqZAXYSDXbCNMK272COiLfG1yG10zbaMM4P9IDqmDdeMoOcmIp7UKFeGhQZTXDXQB80DKFVABks8wV5z738wPyolEjF5A0i1JgYTMaDJHeUliin98nZFy445SQTHoHuztoTPfBWE-boHsCPxLHJEvH0XrniRicfKBr9ndOFGevOOcBM4ePE8iuPgQfD6EfZsCM8sTb3JW3cOml6k-OaqTkGizPpEcP78TTGY2kyj_1AD-RSRAWOHAvwEWtBSKWzXgKfINzAquMuPHevtZv3lHUyhtPzyV9bL6SMYAgFAFw64ISeSYC7tijxlYW0zV-qyn1lFUPt6dX84am9SDK-a6Xee3yDtpe2zeCHkxo1hlajuk48c989QtdpF_IIjt4qoNF7WW-zn9NDHpqKw9Apk2JBJbtPMskQw10xJgy4Hk3jc-KKh7N2BOBqx85Q9mModbw-WcOSYuOtqQuxUl9U3FClJ_eCO5qJ6acemJ-xg8GdnJKa9BffBQdmAroy6UeseGDJ7DpG8xjEpcrSCYqJehh-NCdoTkWp7zgeJqhlYnhiNDPm-wYOBhoze4-QyM9Y9kArhA4-nLUTEV-vgO4RAQKvHsVg74q8osrTq_LKJTaq2O0m9YogtCOfM7TfmGVxEkaqh6gddGvsdxOcJLq9SKScRi10XBa84L1JaASam9WiD2jU_BGM5bSsruMIJ3Aa61F9T_o9bL4TUqo6rmG1o7AsXyghd3roU9T1MrbDdO-e9_VZRDd9cEHilbx0dwxsXz5PhxyfEH7u4872EHVNDK_BaXXgZDj7BKvW5Et45ALhs9a9OmSEw4QWvNIOapzU3fxQWsdpH6yxOjF9OimG2WD2iXiNf51Divkr-7JAideRHrmOxpv9tTGPX0NzUk8dVBHHPjbOkAYY0QlsK1GZsZE5DvJ8vpqE8nWfMGTa-046GtWxunZ3cPaceKYDZMQhSlu3cI64A3vBzJCRJrL1wc5lo4MB6YmPdhH2cUbiSEAoz-odO_EcruU9TY8WbJ_Ugmbn2w-hua-8hGkj5o9gQE8vTJ2CxJNfq-O4XK3X-M6o2zMkTzDfwMojzX0Q0LhR0jQpLMJ5LXhvKDxpBbVNsIsGN1WxMxvGNgEj4hGT2Fv5WuJjvidCAGj4U3K9nxuPWNjemhOe6zp5XVfuPLYicGenGsvjQxvliq-QmSXr4BlppB86lCPrGNYEYdoJo5T2XWsUBgvuxO_5tvtw1sZZqmuvuDWRAYsnvJnmYB_fIq7h88AhXubg2UB3BPbSM38u54n5uXKkdUwhbLt7PAojB4uKEzmJkHz8GpxRgKYFe5SdaSbuS4T_5PkJGMKoZC5STLxrgh0mTHcmkj2a3ZSmPRlkNgFnQsnjyF1L33rWjrvnrEnnGEPy3mq7V7OMjfqE8DjX0ydI5A6WI2ysweqzYUzG2YMO2Zq4TMpM1-vxKppoPMYh4URbbiDy1bXPWZNsdHj-tMye1ucp8ECHo50nZuIkJ9nTR354yvkYTvzu_CWMsTz2ZL7RdES-dU_Tv1keBDRR6St12orRmExMwXXB2Ysx1qCwkxe3TCNWz-If2CgUJvai90MbNZrrnRs9U-wVMr0mVYgnO3jf4fXP3nl6TM0jsygsrsY142D338eUPP1BlH_4szpYr_l7nszDpmOhBrcxPlEn4qKR9fuBsahBjWp1MmqpNIconjxxFTyTrltyjOeFqqNlaT-6AnzpuG0mD3aYGpGTPIbY-Xs73esFkP5l_qrWX_4bNkF3bPRsAAA)

<!-- answer -->

```markdown
# Presentation check

The presentation is **checked**. The answer follows from the rules and the signed facts.

## Answers

### mayBorrow(Noor, chainsaw)

Yes.

## What the verifier learns

- born(Noor, ?V1), signed by town-hall
- ?V1 \< 2009

## What was checked

- The holder of the key 24edce178acef7771196a623744abcfc21cd38677b5ad84afb80231906b2f5b1 signed this presentation.
- Every credential is valid at 2027-03-20T12:00:00Z.
- No revocation list of town-hall was asked for.
```

`?V1` is the hidden number. The shed learns that it is less than 2009, and nothing more.

**Try it.** Sam gets hold of Noor's proof. In the last link, replace every `Noor` in the text under *Proof to check* by `Sam`, and do the same in the question of the rule. Will the shed hand over the chainsaw?

<details><summary>Answer</summary><p>No. The town hall signed something about Noor, and Noor signed the proof. After one changed letter the signatures no longer fit.</p></details>

The same documents also work with Logic Script, the language underneath, which has more for this, such as credentials that serve only once. The cryptography has not been audited, so use it to learn and to try things out.

**Where it comes from.** In 1985 Shafi Goldwasser, Silvio Micali and Charles Rackoff described proofs that convey nothing beyond their own truth. The best explanation is still the children's
story of a cave with a secret door. The book tells it, and shows how a number can be checked inside a sealed envelope.
[Zero-knowledge proof](https://en.wikipedia.org/wiki/Zero-knowledge_proof) ·
[A number in a sealed envelope](https://eyereasoner.github.io/eyemind/BOOK#38-a-number-in-a-sealed-envelope)

**Next decks:** [Proving eligibility](https://eyereasoner.github.io/eyemind/examples/deck/private-eligibility) ·
[A flat you can afford](https://eyereasoner.github.io/eyemind/examples/deck/private-rent)

## 14. One logic, many tongues

*Can my colleague use Prolog?*

Logic Markdown is one way in. A lingua franca does not replace the languages at home, so here is the same small
argument, *Socrates is human, humans are mortal*, in each of them.

| Language | Choose it when | Open it |
| --- | --- | --- |
| Logic Markdown | The page must be read by everybody. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-md) |
| Logical English | The rules should be sentences, as in a law. It speaks ten languages, among them [Dutch](https://eyereasoner.github.io/eyemind/playground/#example=socrates-nl-le) and [French](https://eyereasoner.github.io/eyemind/playground/#example=socrates-fr-le). | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-en-le) |
| Notation3 | You think in RDF and want rules about statements. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-n3) |
| Prolog | You like terms and lists. eyemind reads the part of Prolog that is pure logic. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pl) |
| Datalog | You work with typed tables. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-dl) |
| SPARQL RL | You know SPARQL and want rules in its syntax. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-srl) |
| Logic Script | You write programs that write rules, as JSON-LD or from JavaScript. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates) |

**Try it.** Open two of them, and add yourself as a human. Are you mortal in both?

Underneath, all the languages in the table become the same thing, a Logic Script program. The reasoner and the checker know only that one. The rule of chapter 1 looks like this there:

<!-- run borrow.md --program -->

<!-- answer -->

```js
implies([struct("$md:member", vars("V0")), struct("$md:followed", vars("V0"), vars("V2")), struct("$md:covers", vars("V2"), vars("V1"))], struct("$md:mayBorrow", vars("V0"), vars("V1")))
```

You can read it if you must. That is the best argument for the page.

SPARQL itself is there too. A [query](https://eyereasoner.github.io/eyemind/playground/#example=org-chart-rq) asks the data, and an
[update](https://eyereasoner.github.io/eyemind/playground/#example=correct-reading-ru) changes it.

**Where it comes from.** In 1974 Robert Kowalski explained how a logical sentence can also be a procedure: to establish the conclusion, establish the conditions.
All the languages in the table live on that sentence. Decades later Kowalski proposed Logical English, so that the sentence could look like one again.
[*Predicate Logic as Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/IFIP74.pdf) ·
[*Logical English*](https://www.doc.ic.ac.uk/~rak/papers/LPOP.pdf)

**Next decks:** [British citizenship in Logical English](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le) ·
[all examples](https://eyereasoner.github.io/eyemind/examples/)

## 15. Take it home

*And now?*

With Node.js 24 or later, the same pages run on your own computer. Save the page of chapter 1 as `borrow.md`, and those of
chapters 10 and 11 with their data under the names below.

```sh
npm install --global eyemind

eyemind borrow.md                                     # the answers
eyemind --explain borrow.md                           # and why
eyemind --why-not "mayBorrow(Sam, saw)" borrow.md     # or why not
eyemind --test-checks costs.md                        # mistakes that no check notices
eyemind --unused borrow.md                            # facts that make no difference
eyemind --proof --to md borrow.md > proof.md          # a proof to send along
eyemind --check-proof proof.md --to md borrow.md      # what the receiver does
eyemind --skos gloves.md kinds.ttl                    # with data and a vocabulary
eyemind --stream-messages jobs.md returns.trig        # message by message
```

`--unused` is worth a try. It points at line 8, `member(Sam)`: Sam follows no course, so that fact changes nothing.

This tutorial has shown you the ideas. Here is where each of them goes further.

| I want to… | Read |
| --- | --- |
| Know exactly what a page means | [Logic Markdown specification](https://eyereasoner.github.io/eyemind/MD-SPEC) |
| Read the whole story, with cartoons | [The art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) |
| Give somebody an introduction in prose | [Answers that can be checked](https://eyereasoner.github.io/eyemind/PAPER) |
| Look up an option | [Command line](https://eyereasoner.github.io/eyemind/BOOK#15-command-line) |
| Find out why an answer is missing, or what must change to get it | [Questions and explanations](https://eyereasoner.github.io/eyemind/BOOK#153-questions-and-explanations), for Logic Script programs |
| Use it in my own program | [JavaScript library](https://eyereasoner.github.io/eyemind/BOOK#16-javascript-library) |
| Convert, canonicalize or compare RDF | [RDF formats](https://eyereasoner.github.io/eyemind/BOOK#18-rdf-formats) |
| Plan routes, solve puzzles, compute chances | [Puzzles and models](https://eyereasoner.github.io/eyemind/BOOK#part-iii--puzzles-and-models) |
| Turn a law into rules | [The law as a program](https://eyereasoner.github.io/eyemind/BOOK#5-the-law-as-a-program) |
| Decide what a policy allows | [Policies, evidence and decisions](https://eyereasoner.github.io/eyemind/BOOK#14-policies-evidence-and-decisions) |
| Write my own checker | [Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking) |

And some things a page cannot do. It counts days, but not months or hours. A calculation cannot feed itself, so a page cannot count forever. A puzzle
with many entangled choices can reach the limit on work, and then you get an error instead of an answer. A proof can also grow large. eyemind says so in each of these
cases and never guesses.

Now close this tutorial and think of a rule that you apply every week and that nobody has written down. Who may take the last
cake? When does the car need a wash? Write it as a page, tick a few boxes, and let somebody else read it. If they say "but that's not what we agreed", the page has already
done its work.
