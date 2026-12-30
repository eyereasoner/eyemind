# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> From data to proof

```text
Title:      From data to proof: a tutorial in Logic Markdown
Version:    eyemind 1.4.15
Date:       2026-12-30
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

### mayBorrow(?person, ?tool)

- member(?person)
- followed(?person, ?course)
- covers(?course, ?tool)

## Questions

- mayBorrow(?person, ?tool)
```

<!-- run borrow.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RQWvDMAyF_4qQLylkhV5zCdthx0G3wy69qIk6B2Jr2ErTUfrfh52UtBvbTeI9PX-Sz3jEalNilCE0jNUZPTnGCvcSgoxr12KJyifFCg28WwFHXzCJMFrSeud3_hEcuz2HW5FARXqgg3IAgkaGEBnUkkIjRw4ROl2nYWPgmRqNqX6Yg4oXkbC66d_I5fYgfS8jt9lQQmOp85HGOT5bpvTih7R4_zVZbj8YNHTOcQLIeK9Dz3GqTVrxKW9Y1J8covgS6rTp6o5_1u6Zl4HfuPWVYAkzBrYDR-3EX4_z99t4KdFJm74OL9-L6Ij11gEAAA)

<!-- answer -->

```markdown
## Answers

### mayBorrow(?person, ?tool)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)
```

A **fact** is a relation with values between parentheses. You choose the word. A **rule** has its conclusion as
a heading and its conditions as the list below it. `?person` is a variable: a blank to be filled in, and the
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

### mayBorrow(?person, ?tool)

- member(?person)
- covers(?course, ?tool)

## Questions

- mayBorrow(?person, ?tool)

## Expectations

- [x] mayBorrow(Noor, chainsaw)
- [ ] mayBorrow(Sam, chainsaw)
```

<!-- run expect.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32QQYsCMQyF_0pILjNQBa9zGRDco6Ae1UPtZFGYNtJ2nBHxv4tVsbOHveXxvuQlueEFq5nCIJ03jNUNnbaMFfJwZhOntkGFkYeIFRLBjzYx7NzOTcCyPbAvliK-zPRG2yR_pW2l5yYBCsxRn1zQPRjpfOCEGLmwD8Uf68uWzyAiWHcth1dNYPV1Lt5LX9Rn9kGcgjqKtOVoq7eXx9Sf8V-cCFYdh3gS9znqv-lEsEhf0VnHdthnXeNjU_wWcmCj7cjHu0IrzfPjeH8AsrTxMo0BAAA) and it refuses to answer:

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

### trainers(?course, ?number)

- comes(?course, ?people)
- perTrainer(?group)
- ?number = floor(?people / ?group)

## Questions

- trainers(?course, ?number)

## Checks

### trainers(?course, ?number)

- comes(?course, ?people)
- perTrainer(?group)
- ?number * ?group >= ?people
- (?number - 1) * ?group < ?people
```

<!-- run trainers.md -->

[▶ Run this page with a check](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA7WRvarCQBCFX2WYbTaSeAlYBTWFYK_c0mZdRw1md8L-eC-I7y7RxIiFnd2w53xnzrAXPGORp-g5Ok1YXNAqQ1hgcKqy5PzY7DDFQP8BCxQClkoHv7Ebm4FmQ17qo6qsV3-gOTpPKeR50qoNud9HhpwkLSAErGNN_jEL6DfIsidLG82WXPIaP4gNcVPTe3Z5cByb-2uHwwz2NbOTHQE_8DTdW6wi-VCx7c743EMIWBxJn75fe9TVhPmsp1pZ9noGeTKYpoMHryka3rW_htcbAzh4xtEBAAA)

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

### lent(?tool)

- onLoan(?tool, ?person)

### onTheShelf(?tool)

- tool(?tool)
- not lent(?tool)

## Questions

- onTheShelf(?tool)

## Checks

Every tool is in one place: on the shelf or with somebody.

### tool(?tool)

- 1 = count(onTheShelf(?tool)) + count(onLoan(?tool, ?person))
```

<!-- run shelf.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA21RwU7DMAz9Fcu5NKKbtGsltAOC0y4wjr2ExCgVqT0l6cY07d9RUzoY7Ga_PL_3Yp9wj82qxiRDtITNCdn0hA0mT-F92TusMdNnxgaVgidjc2q55QVkkVBZbzpO5qAviItdCD9tMM5RLL3wRgxPhBq2pv-NTrwaNsRGjwZKwcsQKE21gkCcq_WoqSf_78EC1bDeUUzCeqYLv3rajl-4GiqZZmABLPmvsFLwPFDKnXCajW5IKQUPnuxH4TzuKR6LNnQJOgZhgl0wlhoQhuwJyjZBIhy67CFJT2_ijss57lWu0XQF92Bl4Fz9s9dwd3m6tQLdMp5r7MWNZ8TzF0B5nnbiAQAA)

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

### costs(?person, ?tool, ?total)

- loan(?person, ?tool, ?from)
- today(?today)
- price(?tool, ?perDay)
- ?days = ?today - ?from
- ?total = ?days * ?perDay

### overdue(?person, ?tool)

- loan(?person, ?tool, ?from)
- today(?today)
- ?from + 2 < ?today

## Questions

- costs(?person, ?tool, ?total)
- overdue(?person, ?tool)

## Checks

Whoever is overdue has had the tool for at least three days.

### overdue(?person, ?tool)

- loan(?person, ?tool, ?from)
- today(?today)
- ?today - ?from >= 3
```

<!-- run costs.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA7VTTUvDQBD9K8PmkmoSkhSpBGsQxaPgB3jJZc1OTXCzU3Y3raX0v0s2CakKCoKngXlvZt-8x-7ZhmVJwAy1ukSW7ZniDbKMlWSsiRrBAmbx3bKMeR7c8tKaQhUqBEuC7_w0ThdhPA_TeNY1JXHl3xHpAMqK18rwbQAjJzmfOI-8CUDoWsojfOHwta5L9KfxJI3O4iNkmIqjpOsWyvPgoZXoZF257VBxA7ZCEHwHtYUXfOUqgqctdR0DklvUjmCJJNQGRItRv8sDd7ifr1EbUgHkHccVy-Wsv92d8I2x0tTMJmtyV46Ej7w16psByJ2eJfRcCPslDnHvdZCjnIxjo0raoBYtflHxR30OglNI4WKQMhh736KxNakh81-sCX9S5XlwXWH55lY9V4Qb1J31w4jLrOJiimVFGrgFidxYsJVGl6eJ_seBTwHA5RLmhWKHgDUkut_ADh8Hf8GQKQMAAA)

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

### before(?first, ?course)

- needs(?course, ?first)

### before(?first, ?course)

- needs(?course, ?middle)
- before(?first, ?middle)

## Questions

- before(?first, chainsaw course)

## Checks

Some course asks for the first one, and the last one asks for something.

### before(?first, ?course)

- needs(?next, ?first)
- needs(?course, ?something)
```

<!-- run courses.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA51SPW-DMBD9K6djCZIbqSsLQ6XubVcWFx9gBe4inwmpovz3qkAgIurQbtb7st-TL3jC7NmgSh9KwuyCbDvCDEvpg5LuO4cGI50jZpgk8GrLqAUX_ARM5HRXNtaz2gEmg4GjDBQgirQzlK7iB86A2oriF9CJ2HN9px2odZ7r34UFJwm89y3pdE7gkyoJtMsrHzQayJf719T8FjeJ0n9ZO-9cO_Xa-hZqfN1bTxq98LzYRryZ7mZ6aag8jI4P6WgmwepBoZIAsSEYA0CYDFh2I9TaCVmFKh3FxnO9_0tJpnO8W-ex_BKbFoxXg524n_-C12_K9NOYSwIAAA)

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
only reports them, though. To make the page refuse, say what makes a timetable impossible, and that you expect it not to be.

<!-- file timetable.md -->

```markdown
## Facts

- needs(chainsaw course, power tool course)
- needs(power tool course, safety evening)
- needs(safety evening, chainsaw course)

## Rules

### before(?first, ?course)

- needs(?course, ?first)

### before(?first, ?course)

- needs(?course, ?middle)
- before(?first, ?middle)

