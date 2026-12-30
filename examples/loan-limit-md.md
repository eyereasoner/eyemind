<!-- A tool library lends at most three tools to a member. Counting the loans
     says how many more each member may take, also for a member with none.
     It shows count in Logic Markdown: a number of facts, and 0 when no fact
     matches. -->

# Who may borrow another tool?

A member can have **three tools** at home. Members bring tools back at different
times, so the desk counts what is still out.

## Facts

- member(Sam)
- member(Noor)
- member(Ben)

These tools are out.

- loan(Sam, drill)
- loan(Sam, ladder)
- loan(Sam, saw)
- loan(Noor, sander)

- limit(3)

## Rules

Ben has no loan. The count is then 0, and the rule still applies.

### loans(?member, ?number) if

- member(?member)
- ?number = count(loan(?member, ?tool))

### mayBorrow(?member, ?more) if

- loans(?member, ?number)
- limit(?limit)
- ?more = ?limit - ?number
- ?more > 0

### atLimit(?member) if

- loans(?member, ?number)
- limit(?number)

A count over all members needs no other condition.

### toolsOut(?number) if

- ?number = count(loan(?member, ?tool))

## Questions

- mayBorrow(?member, ?more)
- atLimit(?member)
- toolsOut(?number)

## Checks

A member who takes all the tools still allowed ends exactly at the limit.

### mayBorrow(?member, ?more) only if

- limit(?limit)
- ?more + count(loan(?member, ?tool)) = ?limit
- ?more >= 1

A member at the limit has that many tools at home.

### atLimit(?member) only if

- limit(?limit)
- count(loan(?member, ?tool)) = ?limit

The members together have all the tools that are out. A loan to somebody who is
no member would fail here.

### toolsOut(?number) only if

- ?number = sum(?own for loans(?member, ?own))

## Expectations

- [x] mayBorrow(Ben, 3)
- [x] mayBorrow(Noor, 2)
- [x] atLimit(Sam)
- [x] toolsOut(4)
