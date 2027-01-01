# Somebody's parent, somebody's invoice in Logic Markdown

*Rules give each person a parent, each customer one invoice and two colleagues a shared meeting, all unnamed.*

[existential-rules-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/existential-rules-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/existential-rules-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/existential-rules-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/existential-rules-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=existential-rules-md)

## The question

Every person has a parent, and every customer who ordered has an invoice.
How can a rule say so when nobody has named the parent or the invoice?

## Intuitive answer

By giving the unknown one a placeholder, such as "parent 1". It says that there is somebody, and no more. Each person
gets a placeholder of their own. Dan and Fay do not need one, because we know that Eve is their parent.

## Historical background

The chase grew out of work on database dependencies. In 1979 Maier,
Mendelzon and Sagiv used it to test what follows when dependencies constrain
the rows a database may contain. Rules that require another object have a
similar constructive reading. Applying the rule supplies a witness, as with
the parents and invoices here.
[Maier, Mendelzon and Sagiv, Testing Implications of Data Dependencies](https://research.ibm.com/publications/testing-implications-of-data-dependencies)

## What we tell eyemind

The condition `some ?parent` introduces a thing without a name. Which thing
it is depends on the rule and on the other values in its head. For the
invoice that is only the customer, so the lamp and the desk share one.
The meeting gets its own relation first. Two more rules then let both
colleagues attend it.

```markdown
<!-- A rule can say that something exists without knowing what it is. Each
     person has a parent, each customer one invoice, and two colleagues share
     a meeting. The condition some introduces the unnamed thing. -->

# Somebody's parent, somebody's invoice

Ann has a parent. We do not know who. Can we reason about **somebody we
cannot name** without mixing them up with anybody else?

## Facts

- person(Ann)
- person(Bob)

Dan and Fay are children of Eve.

- knownParent(Dan, Eve)
- knownParent(Fay, Eve)

- ordered(Carl, lamp)
- ordered(Carl, desk)
- ordered(Dora, chair)

- colleague(Ann, Dora)

## Rules

Every person has some parent. The parents of Ann and Bob are different things.

### hasParent(?child, ?parent) if

- person(?child)
- some ?parent

### hasParent(?child, ?parent) if

- knownParent(?child, ?parent)

### sibling(?one, ?other) if

- hasParent(?one, ?parent)
- hasParent(?other, ?parent)
- ?one != ?other

The invoice depends on the customer alone. Carl orders twice and gets one.

### invoice(?customer, ?invoice) if

- ordered(?customer, ?product)
- some ?invoice

An unnamed thing can take part in further rules like any other.

### meeting(?one, ?other, ?meeting) if

- colleague(?one, ?other)
- some ?meeting

### attends(?person, ?meeting) if

- meeting(?person, ?other, ?meeting)

### attends(?person, ?meeting) if

- meeting(?other, ?person, ?meeting)

## Questions

- hasParent(?child, ?parent)
- sibling(?one, ?other)
- invoice(?customer, ?invoice)
- attends(?person, ?meeting)

## Checks

Two people are siblings of each other, and nobody is their own sibling. Every
person has a parent. A customer who ordered something has one invoice, and two
people attend a meeting.

### sibling(?one, ?other) only if

- sibling(?other, ?one)
- 0 = count(sibling(?one, ?one))

### person(?person) only if

- hasParent(?person, ?parent)

### invoice(?customer, ?invoice) only if

- ordered(?customer, ?product)
- 1 = count(invoice(?customer, ?any))

### attends(?person, ?meeting) only if

- 2 = count(attends(?anybody, ?meeting))

## Expectations

- [x] sibling(Dan, Fay)
- [ ] sibling(Ann, Bob)
- [ ] hasParent(Ann, Eve)
```

## What eyemind concludes

```text
### hasParent(?child, ?parent)

- hasParent(Ann, *parent 1*)
- hasParent(Bob, *parent 2*)
- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### sibling(?one, ?other)

- sibling(Dan, Fay)
- sibling(Fay, Dan)

### invoice(?customer, ?invoice)

- invoice(Carl, *invoice 1*)
- invoice(Dora, *invoice 2*)

### attends(?person, ?meeting)

- attends(Ann, *meeting 1*)
- attends(Dora, *meeting 1*)
```

The page also has checks, which look at the results in a second way:

```text
- [x] sibling(?one, ?other): holds for 2 answers, shares the rules of sibling and hasParent
- [x] person(?person): holds for 2 answers, shares only person
- [x] invoice(?customer, ?invoice): holds for 2 answers, shares the rules of invoice
- [x] attends(?person, ?meeting): holds for 2 answers, shares the rules of attends and meeting
```

## What the proof establishes

The verdict is **checked**. The checker rebuilds each unnamed thing from its
rule and the values in the head. Ann and Bob have different parents, so
nothing makes them siblings. Dan and Fay share Eve. The two answers with
`meeting 1` are about one meeting.

The numbers belong to this answer. Another question can number the same
things differently.

## Try it

```sh
node bin/eyemind.js examples/existential-rules-md.md
node bin/eyemind.js --explain examples/existential-rules-md.md
node bin/eyemind.js --prove-and-check --to md examples/existential-rules-md.md
```

Add the fact `- person(Carl)`. Carl gets a parent and keeps the single invoice.

Then add a rule `person(?parent)` with the condition `hasParent(?child, ?parent)`.
Every new parent would now need a parent. eyemind refuses the program and
names the line with `some`.