### impossible(timetable)

- before(?course, ?course)

## Questions

- before(?course, ?course)

## Expectations

- [ ] impossible(timetable)
```

<!-- run timetable.md -->

[▶ Run this impossible timetable](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA52RS2vDMBCE_8qyutigFnr1xaf23l6bHmRp3Qr0MNp1HoT89xAcu05KofQmNN_M7EpH3GLzpJHzWCxhc8RkImGD4iOJ6QI9RocahfaCDSoFL8YKb9ImPUAiclzZL-MTmx3YPBYmDUPeUQHJOVyv6m_4h6aBTU9yANpS8ulzxd4KGu6K6ssQSsHbGIins4KO-lyoantfWDS0K3SObefiCar_ZY3euTAtdu9bpCnWxyEz-y5QtbzpNXR2Lqm3i72OxOJz4j_Rz_uBrJiV4R0-fmvHk8aY3eWj8XQGIADa-AQCAAA)

<!-- answer -->

```text
eyemind: timetable.md: line 28: Logic Markdown: unmet expectation [ ] impossible(timetable)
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

### locker(?person, ?tool, ?locker)

- booked(?person, ?tool)
- some ?locker

## Questions

- locker(?person, ?tool, ?locker)

## Checks

Nobody has to share a locker.

### locker(?person, ?tool, ?locker)

- 1 = count(locker(?anybody, ?any, ?locker))
```

<!-- run lockers.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA5WQQWvDMAyF_4qQLwl4hV4DI4fCjoVu11xUW5AQ2yqWs62U_veRJmXrbb0J6b33PXTBT2y2FlWm7BibCyaKjA0GcSNn3USPFgt_F2zQGHgjV7RLXXqBo8jIvtqLZAuupyEpfdV_Lh8ULfg8hFDPDmPgfQqsy2xgIVTtibNKstAWkWChXfb1A-RRdIOoRL6L1_jDxFoGSWvBfwCMgV3Pbrw59nIUf4aeFIqA9pQZaE3ZPNV6C6_gZEqlusspnedwC_P0K6-7hFeLUfz8c7z-AAPqwqOPAQAA)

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

<details><summary>Answer</summary><p>Make the heading <code>### locker(?person, ?locker)</code>, change the question and the check in the same way, and book a second tool for Noor. The tool is no longer in the conclusion, so both bookings lead to one locker.</p></details>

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

### pays(?group)

- broke(?person)
- group(?person, ?group)

## Questions

- certain pays(?group)
- certain broke(?person)
- open broke(Noor)

## Checks

Both people who had the drill are in the group that pays.

### certain pays(?group)

- 2 = count(group(?person, ?group))
```

<!-- run broken.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA22RTWvDMAyG_4qQLwm4he0YGIENehxsvebiJaIOjSXjj31Q-t9H3ZR0a2_2K_E8EjrgJzYPGqPk0BM2B2TjCBv8CLInXrsBNSb6TtigUrAxfYodd7yCXZDsq1eRoGFnwkB8juqluDXuptaxUvCeJ4rnt4JiKqAaJMzfrXH1pcGbn1i1C2A197SeQhS-Es6JhvaP7i1TTKPwPHlPIZmR_3GX_JYunvh6zpn7YqnfF-izJAuexE8EX1bAmgGSJRjCOE1gAsHIJSg2SNakol9fdrw_08n9CE_QS-ZU3d-x7hiPGp0Mp7Ph8RejwSi10gEAAA)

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

A heading without conditions simply states something. This one says that Noor broke the drill, or Sam did, or perhaps both.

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

### price(?part) >= 0

- part(?part)

### price(?part) <= 12

- part(?part)

### enough(jar)

- price(switch) + price(battery) <= 30

## Questions

- certain enough(jar)

## Checks

Pay the highest price for every part, and it is still enough.

### certain enough(jar)

- 12 * count(part(?part)) <= 30
```

<!-- run repair.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA3WRwU7DMAyGX8VyLi100zpuFYMDEmfgvEtIzRJok8pxB9W0d0dts2lC7BZHn39_lg-4x6osMIaeDWF1QK9bwgqZOu142dZYoNCPYIVKwbM2Erd-6xfQaZYsfjsxNj_X71qEeMhHRCl46xuK81tBx85Q9jhyOTxsYHWRM__-S95voFxfRcmHfmezT815Yqbe5AW3qT55jWl3q2T32lMUF3xayBCLdv5vpFLwZMl8TdSLHkAsgXU7S1HmdPgIDLQnHibDArSvwQm4CFFc06TE5cn5yqAFlGu4ARN6L9nFqmdpPBbYhnq8Dh5_ARFPHkS5AQAA)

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
[Five pigeons and four holes](https://eyereasoner.github.io/eyemind/examples/deck/pigeonhole-md)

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

### mayBorrow(?person, ?tool)

- [followed](?person, ?course)
- [covers](?course, ?kind)
- [type](?tool, ?kind)

## Questions

- mayBorrow([Noor], ?tool)

## Checks

Every tool can be borrowed by somebody.

### [type](?tool, ?kind)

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

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42TPW-DMBCG_4plL0QC3KRDFZZIjdqxUrsCgwOXJgrcIdvEQVH-e8VHRNq0qJOR73nN4zv5zI88mvvcUK0z4NGZoyqBR91iwjLnPrdwsjziQrBXlVmTYIIBi7dUFOQgT734jUinPouzndqjUY5lVGsD6awDMzqCNql3V75JDKhtKki9uGWefpYTFIJ91AWY_luwUjXPpDU5b1WBNoQ-W1miYnZnONb7X38XGzZ9tjrsMb816Y4b9zuF9xqM3RMOfRglrm0YHYRg6x1khw59OYJuWFtjmUK2AbbpcpCzTcMMlbChvAmvl_vLIJi-di8RsZ21lYmkhJMqqwJC0p-yAqoKkEikE7ybxu-Z9mAj1gO77tCb8L9SCQ4TnYKNck8JjjObYq9QK9LPcIrukQT7jvZkJKVzLnSPHTdfLpfyYSEXi0Dn28A0aNUpQCPaRIL84vOS8vZV8MsXpDGU1jEDAAA)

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

### fetch(?person, ?tool, ?place)

- followed(?person, chainsaw course)
- chainsaw(?tool)
- shelf(?tool, ?place)

## Questions

- fetch(?person, ?tool, ?place)

## Checks

No chainsaw in the data is left out.

### chainsaw(?tool)

- fetch(?person, ?tool, ?place)

[chainsaw]: https://example.org/tools#Chainsaw
[shelf]: https://example.org/tools#shelf
[saw 7]: https://example.org/tools#saw7
[saw 9]: https://example.org/tools#saw9
```

<!-- run fetch.md stock.ttl -->

[▶ Run this page with its data](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42SXU_CMBSG_8rJ6Q0kcwQ1IVQjKsRLEr1lXDTdmVvo2mXtHAnhv5vuA1QCeNe0T9_znNPu8Av5OEBrqlIS8h1qkRNyTMjJNMxjDNDR1iFHxmAhnIh0pG9ApiLTVtSDmTNGDSGzIGDV7649YlNSSXsewKxQQlLDrZqDtc9hDN6EdLbNTIxSpqZ4sDSmDA4lQJqqtDTsLnxUimy7ZtBYDmYFldboAH4X-5N6oE6DT_o55985vFdkXWZ0L37NgjGYpyQ3Db80R4NMg0sJYuGEH42ixIGpXNj3d6L1r3LHd-CQOldYPhrRVuSFotCUnyN_wbJ5B0W6e5FLcEN4UtQwuUyKetKB02vgNNIYoDR5IbQfJ_LV4QNaZ-QmdE4df-BzUVKSbYHD4_nYJ2imx70HCOB9m_AAvOkCIny9jdBjHpqeg-bjDorLTKk7jy386ifzct8yuF_vA8xN7M1x_w372XJWVgMAAA)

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

