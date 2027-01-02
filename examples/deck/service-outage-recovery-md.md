# Restoring checkout after an outage in Logic Markdown

*Of sixteen ways to repair a shop, the cheapest that brings it back costs 3.*

[service-outage-recovery-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/service-outage-recovery-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/service-outage-recovery-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/service-outage-recovery-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/service-outage-recovery-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=service-outage-recovery-md)

## The question

An online shop sells through a website and a mobile app. Both need the
checkout service. Checkout needs the product catalog and the payment
service; payment needs a bank connection and a risk check (is this payment
fraudulent?). The risk check needs a risk signal, which comes from a risk
cache or from the payment service itself.

```text
website ─┐
         ├─▶ checkout ─▶ catalog (primary or replica)
app ─────┘       │
                 └─▶ payment ─▶ bank (primary or backup)
                         └────▶ risk check ─▶ risk cache, or payment
```

Both catalog servers and both bank connections are down. Repairing them
costs 3 (catalog primary), 2 (catalog replica), 4 (bank primary) and 1 (bank
backup), in made-up cost units.

**Which repairs bring ordering back on both the website and the app at the
lowest cost?**

## Intuitive answer

Repair the catalog replica and the bank backup, for 2 + 1 = 3. Then the website and the app work again. Of each pair
you need only one, so take the cheapest. The risk check and payment need each other, but a cache breaks that circle.
Nobody has to repair everything.

## Historical background

Fault tree analysis was developed in 1962 at Bell Laboratories by H. A.
Watson, under a U.S. Air Force contract to evaluate the launch control
system of the Minuteman I missile. A fault tree works back from an
undesired top event through OR gates, where any input suffices, and AND
gates, where all inputs are needed. The dependencies here have the same
shape: checkout needs all of its services, and a service with alternative
providers needs any one of them.
[Fault tree analysis, Wikipedia](https://en.wikipedia.org/wiki/Fault_tree_analysis)

## What we tell eyemind

First come all sixteen plans. For each plan, a part ticks off its needs until the list is empty. The risk check and the payment need each other, and the cache starts them.

```markdown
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
```

## What eyemind concludes

```text
### broken(?part)

- broken(app)
- broken(checkout service)
- broken(payment service)
- broken(website)

### best(?plan, ?cost)

- best((catalog replica, bank backup), 3)
```

Repair the catalog replica and the bank backup, for 2 + 1 = 3. Everything else then works by itself.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of plans is complete, so no cheaper one was overlooked. The page proposes repairs and carries out none.

## Try it

```sh
node bin/eyemind.js examples/service-outage-recovery-md.md
node bin/eyemind.js --prove-and-check --to md examples/service-outage-recovery-md.md
```

Make the risk cache `down` and remove the checks and expectations. Now payment and the risk check wait for each other for ever, and no plan helps.
