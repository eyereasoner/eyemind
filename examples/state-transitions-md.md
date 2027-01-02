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