[▶ Run it with the JSON-LD data](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42SQU_jMBCF_8pocimStxXLSqi5FCjiiLR7rXsYnCkJOJ4odiioyn9fOUkLu1FbbsnMN-89j73DN0wvFXppasOY7tBRyZjihoPJp2WGCgO_B0wxSeCeAmmn3Q8wORXO03ayCCL2AgoPBKt9dR0Rn7Pd9H0Fi8qS4Y5bdY111EkSeCATfK-5EWtly9nkUaRWBwsw0tSeL4aBP41l338n0KWcLCquvTgF_5r9p3qgxsKj8xzLP2T43bAPhbh98HMpkgSWOZvXjn-UzwSFg5AzZBQorsbyJoA0Ybo_3yjWt-w-7yGFPITKp7MZv1NZWZ5K_TyLAz5ZDpB2w42cgjsikrSF69Mkba8HcH4OnGuHCo2UFbm4TkxXhwfog5jX6YsXZ788wp12ABpvjLhY0ZjCTuPNmxh6ij8ajxtqVHH0iTyfQTW2ajB6rqnKI76KBejciqyf78_aq4aPalA97LVr9IvrGnc_97pjmfn3ZZaXR2SyurD2aiR0H8sjldtfGtsostau1Q7bdauwlCyuHtu_2U__JhcEAAA)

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

### wearGloves(?tool)

- kind(?tool, ?kind)
- under(?kind, [sharp tool])

## Questions

- wearGloves(?tool)

## Checks

The catalogue files the kind of such a tool under something wider.

### wearGloves(?tool)

- kind(?tool, ?kind)
- [broader](?kind, ?wider)

[kind]: https://example.org/tools#kind
[broader transitive]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[broader]: http://www.w3.org/2004/02/skos/core#broader
[sharp tool]: https://example.org/tools#sharpTool
[saw 7]: https://example.org/tools#saw7
```

<!-- run gloves.md kinds.ttl --skos -->

[▶ Run this page with SKOS](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA51S32vbMBD-V47TSwOenbaDghjLYIU-d-Qt9oNmX2IRWTKSHAdK_vdxctyMNe3Y3iTd9-O-073gAeVthsENviaUL2hVRyhxZ9yBQt41mGGkY0SJQsCjiqq0pf0Ee22bm1V0zmSw4ssCdIANnyquD7Yhf5MqGaxG3ZCfED-9Uw15iF7ZoKM-UMWKQsCPwVCYzgJGUv4p9TC5LN6zfWO2Ca3yPTCmWpylnwcKUTsbJpWr4kLA95bqfcKsW4JaRWXcbiDYakMBYkvJH9wWwlC3oJLJ5A7BdRRbbXeQwub_FWSeTvXH5JgzzVZCG2MfZFHQUXW9odz5XcE6QTCgtNcmPLFkUYzjmI_3iXO3XH4ulndF2LtQ1M6TOBPXr7yL2L8plPb3T_io5QRbO2eYokZ4-BitxofSYoa163pl-UNRbl53lvOHPEZz2dlvvaetPoKEL-_LfoW8tDOSw5zRf0ubeKWVdau05e4Tdx6_5Je8tPJKZU59FuBcINNuXcSY2nhtzP1cSjd-x1N1yrBzDafGDFkdZfQDnX4BjF9vj9EDAAA)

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

### light(?tool)

- [quantity](?tool, ?weight)
- [value](?weight, ?kilos)
- ?kilos < 5.5

## Questions

- light(?tool)

## Checks

The rule compares kilograms, so the weight must be in kilograms.

### light(?tool)

- [quantity](?tool, ?weight)
- [unit](?weight, [kilogram])

[quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[value]: http://qudt.org/schema/qudt/numericValue
[unit]: http://qudt.org/schema/qudt/unit
[kilogram]: http://qudt.org/vocab/unit/KiloGM
[saw 7]: https://example.org/tools#saw7
```

<!-- run light.md weights.ttl --qudt -->

[▶ Run this page with QUDT](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA52STW8TMRCG_8po9tJKi1cRlKpWRZA4cEAcihCX9RY5u8OuFX-k_khSqvx3ZG9KoiI4cLNnnvf1fPgJt8gXNQaXfE_In9BKQ8hRq3GKzAxYY6R9RI5VBV-SpiCssFVVQSEultE5fZljr6B9SNJGFR-7OVzDckeZuizZrdSJuotjrIblWmkXSm4-wi1csavZH-4ShaicDbP3y9eqCj5M1K9L-utE4JMm6J3ZSE8Bst_opQk1BAdxIphfBZNChBWBsieG_XdLyap41lH7bNkV-UnMYYpxE3jT0CN5ksFZ8mxUcUorplyOGmWH5iENsbLOG6nVTxrujnphj8ObfXhTQOb82IR-IiPLvbHJkFf9t4wKOxf3b0VGhD2V_Se9db1cFa75pLT7-FnYNsgdXJ_3tJdmo6nweUihCnJ3LSzWWBZi8xqRt78_1zyvwGLUp__1fuPph9oDh9u_G78DJuwz2Q_xDN69VkMh-yE2hROW50KAH3cvcLGAVq--y20n8P4-640MIbOZvDkj37I3sB5fUnjoDjUaN-QusMY8JuTRJzr8Aieset1KAwAA)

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

### job(?tool, ?work, ?person)

- state(?tool, ?state)
- needsWork(?state, ?work)
- returnedBy(?tool, ?person)

## Questions

- job(?tool, ?work, ?person)

## Checks

Whoever brought the tool back is on the job, and nothing broken is forgotten.

### job(?tool, ?work, ?person)

- returnedBy(?tool, ?person)

### state(?tool, broken)

- job(?tool, repair, ?person)

