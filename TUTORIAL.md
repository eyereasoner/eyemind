# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> From data to proof

```text
Title:      From Data to Proof: A Tutorial in Logic Markdown
Version:    eyemind 1.4.0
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
| [2. Say what you expect](#2-say-what-you-expect) | Did we write the rule we meant? | expectations |
| [3. What is not written down](#3-what-is-not-written-down) | What is on the shelf? | `not` |
| [4. Days and money](#4-days-and-money) | What does Sam owe? | dates, exact sums |
| [5. Follow the thread](#5-follow-the-thread) | What must come before the course? | recursion |
| [6. Something without a name](#6-something-without-a-name) | Which locker? | `some` |
| [7. One of the two](#7-one-of-the-two) | Who broke the drill? | `or`, `never`, `certain`, `open` |
| [8. Names that travel](#8-names-that-travel) | Whose Noor, which saw? | links, properties |
| [9. Facts from elsewhere](#9-facts-from-elsewhere) | Where is the saw? | RDF data in every syntax |
| [10. Words that promise more](#10-words-that-promise-more) | Do I need gloves? Can I lift it? | SKOS, QUDT, OWL, SHACL, ODRL |
| [11. News that keeps coming](#11-news-that-keeps-coming) | What came back broken? | messages, quotation, signatures |
| [12. Do not take my word for it](#12-do-not-take-my-word-for-it) | Is the answer right? | explanations, proofs, checking |
| [13. Prove it and keep it secret](#13-prove-it-and-keep-it-secret) | Are you old enough? | selective disclosure |
| [14. One logic, many tongues](#14-one-logic-many-tongues) | Can my colleague use Prolog? | the other languages |
| [15. Take it home](#15-take-it-home) | And now? | command line, library, limits |

Each chapter stands on its own and takes a few minutes. The history at the end of each is there because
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
### mayBorrow(?person, ?tool)

- mayBorrow(Noor, chainsaw)
- mayBorrow(Noor, hedge trimmer)
```

A **fact** is a relation with values between parentheses. You choose the word. A **rule** has its conclusion as
a heading and its conditions as the list below it. `?person` is a variable: a blank to be filled in, and the
same blank everywhere in the rule. The conditions `followed(?person, ?course)` and
`covers(?course, ?tool)` share a course, and that is how Noor reaches the hedge trimmer, which nobody mentioned with Noor's name.

The three headings `## Facts`, `## Rules` and `## Questions` are read exactly. All the other text is for people.

**Try it.** Let Sam follow the chainsaw course. How many answers do you get?

<details><summary>Answer</summary><p>Add <code>- followed(Sam, chainsaw course)</code> under the facts. There are now four answers: two people, two tools each. The rule did not change.</p></details>

