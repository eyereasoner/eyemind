# A balance from an event log in Logic Markdown

*Apply each line of a log to the balance before it, and end at 65.*

[state-transitions-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/state-transitions-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/state-transitions-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/state-transitions-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/state-transitions-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=state-transitions-md)

## The question

An account opens with 100. Its log then records a deposit of 25, a
withdrawal of 40 and a withdrawal of 20, in that order. What is the
balance?

## Intuitive answer

65. Walk through the log: 100, then 125, then 85, then 65. To know the balance after an event, take the one before it
and apply the event. Nothing is overwritten, so you can still look up each balance along the way.

## Historical background

The merchant Amatino Manucci kept the ledger of the firm of Giovannino
Farolfi in 1299 and 1300, and it is among the first that show full
double-entry bookkeeping. Such a book does not erase. It adds a line, and
the balance is what the lines amount to. Programmers call the same idea
event sourcing. The balance in this example is computed from the log each
time.
[Double-entry bookkeeping](https://en.wikipedia.org/wiki/Double-entry_bookkeeping) · [Martin Fowler, Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html)

## What we tell eyemind

There is one rule for each kind of event. It takes the first event off the log and calculates the next balance.

```markdown
<!-- An account opens with 100, and its log has a deposit and two withdrawals. Shows recursion over a list of events
     with a counter. No balance is overwritten: each one is a fact of its own. -->

# What is left on the account?

It opens with 100. Then the log says what came in and what went out.

## Facts

- opening(account, 100)

- log(account, ((deposit, 25), (withdrawal, 40), (withdrawal, 20)))

- most(100)

## Rules

### balance(?account, 0, ?amount, ?log) if

- opening(?account, ?amount)
- log(?account, ?log)

Each event takes the balance before it and gives the next one.

### balance(?account, ?next, ?new, ?rest) if

- balance(?account, ?n, ?old, ((deposit, ?amount), ...?rest))
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?new = ?old + ?amount

### balance(?account, ?next, ?new, ?rest) if

- balance(?account, ?n, ?old, ((withdrawal, ?amount), ...?rest))
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?new = ?old - ?amount

### after(?account, ?n, ?amount) if

- balance(?account, ?n, ?amount, ?rest)

### final(?account, ?amount) if

- balance(?account, ?n, ?amount, ())

For the check: every event of the log, whatever its place.

### event(?account, ?kind, ?amount) if

- log(?account, ?events)
- (?kind, ?amount) in ?events

## Questions

- after(?account, ?n, ?amount)
- final(?account, ?amount)

## Checks

Add everything that came in, and subtract everything that went out.

### final(?account, ?amount) only if

- opening(?account, ?opening)
- ?opening + sum(?in for event(?account, deposit, ?in)) - sum(?out for event(?account, withdrawal, ?out)) = ?amount

## Expectations

- [x] after(account, 1, 125)
- [x] after(account, 2, 85)
- [x] final(account, 65)
- [ ] final(account, 100)
```

## What eyemind concludes

```text
### after(?account, ?n, ?amount)

- after(account, 0, 100)
- after(account, 1, 125)
- after(account, 2, 85)
- after(account, 3, 65)

### final(?account, ?amount)

- final(account, 65)
```

The balance goes from 100 to 125, 85 and 65. All four are answers, as no fact was erased.

## What the proof establishes

The verdict is **checked**. The checker repeats each step. The check adds all deposits and withdrawals at once and finds the same balance.

## Try it

```sh
node bin/eyemind.js examples/state-transitions-md.md
node bin/eyemind.js --prove-and-check --to md examples/state-transitions-md.md
```

Add `(deposit, 10)` at the end of the log and remove the expectations. The balance ends at 75.
