<!-- A rule can say that something exists without knowing what it is. Each
     person has a parent, each customer one invoice, and two colleagues share
     a meeting. The condition some introduces the unnamed thing. -->

# Somebody's parent, somebody's invoice

Ann has a parent. We do not know who. Can we reason about **somebody we
cannot name** without mixing them up with anybody else?

## Facts

### person

| Name |
| --- |
| Ann |
| Bob |

### knownParent

| Child | Parent |
| --- | --- |
| Dan | Eve |
| Fay | Eve |

### ordered

| Customer | Product |
| --- | --- |
| Carl | lamp |
| Carl | desk |
| Dora | chair |

### colleague

| One | Other |
| --- | --- |
| Ann | Dora |

## Rules

Every person has some parent. The parents of Ann and Bob are different things.

### hasParent(?child, ?parent)

- person(?child)
- some ?parent

### hasParent(?child, ?parent)

- knownParent(?child, ?parent)

### sibling(?one, ?other)

- hasParent(?one, ?parent)
- hasParent(?other, ?parent)
- ?one != ?other

The invoice depends on the customer alone. Carl orders twice and gets one.

### invoice(?customer, ?invoice)

- ordered(?customer, ?product)
- some ?invoice

An unnamed thing can take part in further rules like any other.

### meeting(?one, ?other, ?meeting)

- colleague(?one, ?other)
- some ?meeting

### attends(?person, ?meeting)

- meeting(?person, ?other, ?meeting)

### attends(?person, ?meeting)

- meeting(?other, ?person, ?meeting)

## Questions

- hasParent(?child, ?parent)
- sibling(?one, ?other)
- invoice(?customer, ?invoice)
- attends(?person, ?meeting)

## Expectations

- [x] sibling(Dan, Fay)
- [ ] sibling(Ann, Bob)
- [ ] hasParent(Ann, Eve)
