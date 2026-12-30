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
