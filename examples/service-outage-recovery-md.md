<!-- An online shop is down. Services need each other, and some have a spare. Shows lists of repairs made with a counter, recursion
     over what a service needs, and `min` for the cheapest plan. Costs are made up. -->

# What do we repair first?

The website and the app both need the checkout. Two things are broken, and each has **a spare that is broken too**.

## Facts

Name, whether it runs, and what it needs.

- part("catalog primary", down, ())
- part("catalog replica", down, ())
- part("bank primary", down, ())
- part("bank backup", down, ())
- part("risk cache", up, ())
- part("risk check", up, (signal))
- part("payment service", up, (bank, risk))
- part("checkout service", up, (catalog, payment))
- part(website, up, (checkout))
- part(app, up, (checkout))

- gives("catalog primary", catalog)
- gives("catalog replica", catalog)
- gives("bank primary", bank)
- gives("bank backup", bank)
- gives("risk check", risk)
- gives("risk cache", signal)
- gives("payment service", signal)
- gives("payment service", payment)
- gives("checkout service", checkout)

What we can repair, one after the other, and what it costs.

- repair(0, "catalog primary", 3)
- repair(1, "catalog replica", 2)
- repair(2, "bank primary", 4)
- repair(3, "bank backup", 1)

## Rules

Go through the four repairs, and take each one or not.

### choice(0, (), 0) if

- part(website, ?state, ?needs)

### choice(?next, ?plan, ?cost) if

- choice(?n, ?plan, ?cost)
- ?next = ?n + 1
- ?next <= 4
- repair(?n, ?part, ?price)

### choice(?next, (...?plan, ?part), ?sum) if

- choice(?n, ?plan, ?cost)
- ?next = ?n + 1
- ?next <= 4
- repair(?n, ?part, ?price)
- ?sum = ?cost + ?price

### plan(?plan, ?cost) if

- choice(4, ?plan, ?cost)

Take the needs of a part one by one. When none is left, it works.

### waits(?plan, ?part, ?needs) if

- plan(?plan, ?cost)
- part(?part, up, ?needs)

### waits(?plan, ?part, ?needs) if

- plan(?plan, ?cost)
- part(?part, down, ?needs)
- ?part in ?plan

### waits(?plan, ?part, ?rest) if

- waits(?plan, ?part, (?need, ...?rest))
- works(?plan, ?other)
- gives(?other, ?need)

### works(?plan, ?part) if

- waits(?plan, ?part, ())

### restores(?plan, ?cost) if

- plan(?plan, ?cost)
- works(?plan, website)
- works(?plan, app)

### best(?plan, ?cost) if

- restores(?plan, ?cost)
- ?cost = min(?any for restores(?other, ?any))

### broken(?part) if

- part(?part, up, ?needs)
- not works((), ?part)

## Questions

- broken(?part)
- best(?plan, ?cost)

## Checks

The plan has one part for the catalog and one for the bank, and nothing else.

### best(?plan, ?cost) only if

- plan(?plan, ?cost)
- length(?plan) = 2
- works(?plan, "checkout service")
- count(plan(?other, ?price)) = 16

What is broken works with every repair.

### broken(?part) only if

- works(("catalog primary", "catalog replica", "bank primary", "bank backup"), ?part)

## Expectations

- [x] best(("catalog replica", "bank backup"), 3)
- [x] broken(website)
- [x] broken(app)
- [ ] broken("risk check")
- [x] restores(("catalog primary", "bank primary"), 7)
- [ ] restores(("catalog primary", "catalog replica"), 5)
