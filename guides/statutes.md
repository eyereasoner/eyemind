# Encoding a statute with a rebuttable presumption

*Updated 9 December 2026*

![Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.](../assets/guides/statutes/01-subsections.svg)

<p aria-hidden="true"><em>Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.</em></p>

The citizenship example follows section 1 of the British Nationality Act
1981 in Logical English: citizenship by birth, and the foundling rule with its rebuttable
presumption. This guide shows how such a provision becomes rules, how to
test it, and how to read eyemind's explanation of an answer.
[Open British citizenship in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Historical background

Sergot, Sadri, Kowalski, Kriwaczek, Hammond and Cory published *The
British Nationality Act as a Logic Program* in Communications of the ACM in
1986, a formalization of the Act as a logic program. The citizenship
example follows that work for section 1, in Logical English, where the
foundling rule's presumption becomes a negation.
[The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920) ·
[Robert Kowalski, Wikipedia](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Write one rule per subsection

Section 1(1) makes a child born in the United Kingdom after commencement a
citizen when a parent was then a citizen or settled there. Section 1(2)
treats a new-born infant found abandoned in the United Kingdom the same
way, unless the contrary is shown. Each subsection becomes one rule, so a
reader can lay the rule next to the text it encodes.

```text
a person is a British citizen
    if the person is found as a new-born infant in the UK on a date
    and the date is after commencement
    and the contrary is not shown for the person.
```

The last condition is the presumption. It is a negation: the rule applies
until a fact such as `the contrary is shown for Finn.` is recorded, and no
longer after that. Dates compare in time order, and commencement is a rule
of its own: `a date is after commencement if the date is after or equal to
1983-01-01`.

Law that the program leaves out can still enter as a fact. Gwen is a
citizen under earlier law, so the scenario says `Gwen is a British citizen.`
and her son Hugo's case can be decided from it.

## Test it with a scenario

![Checker holds a clipboard of expected answers. Each person in a row of families gets a tick or a cross, and one cross is marked contrary shown.](../assets/guides/statutes/02-scenario.svg)

<p aria-hidden="true"><em>Checker holds a clipboard of expected answers. Each person in a row of families gets a tick or a cross, and one cross is marked contrary shown.</em></p>

A scenario lists the families and the answers the drafter expects. When
eyemind's answers differ, the output says so, with a
`% not as expected` line naming the query.

```text
    citizens expects answers ["Anna is a British citizen", "Ben is a British citizen",
        "Eve is a British citizen", "Gwen is a British citizen"].
```

Try two changes in the Playground. Remove `the contrary is shown for Finn.`
and Finn becomes a citizen. Change Ivan's settlement date to `1999-01-01`
and Dara, born in 2001, becomes one too. Each change reports that the
citizens query is no longer as expected, which is what a test should do
when the law's outcome changes.

## Read the explanation

![Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.](../assets/guides/statutes/03-explain.svg)

<p aria-hidden="true"><em>Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.</em></p>

`--explain` writes each answer with its reasons, in the words of the
templates. Ben's citizenship rests on his mother's, which rests on his
grandfather's settlement:

```text
Ben is a British citizen
    because Ben is born in the UK on 2015-08-20
    and 2015-08-20 is after commencement
        because 2015-08-20 is after 1983-01-01
    and Anna is a qualifying parent of Ben
        because Anna is a parent of Ben
        and Anna is a British citizen
```

For Eve, the explanation ends with `it is not the case that the contrary is
shown for Eve`: the presumption held because nothing rebutted it. The
explanation is written from the checked proof, so each line is a step the
checker has confirmed against the program.

```sh
node bin/eyemind.js --explain examples/british-citizenship-en.le
```

The same rules are written in the nine other languages of Logical
English; [Translating a Logical English program](translating-logical-english.md)
uses them as its case.
[Modeling consumer withdrawals in Logical English](consumer-withdrawal.md) ·
[Proofs you can check](proofs.md)