[returned by]: https://example.org/tools#returnedBy
[state]: https://example.org/tools#state
[drill 3]: https://example.org/tools#drill3
[saw 9]: https://example.org/tools#saw9
```

<!-- run jobs.md returns.trig --stream-messages -->

[▶ Run this page over the messages](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA41T227TQBD9ldH4pZYcR6UPqAui4pKiSlBKIlGkbB7W9mA7sWet3XXTqsq_o_WGRAkQeNvLOTNzzsw84wOK8wSt7k1OKJ6RVUsocKkzm7YFJujo0aHAKIIPyinJkkdgyPWGqXj3dHbltG4SuOrIWM0x1Bbmv74he1p4uHXK0Q453AJwOC58zCiCa5U7G-IzUWHvtVmdZUaviBMw1KnaxEefTc8uAVsp0xHXXMbbUNO-IRvOESx1tsu91ma1LzYk-1N1h3nC45YenzZgW8HXnqyrNW8Fna4hiuB9RflqAN9Xmh7IQGZ0X1YOXEXgmZCpfOVd0zy8LXWWgOICWLuq5hKCVR7xQ5tSO0ec_q8H_9ITHboUUsW_aQtdOiQfTIOAyrnOivGYHlXbNZRqU4492Ub7GiRvJ-MUfEBInhembhq4OIkdMBc-rFrD5emwan0pGRPMddsp9i1EMd_tRSjSps7U5X45vk2ms5svtyDxPH0xaslaVZKVKPluOrm--Q4CXv895Rtvk7Bq_RLE3gSQeKu1kQivQAxiQeIw6hIhlfx5Mpu9_TiRLIK6I-5MtYfU0LNjrpd7xPxErI6ofs8CEzeLTYKtLrwZo5F1hlS7U4ybn-mflS5RBAAA). Every message gets its own answer:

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

[▶ Ask for an explanation](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RMWvDQAyF_4rQLQ6cA1m9mHboWGg7dMmi2Ept8J3CnRwnhPz3craDk5Z2k3hP7z7pLnjEYmMxSh8qxuKCnhxjgTsJQYa1q9Gi8kmxQAOfjYCjM0wiDA1pufVb_wSO3Y7DvUigIh3QXjkAQSV9iAzakEIlRw4RWl2nYWPghSqNqc7noOxVJKzu-g9yY7uXrpOB69FgoWqo9ZGGOX60TOnZD2nx_mtquP5i0NA6xwlgxHvvO45TbdKKz-OGWXngEMVbKNOmqwf-WXtkXgZ-45Y3giXMGHjrOWor_nacv9_Gq0Undfq6POfToaPW4_UbYvBaVd8BAAA)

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

[▶ Write the proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RMWvDQAyF_4rQLQ7Yga5eTDt0LKQdumRRbLk2-E7hTo5bQv57ubODk5Z2k3hP7z7pznjC8iHHIKOvGcszOrKMJR7Ee5m2tsEclT8VSzTw3glY-oJZhKkjrfZu7x7Bsj2wvxUJVGQAapU9ENQy-sCgHSnUcmIfoNdtHDYGnqnWEOtiCcpeRPzmpn8jm9pWhkEmbpIhh7qj3gWalvhkmdOzH9Lq_dfUcfPBoL63liNAwnsdBw5zbeKKT2nDrDqyD-JyqOKmmzv-RbtnXgd-41ZXgjXMGNiNHLQXdz3O32_jJUcrTfy6ojh6kRYv31NeIkDdAQAA)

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

[▶ Prove it and check it](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RQU_DMAyF_4rlXDqpncS1lwoOHJGAA5ddvMQjFU08JWkLmvbfUdpO3UBws_WeXz47JxywvisxSh80Y31CT46xxr2EIOPWGSwx8WfCGhW8WQFHXzCLMFpKzc7v_D04dnsO1yJBEumADokDEGjpQ2RIlhJoGThEaNM2DysFj6RTzHW1BBVPImFz1b-Sm9qDdJ2MbCZDCdpS6yONS_xkmdOLH9Lq_ddk2bwzpNA6xxlgwnvpO45zrfKKD9OGRXPkEMWX0ORNNzf8i3bLvA78xm0uBGuYUvDcc0yt-Mtx_n4bzyU6MfnrquoYZOCKvKm0Zf2B528HPtkQ5wEAAA)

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

[▶ Check a forged proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA72UTUvDQBCG_8qwuVTYCFVUCJRQK55U1B689LJNJk0wu1N3N40i_e-SdPuVptqieMom8_XMO7P5ZDMWdDkzVOgIWfDJlJDIAjYmrak8lTHjzOK7ZQHz4CUlkOIDFkYoU2HDkRqpPkiUY9SbRgGWKAeRWNQgIKJCGwSbCgsRzVAbyOxpFex5cCsia6qz7xJ1Hoj0ycb7UMj6NaE8pxLj2oFDlIpMGVG69LXLInunYVr7fuuUYjxBsDqTEiuAGu-5yNEszl7V4nXdYSecojakOIRVpydb_M62zbwO2MUNlwTrZJ4HTwUam5FairO_NptzJimuRuf7UYrRqz_VRAnjbPFcjzYhPcG4MdrHygkyBXc0ySK4F_o1plI5jr4yJeqDNViZh0I2hG_YWvUeWpyuar05CaC7k22kBrkoDMIVhzxTCGfnQfXVQUEP6ogaDXqryJ8gmz3uLXvpynYvWsu6le_BzpbtIdqz6lv1j9z0dg13VT9KyK3wVjXbxur97PRXurYB_pW4rRt7gzqbYQzJ8kfWUD3scwiv3fX4ZqP9A0bVuICbmX978QYiz_8Zf8AhvPk9PpvPvwD9hzfzywYAAA)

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

### mayBorrow(?person, chainsaw)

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

[▶ Make Noor's proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA21UTW_jNhD9KwJz8AawF-TwW4du0QK9FCjaIr10ncOQHCZqZTKQ5KRBkP--kJTY8aK6iDPv8c0Hh3xhj6wVWzbW4xCJtS-s4IFYy4ZjT58PiW3ZRP9NrGVXV82fx57GfdmXq6ur5oDPP9VhqE-fvjzQMNaybeI9dmXEp-uZs2tCHcoZ_PJMOFzPfuBgm93qaH5ohFslmz-ONE5dLeO6_Rzgt1qHC3W2ZbEeHrDMbNZ-PWVdah2-z_r3gUYqE87SqzIeU0clUttMtfZN34UBh-cZKXVx2yxR-Aiz675L1C61zNZIlNpmDtMkOtTFXiSndqlrx-UO-I2AlvOW87_3hb1uT-mFbpjuP_8z1nLO8GVfmmbPfpyeH2jP2mbPfh4oUZk67Pdsu6LdOB5pWOGpPpXdPfZn9F96XiGlOURjZMyJdDZkEYxFl6zU0WcP1hK3AoNJMXudDIC3ORmtMkfy1p7jpVWQRxFRAtcBtMgqKSsT5JQTKhFQq9OG-9qn9wTn4_oO-PU9Q1CUIgnrMFK21grhDRqQVikMMUcQMUlnrA0ak1OYg-MghecmQNZBnHQfse_SL0M9vOkuvRc7Lm6Wxi-9v-D-Vaau_0AWsJPiBmSrfav9mZy6OxqncWZ-nT2zD2yKyiCB59GqHAGsRcjoAgEJzNE6F5J2UhgPNqkUtFPkUSobcJ4QNivdvkUYu7uC03F4O-5MSkuJOjshPRgQyiptI8aYvAVJIZDiQSaLJFR0yXACl3wiRxIcR1BCo3FagY4JrE0mo0ckk0DOM6C0QSWy5zkaqTVXUYDV3NtM6C3HU-Wxx-7wsfCX9XfC1nyXa72ZD3mzbYBzcf2msDJzHf6POE7DMU6fNv3Yxno4dNOByrTZNpsY0ZH1UjgnLEolvJE6GGPnMSNHQXinbVCSvIaAHr0AGRLKkID7GDbXl_FH7Kc1PmnShDGADDkikTQ6WWlS4hGytu5iW32g0pW7j-VftGBlPdSxW94R1jZie4k9Yn-k9wHj4oP6ioe-K6krd283K6Mkm3LQjrjVLhtAroW3XDtn0MoAgSNXgMZwCVoGyTlpcFq6aIxaR2r9Xt-Xt-tisW_35XV-fW5ft-xQ0_z8sNdvg4L5x-8FAAA). It is long, and meant for a computer. It begins like this:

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

[▶ Check Noor's proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA6W9W49lx7Em9leIPg8aAeQgIyPjxgePYQN-MWDYxrEfPDoPcckY0UN1C93UnJEF_fdB7BZJUYe9BihDDy1W1V6194pcmRHfrf7y7r-8-xa-fvfpw58-5n337V_evfc_3Hffvvv4p-_vv_9Dvfv63Q_3v_7w7tt3__RPX_2ff_r-fvrd-9-9_6d_-qev_uB__p8-fPz44V__3X_44_346cP7r7_K3_t37z_5v_52fuabr-LDx_c_f_M__Pn6x9_O1_fa8tU3n7_w1f_wFejnS371f_zpfvrhuw_vP31--c-_4H_78OHjL67-7ut3-eEPf_T389Pvvv2PP73rT7-_9Y_v-v--H7_r79Ln0p-v7H-q7-77vN9-9cOHD99_9f138dE__nm-8_7D68vS6GC550s_fPzTpx_mJ__1_Te_9--___qrQ2snM2bXpeYrvllcS5DS2rbIXQIeXNlGxXubdDGdXn5N5OvXnXm9kR--fd2NbxZ-s9c_w_52rW_X-n9-9_7dX__lr1-_-8OHmk_1zTf5-5v_-Zs_fvzwod99_e7zvz_X6vXf__7__fTh_c8f_C-_e__VV7979z_-8Oc_3t-9-_ar37373z_eT_f9D5_vw7uvP38_P7zP7__06fWl-aGfb_pv5q7_5uuvfvPjff_Nb3961cfXQni94B4KSRddihG6GkpaIos8ojrZ-1SIqxXnNrss6AvX4bOgkn665o9F-XzZXxTmxx95Vefz93-q0E8f5OOt-_6H7_z71xv7j_PVr776y-d__uFO_M8__ezfXv75J7779OlP9-OPv_9v5f7FT_zn--fP3_7_uwR--Xvr80VXQjruRbEJ-tQRrN3V5QfC6fziRb__8H39-GanUr_yzf_1x3e7z628IOp5W0QAjJ03yjke2bkhC5VFgrz0eIeujWCLYzcF_OLa_8W__67-l48f_vC3a7-WL3yz4J9fa_e1fP_Nz_9f73_47vu_ewHsbxD-eeO3ZN-S_fIF9d1_up9--Psqfv76lsrDfretlNO5t4jvdo27L3inqEaRIrBtqVNBeq45Hgm_t3737ser_cvf_bZP3_2n9_7Dnz7-bWn0PYTo1ApomzccOSTpmWWy8UbcswJL_MJJLV53a1ldvbh1-T5AzkpnU9YWKW4398u1cdbJIfYDbauTkWidhC20TPq6yfIf3-Rf559_-XFtf-_f_eELyzr_bi1_-9X6-2X1vu5__ccvfvLvf_jbg0uXrmdsjE6_F5lKkKtW7ibRX9SkP3z8W71fm_qPe8OnHz7-KX_4d7_5_tO3-eEPf_juhz_c9z-89ox0vWIIqiCOB4yRgllmOV-9AaYkcfAa7XBzg41RjlF7WcZvfvvbX70Tn364f_zCjZg96R8_bXyoP__DOvrLz__3p1v7etnPX__r13-_7F4HzSyPn1bPr7yvjx8-vG7r367--Y3-dNm__rTZzqW--zRH3K8X86eb-PlmU-xeUYwAV-p4OqcKuFhm4_ZNTBIWr1UXcE5UZOSs3IvB_osaxnefHyo6f_fF19Hx6b9zj_7hXXkqpMTOu8Jkk_YhPN69FpjcTbHubjTD0G0nIS-rLFy4ZWn9_eb3t1-w_rYBksvSfcoUQjoNEIOOWmFy8QlloUo-7m7rSkGtSKNtfOwC_tsLw98urHwYLHk3VUJsy4BzDyfA4cLbvekE3ixXuStlWwKLAFnC4X9z4f_vx3fMbNkbZZY3oS3mK218ZM49WXu1LxNWdW-IBb4wVsNxpX0F_u2Ff3zHwng1KW9TuReWUunV7Ph8lMRmKTpbhHjbJV6VxlEH507lz8v1l-v5v1PaEC5J6yrqm-mLVQGWBt_AU1bSC2Cl0gppbclFwda16d4D-8ultU7jJnYSDsErm_I46UG75tXVhMyNtJAijBdnd13eDdDZXy5t3X1K9pSKHJ1roRbvA35oR3rBloCmfSrTkLjXHBDLChnDv1zauFK5QWJ3sRrB1rlanK1FvBbQssu4kwOmErFLa7mejd50v1zaAFQPkAI2ucRHLiZZGkkDiBt7MBWDsYjZOn21gRcKKaS9sbSaBwJiOwidTsd72RojA9l8g_Uss-CCQrLUzCIlEFyFdZG-XFqcKmKfvaXDoiGyqu_lfbj5RO70qZDW9r1Oi-gWw0p2INwPpXWUlZ3ZSy97KdYqEEQLpauBQdsxDKwh7Xox5LrUB-yK1ZdLS1ArUTUzyVc6c9hdtAF7Yx65Dnt3apAFRohk0-xcjWht68ulvbUlBCVCZR3bCc7JEXcjcZHR2abZhgt2s8fe4veAx2VzxDeWtlX2Ek0CvbnsGuxWgxWwS-9OQ1hmPp9OwGQbOO1Y-2q509UvlzYb9trgWLt4kRpMJ8R5k-C0W5s31oVK67WE5mPdawfSHHx9ubTNgBUgwRIo92jp7NCHJSoKlp-7Ii6v2rA9bIXp9t5OtxsfNmTL5O0LmwnuAm9Uu8LA5OuWpLPvklDmqA0ei4xqa2x3Eqwvl9YDGGKd0j77RFvImtNBd29BI_ctLRz3ZLXf7bHL3HAZL823bshJZ035wJAhXZ3K5teDnwyj4xEYtmvbzot9FmsuPy6ZztD3y6Vl1mUBmxLFetb2xdO5XoeUb51ZjkMuiVI2S-xNC06VNTTkl0uLyxcfusi4Q1dWBec63nVUpTbTa1vAvke1Yu7llmoqyW15Hp5auiYrNdbeERZ6lM6NtZhl4yJWzd56el2bD3AsDromNwo3fbm02rcJyJrb-jrUYpg9cvshcOYU5iNZgp5Hy-6C0i0aEH6N37ohm4lm0L2MZGsfBb17e1rZxXAsAhXN3Vzplzz4tCS4-t2g8OXSqgInNKWSy_GaHcfPSgpusimBu8ledhBBIy5suLp50all58ul3atL3O2oAuWxBbVzZ6y9eKdOW5PbisH1LHWFQj2uWnJly8NTe5q8trKSWZEeUjmvp2fDBqm9bkZrds-WXEIIMzNckMJc9VBaUtwHdKlzBxmhgdnmkxwzoJ0u3W6JsaMzghnZEn2T3GJYb22jgouNpnFxIfTdVnmXBzJAkyxTvkAkx4hRUy8inMMhkCWJDxvy9JfV1zZtL6vcdckRdK35jNK2M9vRZ4cucCFBkKK9MsAezlqQBSuLRVfGwiDfRXwBM3mJhAdmy7FgTU2L1ZtJG-kMtLC_XNptarEiOc-h08frqHTsKUFOX5ltutIBfN2gjU0nj3qhhxF-ubRprXxwti9gLS9dCkRAAg1OJ-yK9K51GVd1ePkp0PKbV_itZ-0yWCW06RLpVlhIy1eGeUrI2kKDEpCTXb777HOA5LZatp6LDx3yBWlVyLW1zlZdfWO2M0hCmM7n1jEQCr2nJGvZhhNcdtYq8C-X1iNZZFushGCK2UdiBQ9I5V2qh3deBpYdeVEXC7F4Mq67_D5syKYOEFUM5-rdBLLbY9uBMy2fwi0EFqMCOFRXOudfqVkSD2ftKgtvOwWhFYDFAuCheWdIOL65jWi11ZUDgFWCNTPn2RhEbyytkPJdcHMxnL4FDZfTESXKUo0zcnPtEDhMuP1ElC7assXd86G0aoHbl0iuvcqwuCHr7KR0mt7HC8pc8S6Nu_Dslmia-Y4wvlxaIchLTcmXpNSvpm_aQFE9g6CQYzBEAt2gFWVlci42MS_rh6c2ciU5X8KK3j5zUMjhNdNIixzrkNmPtZr3skXmeDmZu4_Fw4bMZ5c4uMLJRbuzhdcBPuteW5uk96Imu1pG7SExS-oILb163lhay3VRBy28mIUVdWbgsXMRbXZop-XgxrvuElkh5e1Xi1lxlT2ctdi-1KJncnC8qxZLJx5KWHBpxdwnr3OWCNkxzYOdeGvz2vXl0rLvSI08MQ8WBIDmEbDdLAvZdPGC1xxpPKNdyeFT3dP23tAvl1b35Z08_USDSJ7pb2bEzVZzNayZuTqx9HRCxXws9gt8QH6lO_iptDVPpUMAklmwbCdmcPEajICd6EKQX8jlYeDsxal5YrfqvW8dfnKLzqG0xSBrOv9eKWJ6nRwXYRUnFty18uzsvNfiBJ0N7qe_XNold12js45dp3Uc-6Y24XIA0d5Xzc7GNdNyrduGAd07TBjiAY3yZXsh1T7q16tiRu-znEKlSK4UEuuAVBFH7-z4W4XbYWOFfLm0kHN3W0zj1UznPR3idAzu60jt23cAnTDI12S41kDmJwvgVzawn0ur1nu5dmKcmn4FmLhicc9VGm69Zth7dy0jCqRVxUQyQ9dbIYtphmMl1gLVNWBde0U1UHTg7Tp37eMhfGUX6PIre89Z0O0LH-bayxBkB1B5IcFiqHPI2c5Aeb1L81j0gprDnp0ifZ1lRdZHH-ba5cpYtdyNDpLts1YvJW05N3GLg_iZboeO7rhLqNaB6QwqJb5c2tyz41LIHKILyUiCovU2LglKj_AszFu0wM_m1VeDV8O-uh43ZKhUDZE6A03NHmmpAT4NXyy_8-D4OpqMmLvIcDk2xwV8c4csRCuGg7peTlXh93DpQgM6ZbOJpVycemQv0BLGSF5mOaPvw1N7GDe5Dxy-RIwbiitOerqKVTns3Gs5-bmBzF45xKRUyab1sCHL3UGR05cqr0w2WGfaMdnreBbogb7T25wZO9ZapEC1Np9yfzhr_VTuEFTStBUrhsu6GPvsvmy6B9ya9ejqHqaogPdkBCrFrx3iP_X05rgONnaG6HI7e_YyzmET7bQxy6K8emuxBWrM1iy17wHDt561LV5xZn7bB_PoKu17b_AeVu3EAb_syTt99R2oLpfc6_c2n_NED6zly6eQlFfMF-ZtONmCVOUsWHXnMc1W4d0xwxziWrFd89cQzJ_m2rSrhiYQtuogrr124qZgXLuopkWxIEZqAebDlwbFAyG49rAhDx9MNBfZZizZmyQa99yFRF5xqlg6ZnDLGvpyyIOSPMma-2H40YXHtO8umD5V7gyufReuO-xnEN-5TamClhdoyOkFWFtnsn1jad0HsbgHFh7hs5vmkNmnL2h0Ze7dihlnX7Y8y071pmS8fTjtYa69p-lq7UOQVisLN2_aLHmZz9WD12nAZdI8Cqit0XS0HRDkYUMeEnfz2TA3ZLso3lPgZbBl6G1cw3b4gE-tdJfc8kUzLVbGr1z4p9Lem2s2AB90d3jOVGzggONXz_C_597d9wgrUunyISh2m-zoXzvEf0KjfF-hHN5ZccnJ2f56DySCPvvPuXAuLUlcBAlyNh7CAXymr3hrh9yF15jOatdGbeNwa7JY-wzrmLDv1X3PrACOs26qHhNxFO2HDXm27DwwJ3Xvge_CZrqT1HDc0esuRsa0ZOatePfeWHsR2ChLHs7aqpP3ouZNc-tKzCinveJkzz-hfZxzbljtUx6KWutilPwaaPQzoSE6yF8U98LTvoHQijbx3Xb67OTN5v2aj9fdGZpwSVmHCHuaawuSkg8S4JpBNqqWnJbRHegMOdFHJG4fietmZep-ZdnF-1YMWa4Ln2bhGW9d2Bb35ptyLjncLjuFzu46sM6egXbu5Kts2vww_FxfssCjo44cOwOl7wbfDng9tgR73zYjYy4dnQwcscW5ZdnD8DNjtnl3kcs1dtvZgzPgWUyjqhju7foplz6md1DhUDq09dd4h58hC2no0tY5JdCPbJWGF0gRaXzuqp3Ac_TW0NqDJu8W7iiQenhqJWezWojVZ2jvTX5oae9c54Ih7YuhPXANIV7KNGXHM9Ntsr6xtDTnRh8NvKq-1u00ZKRl3cqDwmZG10AavZbuvHrMQcqurxb_cmnnZOnThdNxr4WzTo7oPjKT-ZXeJwaq6J72pryvnyCGJRjY8uXSHhQXWh23etQeNZ3lqR1x2gBvVc88mnruPK2CHKHFIZHL4AGNkt1y3HyL4CBXEEh3qZ8FSohc--RiziFS0xUwxZUv61B9_UDqHajpKkhZllJwrdYhH0cvQM1GDLa2AC46CcR9zqCulwxmm3wr88MIGQwLARmInAtl0dYOyCMd1KJg7i0e6-ztfV6cy7Uwswd6AGpDam_lLSCLxWv5kdW0iQaJZjuSm7T2dihEGQzepI_HiniCLJoXrI7h8qaX3I1b78qSmdRiedGQUut2Db1KuPrgHcgUuPKhQx7YhrbG9aUEeE3Yj6W7xE3pfcGGJGAFCO8ZUcllaIeLmx6e2kxCXrKvyBB5fDw8rHyfubvi1_rMNt2IqBJxjQ86HUQD9v3G0tbBJKSDhubmR2MPqzHYYsWNHXM6DDzTS3XbaugNds9WTLj9gEYtatx3xAThKGfldY70VEcbXl4TbR0GujBIWzmFe1wghFj0dNYuGK3YbI80KkJi5b6lccM6NPqYEd0bQbvPgF6ddYF3GRA9PLWxNGXFOjEth1chHlu7SZl7H7-Od0BrGTZVWPQ48aGVhLPBfbm0jXFslKeU2Ai5e9OQw2GtoVvP0HetXi0Ad_c5fpOhq-2qxluZn0OGvQBJqW5XqJ4abV868M6FcLVyrXtAQhIj8VjUqWQueSptgg4quc4e0dEgGLndb_XKSrq5gpBPIZFe09QoPYnVe1pGfkCjOOsMC8P7RqGvnm2TVzJL9Ig7qnzJ4PGBuSM0lBUOnFFV7qcOGWf0yEyNreesIQIVr-21krgrSeDVZfNOMD5RcHnLzjC9YA9nLY6IwbU2F9G23ZvxMpBYWJgG2o1LsIH3nibd9mloYtPkNwONrgTXN85kcNdFyK4duNhHGbR5BMkba9gfmoELUc02bpCdW_FhQ45Aq8oq3NcddGcHHWQPHMIgLAZMWFIQdOUqkx_0ZifEfBLQOMGtxjlKK8ti-9mfdUZHKVfCvb5eWo5lOZRP2Y7Lo2Ad3vIBaOyQgdGjGWvpjrae7cmPXyKLUqNgsjprtuLIoy14baYvyaezduiFW3aga0Ti7MPNnj5NsRgD1By9q6rlTq8ww2Fvz52r_c1U_DT0g8kxCa9G64R9dPDvVes1fMEMANgog-3RCCNOFYr5uRAP2ihUhEoc6Vh3op242FG0b8GImwCxaZHS0EACihcvtiNnxBMV76BNdXdYRddco0c4ZrrF-1Jg2n0dZ6O1WCdV18o8h7fbiocNmQUDPOTsWigzOJ_BUToVhrSV1DU0eXcgng0j6RS2FwuKtu2Jr02lLW3I0xoNvAI7NF1MujVjL9-C0WjirZLrrhyNN8bJC28sLQ78dbU9V4OY804TrcJ79ta1FWg1jT4iTxw6ASp7etMzPW_Xw1PrLhkOh71pNOK8cd0dg2N277MB1iHbtobgu4tAYJ2ZVPzSyae5Fs5uHHvBHvVpkWySfZD31MSHnAtXAxEdkkbOdj5D6vT4MB5UFsOT73PTzqWbAj1z9lTCvGPHjSSRphvleWv69Ebd4WiF8TDX7purN6pULhvwhM_ytenUdJjXTvodJCYNPfXokB3H9nD8aeetfO2RMZBQ8WK1e07wWXwsj4yyc59ggKNuyO7kGyJGSZIZ6DNgPgw_spUF7XriRvZcQ_EqKTnd7JGtQtu-o52_gcuGChm3QSzJux-AxlELwAjoTtLQnTkDVM4xXj4K2krw2tSrc-DY_VIBnfDw3ALwQOrxVVqKp2Ats9YqUoFkUzzXNS-ePAV9zh6hDXvOKEw8-Jo8iVWRl6Vd3Puki_ucdSJxGg11NdkIbEuAaScpmknBXkcykVDeWFqINdNOr1GJRU07uDfvcdnYwt1ZeUpjiK3tqrj34CrTOLfB4QfZW6yFKxVdCmZCSXbZwK6ejpqbDpswBzdrXrsnWBvWwjMKnYeztutwmKFEj9RiocCqYQ7L56bfZghdyGV9-ew1wyftnB4LAB9Ke2FfyXkyA-c-jDy4B6uLefsms1-VDMA2hEmyYhxOt5ubDz7wtbZnPxTYBkqilX1zWpilg9d0DJ1_VhlnDchwZ1Fd8ak1335rGwX3DESxxrbQVmd0WI2c7l4xgljm0BrVZt7qjBr0yyCZd6za56G0KQMdYlZGBr3U8S-Ko5yDzIvWjHfKaefgpi5MizzDEgU_SMzvqKKheyTRIEItsyJLYK_aDfeu46MLktyHVNnnCFBqHVV8PlDxTYLLLUfNc-GWNR-j2NlgfMH2ACJ2W6CjytHhCCEPiOyVD3wtF5akDFSmm5tFlq2SGjE9o482FeeYd8eeziRHcD_k1Ry_bz5rOQ3Iy5poD0gyEPFp4HMLLLDIx00wpHCOWj8ATwzCyvKqzwPQ6JeGPtpMbYd5PCd-POP1uFWt0QOSBB6YlshxDzwla0TzjKQPpR032XZHs2Mk98hdrJDENo24XNVx-LXJ7NsDj_agVIlww35FF_JzG7UElnWEbA0sxV1DgqHzyqs2nNQKdNsyavXpMIcrRkuweIkhvigxvwWuupQbVe8Jqz2dOw6_DGORy6Ejxm0y_qvtKRq9qbMW1ZtVFkFSAYP0nYxUJCtLhJWHhXAUmasGayu3Ubm4zIxNdYRHnf_A_CCcoj29CDhvz8ZbAAtIfBxq54DpoE-xR4NuVreuyhBenSAPZ-1N7i0HLY4vHmmOhJ2iLKS5J0dOyDGPNR6mXUKHjhQO84HnQdEIZzQgcqp5sYsfHuJl7DEWqnfgfDzUIcAAQ75vaToF3JnoD56fNTBu7Hs7zOsO6ONnQKA6xIScc9VRBXn7gTqbDXADQo4Itt-8IY_gb9cFg1A8JAObjqxottJDvsZTpgl2YN_ju1Jd-hZH9voVN8TPaBRYjLxkBmZFGskRCoHjCp-pBWrRBbTet1FnVo950Lji3l-Vb_x0cl1P2a27E0zoMJcNLeZDRjqk7pA4l1fTdTDOmYmOKtuS6_WERpWYdlguW07jehrAa9DFFoG07sE0zklvpUycTvPOwYC6zgNfW3ueE3XyXieNoXc0p8JtOnHNF8EZ49xSCB5d34F9JMct1fLWp5Z7GuFtNFqEzY14ckisrFwRcO9ga3zSRpQbY9SJAxGjQRTC87AhV8OQapa5TP0AvZBf4lsxljBhWJy0jcaZJbKbjsuryV20fsW_8felDYNqVdNjYNdiKZIwOSxVvDQNCpQM-n4pZR26xQNf15WHs3Y4EZ9qjSlmT69GqMMa1o0Sexn_5vAY5WP0EDNQazr9WwL5oLLIK0tejrhoOzla97RNMGTaGa_Tvr16tQ_6ArvOrW0ggzum1VuBRqM1ZoBRAY0oJQG3x3BjHH1n4lGBBcrHS9jGmgxlg8pgBsR64GvxjmGudFj-undEKbprVC7VmfvCEHz3Lj08GHnWtiZFN6oTTxuyrbtfO0hl-6bB6PAC7LtJ7146znjdqaMIunldIGm9ZOhVRE9tlJkE7r6LAfAMQk99yEcVPzkDsi8l-cthncf64EwzWHLknHoorWzpnnULl9yYY0_cARqP5AdiN7yozCFxuSoGYw7ZqA16Sd7K1yq3SdEdrk2VxDp7Ttgzwq7B9y-ZJKPoLN2sO97yPKM7zN3nYa7dW0GTxdzVN-myWd9kmhvvIO8DKZEFj0YW0pQg50bBKj_88NTW4RF2iiM4dFwFyaK6zD40fqWu24g00QYymkFxpYZ7RhJ3HmRvvRGlytBntNbVMhKxdYYODyB6mf8vjxxoJ1JczFhEPGKunQ_0wDDwwRedNsPoVSm3LxVjKO24dM7m6r1Mz8gsRqEnmwPJE94sMR_JyFXJIGK6M6AsG_0xQ4mPQHmOxukdlyUdo2HkC67F1SW8HugBwo0QevMerBxIfbFZo2yTG4dtFu6SrjvinDVTfN27vROnP32ALA7HZ4SjxtiZq-5ySM-4MbrAGEcO06DXL-HvkWkTgMfuy_Age1PdaHfQp6O4zrAB40UaZ6fzaPZqIHbd7BuvKMyOejV1rfD8Fer6ZzRqEw8gcs_S14MeVe1ulj6zoYPnyBBUlVKX3jjaq4aHxBZ4a2lLZt4QIw6fLVLMUj3bcvZcJ7IXURsXRoaoA6C8FKGE554d90kbNZLqQTEzwVArD1L56tSR3kubdcOqGpRwWidOHhVE3gXG8NAhLyzYbeOkHyBOLqyWudjwquixCZO1Ua6KrOpzZ8RrZCV9cg-swB4kivXmpvAXC39nxaTfwWocLyJx3Du6iVqydOmZ4zdAn4BGIMgYQSTqoPSxcfwvNTczx-2wO6KHdAkGVrxjaOe1GSux3gw05uKJWTDc6uK5QnEh8hkD5dknY3uuMXULUmPwqI_xNU0A3_00107Hao0Hl45QY0yrMGEGOkyqtNQY8-RSYU9_4ZIDDa8lQND-JFblHrGSp5rlCbZNdx2mwFi4Rr5QmlZHx8N7GQdttDV6mDj2MNdm0PjAxhA5Nkuf0IG-QvGC94ExePttCbPeMuEVElf3hh5W6MHzMyilNywaD2GOf808fNcpYzxmK1orFl466MjAM1pEJO_Bgd8qMX8J99a4_yJs1HrD761x0fTWGlsX1HhYl1XShoChzo7KZJvM8Ph01q6C8T0MGp6h401gGy8CXxtSo49x2yDyjhzFt3HcHKs8mx7O2jWenGku6-5rRyMvRepgfgN-DQ98gfWM0mfItyFIg0zJqGE_yN5yQZHumV63j37_ACUB9Q61l0k-t19euAfe0hh2dRt3qxzlB6ARlq1tQyiUQp5Nu3cx-wTotI-fCnVUfNE0UoJo1gnSoDbbcvnNaFQd9QmnQOCxGntF6rTls3CQ0JkUdFByO2Nwms8_-v_ZYmCvJxNmnuy2gS8dh_4cq3G3xYhJl8o9l1Bs_A8a1IexAkc9aSfPkzZK1rCNcXk8ittX4cZaJkHge2xbdJF6WFsqv0cvckiFM--rDxhy9HB2a2mM62QlTzaLwrD9ansc1ZVxQYDXZbIcNTip2Jrd7omvvWdMPzfsoC8d8NmOujadOzIr0rLBS0GajDXP-G4KrZxkyMi3olETJFaTS-I0JwE5teOtweTKANbcvsN9hgzwO4IkjLPqjpcV8IHUm2CV2t58IyYoRnoEmS8pJGnqyVxUh30U47xdV85hFzjCX6YHeiDPZBwdcdqzXOyMq-KucQGPBnyNntujal8fddnBiNcUzDon7oM2aoxhaEH7-PxvXj1E0JrEFeRjQ8UvTciZo8TmAG5viuxofOqQR5OTB0c6DhPi44ACiXNnnc4eVYtQHQolw7OIbBhsbDmIJW8t7ai_cUxFEAgUE_9D6Fl3yK1ROa9J7BiV6khmPZZPnoNM2FpYP2HIR3NEzFl7js8d2ePowPRTMUI6aJGUY7jvTDy5CYwjGI9I0oOAZvOEBfHgu5JrPKKhieVmx0cON479iWY6hQnq0xJMmsA0iiNpfIAsbgAL-GbuEa4cvGRDlYAdz5c2x-Cc4aZmr5v0pJIetNAGUn8obRMirMbmLZ17brE5L6wRJRmP2XUpr30DhtBgbjhwY22Dl0zsbWctFvTNGB3T8FR1cwKrxneoajtO5oW1F97imQzXnJdWOD5lgKeztpVx8khGXG9KRxypzqyRfRF6II8600mQaJoEHKyN1CDh51c0pT9nWch4p1df8lHi5PED2IzNPA7amWbF0Zwn7AbjrlWxZci0mY6eJOaSDnSO7B60e_HQAkA5jDtklSIuZZ88uUhlAptMiO47kUz3wRXPdu2iImJzwpERaA-FCk0Fzn1GMuKGwtYX_dAE1K0zsueR07_1rC3IO0LZEShuTOGJBdD9cuUt8xECueN5ETlj0B_bmkXfOrH1PrjiA0apeNXuMi80zxzR5OLdVw-dm5Og4yKxRuQ0LfKpVudVTdFPWRbDOul-HRe71tq7sksuQWSG7gqD-8paG4NtSfDWe-BsjvVED7gQjTLqUNOtKN1EZ7ldS5vUHWW6x4om3aNGLDyxWoNwGtzO86RozCDWyXejJtn62l-8LERkzBmjGTW-NKyH2B2iH27OaAKr3krqLTowGvjYWppR7Yk1BHExLwc2uut19t7QkTPaBVBmOJiZSx7aKJfuuCijS1m-oZPhMx_rkiMo8kw1cc2RUWKNFJE6rlxgggfIAknG5tdzGK3h3obplt2MUMsMN78eDBploCQKDroyfXdeSHso7Sh8xt-6iEcrHcVaPfIAXLecybGu7yN4bswsY-g6SYfIw0s8nLUbF7oLBeRmT5McVl_Lx15-qHQyjapxT9aYTCdn4TmS9pdo6Y2lvbRwYh4mBGp0G4WLrVeDxaZDVflyY9nkSpm6ytk86OxlSjR-JPWqa44WHQNkItASGCJ4ND9r4nrSSwlq5sZe4Gae0GeHHMEHY8gkK1nY9lHWr9MMnMvOpotDPzbjyBrZswYX4EAFn4MFt5jhA4aMfiVGNLTvKA2uCY2R90SCaB3sNTYmmTwUP7V0Od-rcYbkUuWHDhnkDDwpoDwZHksmXUXylRBjzWZj5D-6LYqGlJ-wsXuhQv3SW5_aaSUn5IEsiUakuen4ahdxBuf7OZssab8CNcghBz8SkTXA_HlKe5uwtJ4sIckRWk2fMBsNX1KKDOgV0P7agGY4Zzy8ChsXHOoHUo9C4KXZP6NtYby4LZc2JeLLWciogwBrDGBIq_m214vJVXuyTteOGZW2OmXny8ipPCbnQzekbQGPuQJIeqSZZ6-L8zYAxX6NKfnZOo0KHbiW2yQ4QWw1hnFtjLFY9gjwqTeWk7ZdVhUadhOEmxPfHAnWYTDS4JoCgihMd5M53orJa2yPNWTLGK1y-74bJmODxAVDHs5akB4L_xFFABmgemQsZGPLxIizVwNmEQksuuwD9JwLShs2PsVvjmViTcLGykOAu3pWjl6ylD49uoSBT-_au2mE1F6WQWH7FRT5CFmA7um_XpqiEUBOyKD4yFiPc1zaVaMhAmpJi1ZOfiFhwPQgoLEyeCloJlxT1Wuvsf2N5zQXndCajtQMrzNS8V0bOoYPk6aoN5swEdH0HqZzbTQcOemYFDrbR-hkpSGP6sKiVkwnqIaLwqUnPPXBhCk8AuydFWJnHK88d2O4mJi8lV0v3pJHz46H-BzDMwLgnYLraa5lnT4TX2668BEip4zvG4ej6jVJe8MEjzyy56H2kS4kTiw2PgX5aYxPH2Eko5vEt6mOXWPiqSfp0ET4kG6cQUrijgVNGXE0RdgPQGNr3uuziLvA_JrfCxPWMmI3TVy7C-WOBr8AtOtM5hqYqdzut_K17MPshB_pE6RCMgKhyZ2c4KRc1BYbYfKsB9YZSRCaN8-WtY0esix03F686c6ey6xn6NPKvDrSFmDYU2Sp8UudicyqjCFRMHGwtgc0KnNIHGSfYMGZQCplBthJNNgJ0wjbvoM5It4aX4fUTttowzg_0AOqY954yQxyYiruQYV6aVBkNMFdA33QMIRWAWSwzBfkPffyA_OjUiIVkzeIUGNiMBkPktxRWqKc3idnX7jglJNMeAS6O2tP9MBbTZijewA_EscmS8TTe-WKG518oGj0d04XZqw75wAzhY8Ty688Bh4Mox9lw47wxNrcl7Rx66TpTY5rpuYYLM6kRwzvx9MYj6XJPPYDPZBLERU4cizAR6wFIZXOegl8gnADq4678Ny91m7eU9bJGE7PJ39tvZAygiEUAHDpgBN6JgHu2qLEVxbSNn-pKveVVQy1p1fzh6f2Isn4rpV67_EN2l7aNoMfTmrUGFqN6jrxzH33CF2nXcgjOHqrgEbvZb3Nfk4PeWgqDkOnTIoFlew-ySRDDHfFmDDgejSNz4krHs7aEYCrHTtD2Y-h1PH6ZA1Lio23pi7ESn1RcUOVntwL7mgmpp96YH7GDgZ3ckpq0l98FxyYCejKpB-x4oEls-sYzWMQlypLJygm6mH40ZygORWlvuN4mKCWieGJ0cyY7xs4GGjM7D1CIj9j2QOtEDr4cNZORHy9ArpHBAi8ehSDvSvyiipPr8orl9ioYreb1CuC0I58ztB-Y5bFSRipHqJ20K2x301wkuj2IpFyGrXQcVnwgvcmoRFoblaLPqBR80cwltOyuo4jnMBprEf1Pen3sPlOSKnquIbVjsKyfKGE3OmhT1HXy9gO07173tdnEd30wQWJV_LS3TGwffk8HXJ8Qvi5jzvbQ9Q1MbwGp9WBk-HsE6xaky_hkQuEz1r36pARDhNa8Eo7qHFSd_NDaR2nfbDG6sT06aQYZoPZJ-I1_nUOKeav7MsCJV5HeuQ6Gm_218Y8fg3NST11UEUc-9g4QxpgRCewrURlxkbmOMjz-WoSytd9wpBp7zvpaFTH6trdwdlz4pkOkBGHKG3dwjniDuwFM0NGmsjWBzuXjQ4GpCc-2kXYxxmJIwGhPKt37MRzuJb3ND1asH1SC5qdbz-E5r7yEqaNmD-CAT29MHUKEk9-rY7jcrVe4zujbs-QPMF8AyuPNPdBQONGSdOksAjnteC9ofCkFdQ2wS4a3FTFzmwY2wSMiEdMYm_la4mP-Z4IAaDhT8n1fm48YmF7a054ruvkdV2589iKwJ2daiyPD22UK75CZpasg2ekkX7oUI6sY1gThGknjFLad61RGCy4E7_n2-7DWRtnqa694tZEBiye8Gaag318i7iGzwOHeJmDZwPdEdhLz_y5nCfm58qR1jGFsO3u8SiMHCwqTuQkQvLxa3BGAZoW7FF2ppm4LxH-k-cnYAijkrlIMfGuCXaYMN2ZSPZodlOa9mSQ2QScCSWPI3ctfetZO-6esyadYwzJe6vtXs0yNuoTwuNcT58gkTtYjrCxBqvPhjEZZw86ZGviMikzXa_Hq2ii8RiHhBNtuYHIV9c-Z02y0eH50zJ7Wp-nwAMdjnaemImTnGRPH_nhKedjOPG785cwxvLYk_lG0xH51j1N_2Z5ENBEpa_UaStGYzIxBdcFZy_GWIPCTl7cMo1YPYt_YKNQmNiL3g9t1Giud270TLFXyPSaVCGe7OB9h9c_e-fpMTWPzKKwuBrXjIPdv4wpefqDKP_wZ3WwXvP3PJmHTcdCDW5jfKJOxEUj6_cDY1GDGtXqZNRSaQ5RPHniKngmXbfkGM8LVUfL0n50BfjScdtMHuwwNSIneQyx8_d2utcLIP3r_FWtv_43zMsaJvFsAAA)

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