*Where it comes from.* Aristotle described a deduction as speech in which, "certain things having been supposed",
something different from them "results of necessity". Replace *speech* by *page*, and that is what you have just run.
[Aristotle's logic](https://plato.stanford.edu/entries/aristotle-logic/)

*Next deck:* [Three generations](https://eyereasoner.github.io/eyemind/examples/deck/family-md)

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

*Where it comes from.* In 2002 Ward Cunningham made Fit, in which customers wrote examples in an ordinary document and
the cells turned green or red. Programmers still had to connect each document to their software. Here the rule and its test
are on one page.
[Framework for integrated test](https://en.wikipedia.org/wiki/Framework_for_integrated_test)

*Next deck:* [A travel discount](https://eyereasoner.github.io/eyemind/examples/deck/discount-md)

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
```

<!-- run shelf.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA2VQuw6DMAz8FctZQEordc3C1omlpSNLRFyBFOyKhLYS4t8roPS5-U73sD3gFc1OY5C-qwjNgGxbQoOhJn_etg41RrpHNKgU7G0VQ8klbyCK-KSqbcPB3tIX47rG-zf01jnqZiyci-VFoKGw7Se76DTkxDadCpSCY-8pLLMCTxyTbMpMl_6ncaY0ZBfqgnC6yoVPNRXTCV-meaeV2ABL_A1WCg49hdgIh7XoLwpHja246U04PgDR79EiQgEAAA)

<!-- answer -->

```markdown
- onTheShelf(chainsaw)
```

`not` means that the page gives no reason to believe something. It is a strong word, since it treats the list
as complete. For loans that is reasonable: the volunteers write down every one. For
`not allergic(?person, bees)` it would be reckless. An empty field is not a no.

**Try it.** Sam brings the drill back. What do you change?

<details><summary>Answer</summary><p>Remove <code>- onLoan(drill, Sam)</code>. The drill appears on the shelf, and it is no longer lent. New knowledge normally only adds answers. With <code>not</code> it can take them away.</p></details>

*Where it comes from.* A timetable lists the trains that run and says nothing about the others. In 1978 Raymond Reiter gave
this way of reading the name *closed-world assumption*, and in the same volume Keith Clark worked out when a failed search may count as a no.
[Clark, *Negation as Failure*](https://www.krichardson.me/files/naf.pdf)

*Next deck:* [A day of track repairs](https://eyereasoner.github.io/eyemind/examples/deck/routes-md)

## 4. Days and money

*What does Sam owe?*

<!-- file costs.md -->

```markdown
## Facts

- today(2027-03-20)
- loan(Noor, chainsaw, 2, 2027-03-22)
- loan(Sam, drill, 3, 2027-03-18)
- price(chainsaw, 12.50)
- price(drill, 0.10)

## Rules

A loan has a number of days and the day it is due.

### costs(?person, ?tool, ?total)

- loan(?person, ?tool, ?days, ?due)
- price(?tool, ?perDay)
- ?total = ?days * ?perDay

### overdue(?person, ?tool)

- loan(?person, ?tool, ?days, ?due)
- today(?today)
- ?due < ?today

## Questions

- costs(?person, ?tool, ?total)
- overdue(?person, ?tool)
```

<!-- run costs.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA5VSTUvDQBD9K8PkksomJCmiBKUI4lFQr72M2ZEGkp2yH9VS-t8lu60tioinYee9fe_Nzu5wg22t0EmwHWO7Q0MjY4udOO_KUaNCzx8eW8wyeKDOu6VZmgK8aNrmTdVcFdW8aKrZ1ByETP4oYhV0K-qNo3cFjYIvWnOivdCoQNt-GBTMT5T6OlLWtu84P4nUTXlZnSGHi1VZT92lyTJ4DgPHcHfRAFbkgMCE8ZUtyBto2jogo8GveDpA76F3oAOXSSGDOHS-WLN1YhQsvMgQi6dhluaO2X8wJu2pBD7LeATXbO9pG4EkBbfpBlwcwWMA2bDVgb8Z_Mc67WURS7LUgeEGUufwVE-Bne_FHHb5x9jF77Fwr3AUPX0Y3H8C7YPzaEwCAAA)

<!-- answer -->

```markdown
### costs(?person, ?tool, ?total)

- costs(Noor, chainsaw, 25)
- costs(Sam, drill, 0.3)

### overdue(?person, ?tool)

- overdue(Sam, drill)
```

Three times ten cents is thirty cents. That sounds obvious, but many programs answer 0.30000000000000004, because
they count in binary fractions. eyemind keeps whole numbers and decimals exact. Square roots, logarithms and sines are rounded, and
their answers end in an exponent such as `e0` so that you can tell.

The page has to state what day it is. That is on purpose: the same page gives the same answer tomorrow, and its proof stays
valid. Dates can be compared but not subtracted, which is why the number of days is a fact here.

**Try it.** Give everybody a discount of ten percent.

<details><summary>Answer</summary><p>Write <code>- ?total = ?days * ?perDay * 0.9</code>. Noor pays 22.5 and Sam 0.27. Keep the spaces around the operators.</p></details>

*Where it comes from.* In 1585 Simon Stevin, who is assumed to come from Bruges, published *De Thiende*, a booklet in Dutch for surveyors, measurers of
tapestry and merchants. Stevin did not invent decimal fractions, but helped to make them everybody's business, and thought that decimal
coins were only a question of time.
[De Thiende](https://en.wikipedia.org/wiki/De_Thiende) · [Simon Stevin](https://en.wikipedia.org/wiki/Simon_Stevin)

*Next decks:* [Which school trip can we afford?](https://eyereasoner.github.io/eyemind/examples/deck/school-trip-md) ·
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
```

<!-- run courses.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA52QvQ7CMAyEX8VyllYKSKxdurHD3CU0LkRqHRQnLaji3RGUPxWxsFn2d2f7RuyxWGkUn0JNWIzIpiMssPYpCMmys6gx0iligUrB2tRRKq54AUxkJasPxrGYASaBhqMfKED0vn208jf8NdMgpqF4BuqJHe8_2IFa63j_G6xYKdimlmSqFeyo8YGysnFBoobytf_tWj7tJij_S9o5a9vpr7nuNbpft0kk0Xl-JDaDZ9HlFeNFY-ftLX-8XAEr70FXmwEAAA)

<!-- answer -->

```markdown
- before(power tool course, chainsaw course)
- before(safety evening, chainsaw course)
```

Two headings with the same words are two ways to reach one conclusion. The first starts the chain. The second makes it one link longer.
eyemind repeats the rules until nothing new appears, so even a chain that bites its own tail comes to an end.

**Try it.** Let the safety evening need the chainsaw course. What comes before what?

<details><summary>Answer</summary><p>Add <code>- needs(safety evening, chainsaw course)</code>. The chainsaw course now comes before itself, and the run still ends. Ask <code>- before(?course, ?course)</code>, and you have a test for impossible timetables.</p></details>

*Where it comes from.* In 1976 Maarten van Emden and Robert Kowalski showed that repeating rules until nothing changes gives
exactly the smallest world in which all of them are true. The procedure and the meaning turn out to be the same thing.
[*The Semantics of Predicate Logic as a Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/kowalski-van_emden.pdf)

*Next deck:* [What rests on this work?](https://eyereasoner.github.io/eyemind/examples/deck/open-web-md)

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
```

<!-- run lockers.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA4WPMQvCMBCF_8pxWVqIgmuWbo6CunaJyYHFJCe5VIXS_y61Fezkdrx77757Az7Q7DQK99kRmgGTjYQGA7sbZdlGjxoLvQoaVAr21hVpU5s2cGG-ka8OzFmDu9ouiX3WP5uzjRp87kKop4RScOoDyTwrmAlVc6csnDQ0hTloaGa9XkHWpg9EONLXvJw_9iSl47Q8-BeAo8bIfqqL4xvLJ6xnCgEAAA)

<!-- answer -->

```markdown
- locker(Noor, chainsaw, *locker 1*)
- locker(Sam, drill, *locker 2*)
```

The names in italics are made up for this answer. They say that there is a locker, and that the rule gives each booking its own.
Which locker it is depends on the other values in the conclusion, here the person and the tool.

**Try it.** Give each person one locker, however many tools they book.

<details><summary>Answer</summary><p>Make the heading <code>### locker(?person, ?locker)</code>, change the question in the same way, and book a second tool for Noor. The tool is no longer in the conclusion, so both bookings lead to one locker.</p></details>

*Where it comes from.* The Norwegian logician Thoralf Skolem replaced "there is something" by a name built from the things it depends on. eyemind
does the same behind the italics.
[Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

*Next deck:* [Somebody's parent, somebody's invoice](https://eyereasoner.github.io/eyemind/examples/deck/existential-rules-md)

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
```

<!-- run broken.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA2WQMQvCMBCF_0q4LC1EwbVLN0dBu2aJ7VGK5i4kqSil_11sI612u3vv8b3jBnhAcVAQuPc1QjEAGYtQwNXzDWlvG1AQ8RmhACnF0dQxaNK0E63n3mUnZq9Ea3yDNEv5YlbGbjxNUopLf8cwz1JMTRMoF-zTWhmbfwPOvEJWLoBdypQOfWBaFSZFifKn7txjiB1TurxGH01Hf9xF39LZIa3v1ASjAsvN51MwvgGCl0WERQEAAA)

<!-- answer -->

```markdown
### certain pays(?group)

- certain pays(garden group)

### certain broke(?person)

No answers.

### open broke(Noor)

- open broke(Noor): broke(Sam), pays(garden group), never broke(Noor)
```

The garden group pays, whoever it was. `certain` asks what holds in every case. `open` asks for a case in which
something does *not* hold, and describes one after the colon. An open case is often the more useful answer, as it
tells you what to go and ask.

Sam turns out to have been abroad. Write a heading `### never broke(Sam)`. Now `certain broke(Noor)` holds, by
elimination. Note the two ways to say no: `not` is "we have no reason to think so", and `never` is "it is false".

An amount can be unknown too. If neither of two people earns more than 24,000, they earn at most 48,000 together, and
eyemind can use that without knowing either income.

**Try it.** Put Sam in the paint group. Who pays?

<details><summary>Answer</summary><p>Change the second fact to <code>- group(Sam, paint group)</code>. No group is certain to pay any more. Ask <code>open pays(garden group)</code> to see the case in which it does not.</p></details>

*Where it comes from.* If one of two things holds, and each leads to the same conclusion, the conclusion stands. Stanisław Jaśkowski and Gerhard Gentzen
gave this step its place in logic in the 1930s, in systems that follow the way people really argue.
[Natural deduction](https://plato.stanford.edu/entries/natural-deduction/)

*Next decks:* [Beetle](https://eyereasoner.github.io/eyemind/examples/deck/beetle-md) ·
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

[Noor]: https://example.org/people/noor
[chainsaw course]: https://example.org/tools#ChainsawCourse
[chainsaw]: https://example.org/tools#Chainsaw
[saw 7]: https://example.org/tools#saw7
[followed]: https://example.org/tools#followed
[covers]: https://example.org/tools#covers
[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
```

<!-- run names.md -->

[▶ Run this page](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42SwWrDMBBEf0XIFwfsqEkPIboEGuix0F4tH4StNKb2rtHKUULIvxdbDk6bEnqS2HmzGgad-YHLRcIJO1sYLs8cdGO4HA6aNyVPuDNHxyWPIvaqC0cKFKQs22FdozdlHmdviDZPWFbsdQWkPSuws2Ty2QAWeDCW8vhOvnGMqDu1Jo-znln9lhVEEfvoakPhHrFGn17QWvTxpjWWEBK2cYj17C7hpIenfwYbhwnbfFVQ3iYZ1k3zIcJ7Z8hVCGMPU4hrDVOGMJFs71xLUghz1E1bmznaT9EabGsjANEquKvmb0-_mKLtyG4H9Mb8L5eCsd5HMGm_UjAV-Ii9Qn2QUOgjOiAKQsGBlEJ47-f-eeAW6_VaPC3FcpnacpfSCZw-pkBR71DALwlvsOy_KL98A-VZ40S-AgAA)

<!-- answer -->

```markdown
- mayBorrow([Noor], [saw 7])

[Noor]: https://example.org/people/noor
[saw 7]: https://example.org/tools#saw7
```

The address is the name, and the word in brackets is only how we show it. If another page writes `[N. Peeters]` with the same address, the
two are one person. eyemind compares addresses and never visits them. A relation can have an address as well. `[type]` here is the property that
the whole Web of data uses to say what kind of thing something is.

Something that has no address can still have a name on this page alone, such as `[the torn glove](#glove)`.

**Try it.** Delete the last line of the page and run it.

<details><summary>Answer</summary><p>eyemind stops and asks you to give <code>[type]</code> an address. A typing mistake cannot quietly become a new name.</p></details>

*Where it comes from.* In March 1989 Tim Berners-Lee proposed a web of notes to CERN, where knowledge kept leaving with the people who had it. The arrows between the notes had labels
that said what kind of link it was. The Web that conquered the world mostly dropped the labels. On this page they are back.
[*Information Management: A Proposal*](https://www.w3.org/History/1989/proposal.html)

*Next decks:* [Is Socrates mortal?](https://eyereasoner.github.io/eyemind/examples/deck/socrates-md) ·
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

[chainsaw]: https://example.org/tools#Chainsaw
[shelf]: https://example.org/tools#shelf
[saw 7]: https://example.org/tools#saw7
[saw 9]: https://example.org/tools#saw9
```

<!-- run fetch.md stock.ttl -->

[▶ Run this page with its data](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA4WS0WvCMBDG_5Xj-qKQVdwGYjbmNmWPg-3V-hDS61qWJiVJV0H830faqnOivh253333fUc2-IN8zNCZ2kpCvkEtSkKOGXmZx2WKDD2tPXKMIlgILxKd6BuQuSi0E81g5o1RQygcCFjuXlcBcTmprOszmFVKSGq5ZdtYBZ0ogjchves0M6OUaSgdvBtj2X4FSFNbR8N-4LNW5Lo6gtblYFaRdUYzOF72T3VPnQqf5Dnnv_fwUZPzhdE749dcHA7DIfe-cnw0orUoK0WxsV-jMOCieQ8luj_RJbglAikamFwmRTPpwek1cJpoZChNWQkd8iFf7n-E80Z-x96rw5d4rixlxRo4PJ6XfYI43IAHHyCA72LCA_A2BST4eptgwAI0PQfNxz2U2kKpu4AtQvWXebnvGNyutgxLkwbnuP0FkN1-d-cCAAA)

<!-- answer -->

```markdown
- fetch(Noor, [saw 7], B2)
- fetch(Noor, [saw 9], C1)
```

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

[▶ Run it with the JSON-LD data](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA42SW2-CMBSA_0pzeNGk07gtMfZFN80el2yvlIeuVGErPYQWcSH896WA7kLUvcE53_nOJa1hD2xGwWJZSAWsBiMyBQy2yslkksVAwamDAwZBQDbCCW64uSEyEamxohotHaIek9QSQcJjNPKITZTednlKlrkWUrVc2CYi7wkC8iSks51zi1pjpeLRM2JBTy2IxLKwatwXvJZa2e47IO2Uo2WuCouGkt_N_lhP1FA82Ofc_P0ML6WyLkVzHPzaFN-HYSRxLrdsOlUHkeVaTbDYTX2BDdY9xE1_oktwS3hSVGR-mRTVvAcX18AFN0BBYpYL4_cDFp5ehHUoPybvFo3-8SpqbgjhsJJofIQDIzWH1R6lePM_HM435EB96Zuw6grKoaF9o10h8sTjoQ-Qtlsad_Xdrp3Vfea99XTXNtEdrk083h69Q83i_5r17IwmLlKt7waijQ8PLA_3HBovibhpuIEmaihkGPvTQ_MFqek5NqgDAAA)

<!-- answer -->

```markdown
- fetch(Noor, [saw 7], B2)
- fetch(Noor, [saw 9], C1)
```

eyemind reads Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD, Jelly and the data embedded in web pages, and
[converts between most of them](https://eyereasoner.github.io/eyemind/BOOK#18-rdf-formats).

*Where it comes from.* W3C published the first RDF recommendation in 1999. Its idea is small: say everything in sentences of three words, a subject, a
property and a value. That is also what `[shelf](?tool, ?place)` is.
[RDF Model and Syntax](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/)

*Next deck:* [Reminders for overdue loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-md)

## 10. Words that promise more

*Do I need gloves?*

A catalogue says that a chainsaw is a kind of saw and that a saw is a sharp tool. It leaves the conclusion to you.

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

[kind]: https://example.org/tools#kind
[broader transitive]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[sharp tool]: https://example.org/tools#sharpTool
[saw 7]: https://example.org/tools#saw7
```

<!-- run gloves.md kinds.ttl --skos -->

[▶ Run this page with SKOS](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA4VRwW7CMAz9Fcu9gNQ1DCYhRdPYYdLOm7jRHrI2g4g0qZKUICH-fXJbYNKA3ez4vef34gPukD-m6G3rSon8gEbUEjmutd1Jn9UVphjkPiDHJIE3EURucvMAW2Wq0SJYq1NYUDMG5WFFVUHz1lTSjbpJCouoKul6xJezopIOghPGq6B2siDFJIHPVkvf1wlEKdx756HfMr619s-yld8I1wBhivEg_dFKH5Q1vle5Kt5757AJofGcMbkXdaNlZt2aEcgnBMjNtQQ9izMWY8zirONMJ5MnNpkyv7WeldbJZCAuz7zc_DZ7b3UHW1qriSIizO-jRZznBlMsbd0IQ8GRr863pRw-C0FfbvvaOPmt9sDh-bbsC2S5OSEp1oD-L3fHyw0vN0IZct9xT9_I6SXLDb8yOaUeBCgXcLIPFzGiVk5pPTuNuo7e8VgcU6xtRakxRVJHHlwrjz82j7Su-QIAAA)

<!-- answer -->

```markdown
- wearGloves([saw 7])
```

The data uses SKOS, a vocabulary for thesauri that says what *broader* means. With the option `--skos` eyemind
knows it too. Switch it off in the playground, and the gloves stay at home.

*Can I lift it?*

One supplier weighs in pounds and another in kilograms. With `--qudt` every quantity gets one unit.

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

[quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[value]: http://qudt.org/schema/qudt/numericValue
[saw 7]: https://example.org/tools#saw7
```

<!-- run light.md weights.ttl --qudt -->

[▶ Run this page with QUDT](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA3WQ3W7CMAyFX8Vyb0DqWqGNoUVo7BXYxW4amELrQUR-SpNQGOLdp7RsIKTdJceffexzwj2yUYrOhqYkZCc0QhMyVHK98ZmuMEVPB48MkwTegyLHDTdJkkBHDGbeWjWM2gMUuyCMl_646OUUZi1FathV90IFWgwuWgqzrVTWdbX-CVMYZ-N-PswDOS-tcf3se7erF4ON97VjeU5Hakg4a6jJ1tJvwiqTNqpamirfhconxjZaKPlN1fzSz81lsX4Oyzsws806d-WGtOj-uQmaGll-RJSbwokWJrfWB6FrRV1b3NElTrQTbjDF0upamHgJsuIv3z4El3mvrhG_1Q19yQMwmP4_-BUybn7JsvI3cPsoq44sK593HDcsLgKs9wOOoxEUavUp9guOy2Xs18K5yEby5YZ8zp5gu76n8Lw4p6htFa_AFGM6yHwT6PwDXB5Uak0CAAA)

<!-- answer -->

```markdown
- light([saw 7])
```

There are five such promises. They can be combined, and the proof covers their rules as well.

| Option | What it adds | See it at work |
| --- | --- | --- |
| `--owl2rl` | What classes and properties imply: whoever teaches is a person, and two names can mean one thing. | [People](https://eyereasoner.github.io/eyemind/playground/#example=people-owl2rl) |
| `--skos` | Broader and narrower, through a whole thesaurus. | [A thesaurus](https://eyereasoner.github.io/eyemind/playground/#example=thesaurus-skos) |
| `--qudt` | Quantities in one system of units. | [Quantities](https://eyereasoner.github.io/eyemind/playground/#example=quantities-qudt) |
| `--shacl` | A report on records that are incomplete or wrong. | [A directory](https://eyereasoner.github.io/eyemind/playground/#example=people-shacl) |
| `--odrl` | What a policy permits, forbids and demands. | [Research access](https://eyereasoner.github.io/eyemind/playground/#example=research-access-odrl) |

*Where it comes from.* On 23 September 1999 the Mars Climate Orbiter reached Mars and was never heard from again. One program had
given its results in pound-force seconds, and another had read newton-seconds. The numbers arrived safely. Their
meaning did not.
[Mars Climate Orbiter](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)

*Next deck:* [Science books for the reading list](https://eyereasoner.github.io/eyemind/examples/deck/reading-list-md)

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

[returned by]: https://example.org/tools#returnedBy
[state]: https://example.org/tools#state
[drill 3]: https://example.org/tools#drill3
[saw 9]: https://example.org/tools#saw9
```

<!-- run jobs.md returns.trig --stream-messages -->

[▶ Run this page over the messages](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA31SXWvbQBD8K8vqJQZZJs1DyaU0pNQpgTZtbWgLPj-crcVRLO2J21OdEPzfy-kUG4tGb_cxM7szzAv-RXWeotjGrQnVC7KpCBU-2pVkVY4penryqDBJ4LPxRrPmMTjyjWPKPz2fXXtryxSua3JieQSFwOL1G1bPywAXbzwdkO0tAtvjMmgmCdyatZeoz0S5_LZue7ZydkucgqPaFG7U-ywb9inIg3E1ccGbUSc1a0qSeE7g0a4Os3fWbY_LxmH_2-50Tnzs6KPhALoNfjYkvrDcGRre4SQwBQ_e16ImE3oyVV1SZt1mEriSHMdq7sIbgrcIzYvcFWUJF4PYFnMRZM0OLodlze5SM6a4tlVtOLhEtThUJy4pmXfF5tifX9PZ_O77PWg8z96NKxIxGxKNmn_Mprd3f0DBh7dHfgwxKTG796COIYDGe2udRrgC1ZoFjW0bNEKm-dt0Pr_5MtWsorsed26qU2osW58b7PaYX4lNjxqqGJm4X-5TrGwewhiPxTsy1cEx7v8BV7Xta3QDAAA)

<!-- answer -->

```markdown
# Message 2

## Answers

### job(?tool, ?work, ?person)

- job([drill 3], repair, Sam)
```

With `--stream-messages` the page answers each message by itself, under its own heading, as soon as it arrives. Nothing
of one message leaks into the next.

Now a harder question. Who writes these messages, and should we believe them? Somebody could send one that says that a chainsaw is a garden
gnome. The next two decks deal with that, using the door of an office. In the first, the page
*quotes* a message: it knows what was said and does not take it for true. In the second, messages are signed, and a list
on the page says who may state what:

```markdown
- mayState([HR office], [clearance])
- mayState([security office], [same as])
```

*Where it comes from.* Since 2013 a W3C community group has worked on streams of RDF. Its RDF Messages draft says where one message ends and the
next begins, which sounds dull until two sensors get mixed up.
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages)

*Next decks:* [Whatever a message says](https://eyereasoner.github.io/eyemind/examples/deck/quoted-badges-md) ·
[Who may say so](https://eyereasoner.github.io/eyemind/examples/deck/signed-badges-md)

## 12. Do not take my word for it

*Is the answer right?*

Go back to the page of chapter 1. This time, ask why.

<!-- run borrow.md --explain -->

[▶ Ask for an explanation](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RMWvDQAyF_4rQLQ6cA1m9mHboWGg7dMmi2Ept8J3CnRwnhPz3craDk5Z2k3hP7z7pLnjEYmMxSh8qxuKCnhxjgTsJQYa1q9Gi8kmxQAOfjYCjM0wiDA1pufVb_wSO3Y7DvUigIh3QXjkAQSV9iAzakEIlRw4RWl2nYWPghSqNqc7noOxVJKzu-g9yY7uXrpOB69FgoWqo9ZGGOX60TOnZD2nx_mtquP5i0NA6xwlgxHvvO45TbdKKz-OGWXngEMVbKNOmqwf-WXtkXgZ-45Y3giXMGHjrOWor_nacv9_Gq0Undfq6POfToaPW4_UbYvBaVd8BAAA)

<!-- answer -->

```markdown
- mayBorrow(Noor, chainsaw) follows from member(Noor) and followed(Noor, chainsaw course) and covers(chainsaw course, chainsaw) (borrow.md, line 15).
```

An explanation is for a reader. A proof is for somebody who does not trust you. It holds every step, and each step looks like the rule it uses, with the blanks filled in.

<!-- run borrow.md --proof -->

[▶ Write the proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RMWvDQAyF_4rQLQ7Yga5eTDt0LKQdumRRbLk2-E7hTo5bQv57ubODk5Z2k3hP7z7pznjC8iHHIKOvGcszOrKMJR7Ee5m2tsEclT8VSzTw3glY-oJZhKkjrfZu7x7Bsj2wvxUJVGQAapU9ENQy-sCgHSnUcmIfoNdtHDYGnqnWEOtiCcpeRPzmpn8jm9pWhkEmbpIhh7qj3gWalvhkmdOzH9Lq_dfUcfPBoL63liNAwnsdBw5zbeKKT2nDrDqyD-JyqOKmmzv-RbtnXgd-41ZXgjXMGNiNHLQXdz3O32_jJUcrTfy6ojh6kRYv31NeIkDdAQAA)

<!-- answer -->

```markdown
### mayBorrow(Noor, chainsaw)

Clause 6, line 15:

?person = Noor, ?course = chainsaw course, ?tool = chainsaw

- member(Noor)
- followed(Noor, chainsaw course)
- covers(chainsaw course, chainsaw)
```

A separate program, the checker, compares the proof with the page. It never asks the reasoner for help.

<!-- run borrow.md --prove-and-check -->

[▶ Prove it and check it](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA32RQU_DMAyF_4rlXDqpncS1lwoOHJGAA5ddvMQjFU08JWkLmvbfUdpO3UBws_WeXz47JxywvisxSh80Y31CT46xxr2EIOPWGSwx8WfCGhW8WQFHXzCLMFpKzc7v_D04dnsO1yJBEumADokDEGjpQ2RIlhJoGThEaNM2DysFj6RTzHW1BBVPImFz1b-Sm9qDdJ2MbCZDCdpS6yONS_xkmdOLH9Lq_ddk2bwzpNA6xxlgwnvpO45zrfKKD9OGRXPkEMWX0ORNNzf8i3bLvA78xm0uBGuYUvDcc0yt-Mtx_n4bzyU6MfnrquoYZOCKvKm0Zf2B528HPtkQ5wEAAA)

<!-- answer -->

```markdown
The proof is **checked**. These are all the answers, and they follow from the program.
```

*All* the answers: the checker also makes sure that nothing was left out.

Now cheat. The next link opens the same page with a proof in which every `Noor` has become `Sam`.

<!-- run borrow.md --check-proof forged.md Noor=Sam -->

[▶ Check a forged proof](https://eyereasoner.github.io/eyemind/playground/#state=g.H4sIAAAAAAACA72UTUvDQBCG_8qwuVTYCFVUCJRQK55U1B689LJNJk0wu1N3N40i_e-SdPuVptqieMom8_XMO7P5ZDMWdDkzVOgIWfDJlJDIAjYmrak8lTHjzOK7ZQHz4CUlkOIDFkYoU2HDkRqpPkiUY9SbRgGWKAeRWNQgIKJCGwSbCgsRzVAbyOxpFex5cCsia6qz7xJ1Hoj0ycb7UMj6NaE8pxLj2oFDlIpMGVG69LXLInunYVr7fuuUYjxBsDqTEiuAGu-5yNEszl7V4nXdYSecojakOIRVpydb_M62zbwO2MUNlwTrZJ4HTwUam5FairO_NptzJimuRuf7UYrRqz_VRAnjbPFcjzYhPcG4MdrHygkyBXc0ySK4F_o1plI5jr4yJeqDNViZh0I2hG_YWvUeWpyuar05CaC7k22kBrkoDMIVhzxTCGfnQfXVQUEP6ogaDXqryJ8gmz3uLXvpynYvWsu6le_BzpbtIdqz6lv1j9z0dg13VT9KyK3wVjXbxur97PRXurYB_pW4rRt7gzqbYQzJ8kfWUD3scwiv3fX4ZqP9A0bVuICbmX978QYiz_8Zf8AhvPk9PpvPvwD9hzfzywYAAA)

<!-- answer -->

```markdown
The proof is **not valid**, so it establishes nothing.
```

**Try it.** Can you make a false proof that passes? Open the forged proof in the playground and edit it. If you succeed, please
[tell us](https://github.com/eyereasoner/eyemind/issues).

Keep in mind what a proof does not say. It shows that the answers follow from the page. It does not show that the facts are true or that the rule is
wise. That remains our work, and it is why the page has to be readable.

It is also a good division of labour with a language model. Let it draft the page from a regulation. You read the page, eyemind
answers, and the checker checks. Nobody has to believe the model.

*Where it comes from.* In 1966 Nicolaas de Bruijn conceived Automath, a language in which a mathematical text could be checked by a computer. The
idea to keep the checker separate, small and suspicious has served proofs ever since.
[De Bruijn, *The AUTOMATH Mathematics Checking Project*](https://pure.tue.nl/ws/portalfiles/portal/4304253/696505.pdf)

*Next deck:* [Can I get there before the doors close?](https://eyereasoner.github.io/eyemind/examples/deck/pickup-md)

## 13. Prove it and keep it secret

*Are you old enough?*

A shed that lends chainsaws may ask whether you are eighteen. It has no need for your birthday. Can you prove the one without telling the other?

You can. Somebody the shed trusts signs the fact. You keep it, and show a proof that contains the conclusion and a sealed number. The
shed checks the seal, the signature and the comparison, and never sees the number. In the example below, Ana proves that a hidden
income is under the limit for an allowance.

[▶ Run Ana's presentation](https://eyereasoner.github.io/eyemind/playground/#example=private-eligibility)

This part works with Logic Script, the language underneath, and not with Logic Markdown pages. The cryptography has not been audited, so use it to learn and to try things out.

*Where it comes from.* In 1985 Shafi Goldwasser, Silvio Micali and Charles Rackoff described proofs that convey nothing beyond their own truth. The best explanation is still the children's
story of a cave with a secret door. The book tells it, and shows how a number can be checked inside a sealed envelope.
[Zero-knowledge proof](https://en.wikipedia.org/wiki/Zero-knowledge_proof) ·
[A number in a sealed envelope](https://eyereasoner.github.io/eyemind/BOOK#38-a-number-in-a-sealed-envelope)

*Next decks:* [Proving eligibility](https://eyereasoner.github.io/eyemind/examples/deck/private-eligibility) ·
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
| Prolog | You have Prolog programs, or like terms and lists. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pl) |
| Datalog | You work with typed tables. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-dl) |
| SPARQL RL | You know SPARQL and want rules in its syntax. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates-srl) |
| Logic Script | You write programs that write rules, as JSON-LD or from JavaScript. | [Socrates](https://eyereasoner.github.io/eyemind/playground/#example=socrates) |

SPARQL itself is there too. A [query](https://eyereasoner.github.io/eyemind/playground/#example=org-chart-rq) asks the data, and an
[update](https://eyereasoner.github.io/eyemind/playground/#example=correct-reading-ru) changes it.

All of them become the same thing underneath, a Logic Script program. The reasoner and the checker know only that one. The rule of chapter 1 looks like this there:

<!-- run borrow.md --program -->

<!-- answer -->

```js
implies([struct("$md:member", vars("V0")), struct("$md:followed", vars("V0"), vars("V2")), struct("$md:covers", vars("V2"), vars("V1"))], struct("$md:mayBorrow", vars("V0"), vars("V1")))
```

You can read it if you must. That is the best argument for the page.

*Where it comes from.* In 1974 Robert Kowalski explained how a logical sentence can also be a procedure: to establish the conclusion, establish the conditions.
All the languages in the table live on that sentence. Decades later Kowalski proposed Logical English, so that the sentence could look like one again.
[*Predicate Logic as Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/IFIP74.pdf) ·
[*Logical English*](https://www.doc.ic.ac.uk/~rak/papers/LPOP.pdf)

*Next decks:* [British citizenship in Logical English](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le) ·
[all examples](https://eyereasoner.github.io/eyemind/examples/)

## 15. Take it home

*And now?*

With Node.js 24 or later, the same pages run on your own computer. Save the page of chapter 1 as `borrow.md`.

```sh
npm install --global eyemind

eyemind borrow.md                                     # the answers
eyemind --explain borrow.md                           # and why
eyemind --proof --to md borrow.md > proof.md          # a proof to send along
eyemind --check-proof proof.md --to md borrow.md      # what the receiver does
eyemind --skos gloves.md kinds.ttl                    # with data and a vocabulary
eyemind --stream-messages jobs.md returns.trig        # message by message
eyemind --unused borrow.md                            # facts that make no difference
```

The last one is worth a try. It reports that `member(Sam)` changes nothing, since Sam follows no course.

This tutorial has shown you the ideas. Here is where each of them goes further.

| I want to… | Read |
| --- | --- |
| Know exactly what a page means | [Logic Markdown specification](https://eyereasoner.github.io/eyemind/MD-SPEC) |
| Read the whole story, with cartoons | [The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) |
| Give somebody an introduction in prose | [Answers that can be checked](https://eyereasoner.github.io/eyemind/PAPER) |
| Look up an option | [Command line](https://eyereasoner.github.io/eyemind/BOOK#15-command-line) |
| Find out why an answer is missing, or what must change to get it | [Questions and explanations](https://eyereasoner.github.io/eyemind/BOOK#153-questions-and-explanations), for Logic Script programs |
| Use it in my own program | [JavaScript library](https://eyereasoner.github.io/eyemind/BOOK#16-javascript-library) |
| Convert, canonicalize or compare RDF | [RDF formats](https://eyereasoner.github.io/eyemind/BOOK#18-rdf-formats) |
| Plan routes, solve puzzles, compute chances | [Puzzles and models](https://eyereasoner.github.io/eyemind/BOOK#part-iii--puzzles-and-models) |
| Turn a law into rules | [The law as a program](https://eyereasoner.github.io/eyemind/BOOK#5-the-law-as-a-program) |
| Decide what a policy allows | [Policies, evidence and decisions](https://eyereasoner.github.io/eyemind/BOOK#14-policies-evidence-and-decisions) |
| Write my own checker | [Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking) |

And some things a page cannot do. It does not subtract dates. A calculation cannot feed itself, so a page cannot count forever. A puzzle
with many entangled choices can reach the limit on work, and then you get an error instead of an answer. A proof can also grow large. eyemind says so in each of these
cases and never guesses.

Now close this tutorial and think of a rule that you apply every week and that nobody has written down. Who may take the last
cake? When does the car need a wash? Write it as a page, tick a few boxes, and let somebody else read it. If they say "but that's not what we agreed", the page has already
done its work.
