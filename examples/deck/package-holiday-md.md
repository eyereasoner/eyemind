# A package holiday under two rulebooks in Logic Markdown

*Eight travellers cancel a holiday, and a new directive changes the answer for two of them.*

[package-holiday-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/package-holiday-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/package-holiday-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/package-holiday-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/package-holiday-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=package-holiday-md)

## The question

A **package holiday** bundles travel and a stay, say a flight and a hotel,
sold together by a tour operator. When a traveller cancels, two things decide
what happens:

1. **The operator's own terms**: who may cancel, and what it costs.
2. **EU law**, the Package Travel Directive, which can override those terms,
   for instance when a hurricane hits the destination.

The example decides each cancellation under both the **2015 rules** and the
**2026 revision**.

**For eight cancellation requests, who pays what under each rulebook, and
what does the revision change?**

## Intuitive answer

For six of the eight nothing changes. The great difference is for David, who was kept home by floods at the airport of
departure. Today that costs €2,100, and under the revision nothing. Ask two things of each request: may you cancel
under the operator's terms, and does the law let you off the fee? The revision also counts trouble at the place you
leave from.

## Historical background

The 2015 Package Travel Directive replaced the 1990 framework and addressed
newer ways of combining travel services. After the COVID-19 pandemic exposed
difficulties with refunds and vouchers, Parliament approved a revision on
12 March 2026 and the Council adopted it on 30 March. The revision was
published as Directive (EU) 2026/1024.
[2015 directive](https://eur-lex.europa.eu/eli/dir/2015/2302/oj/eng) · [2026 revision](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AL_202601024)

## What we tell eyemind

The scale of the operator has three lines. The excuse that the law accepts is a fact for each set of rules, and only one line differs: trouble at the place of departure.

```markdown
<!-- Travellers cancel a package holiday under the rules of 2015 and under the revision of 2026. Shows a scale of fees, and the same
     question under two sets of rules. The provisions are summarized, and this is no legal advice. -->

# Who pays for a cancelled holiday?

First look at the **terms** of the tour operator. Then see whether the **law** lets you off the fee.

## Facts

Booking, who made it, and the price.

- booking(b1, Anna, 2400)
- booking(b2, Ben, 1800)
- booking(b3, Chloe, 1500)
- booking(b4, David, 2100)
- booking(b5, Emma, 1200)
- booking(b6, Farid, 1600)
- booking(b7, Gina, 900)
- booking(b8, Ivy, 1300)

Who cancels it, and how many days before departure.

- cancels(Anna, b1, 90)
- cancels(Ben, b2, 20)
- cancels(Chloe, b3, 10)
- cancels(David, b4, 5)
- cancels(Emma, b5, 12)
- cancels(Farid, b6, 12)
- cancels(Gina, b7, -2)
- cancels(Hugo, b8, 40)

- trouble(b3, destination, hurricane)
- trouble(b4, departure, floods)
- trouble(b5, destination, hurricane)
- trouble(b6, destination, hurricane)

The operator offered two of them a voucher.

- voucher(b5, refused)
- voucher(b6, accepted)

From, until, and percent of the price.

- fee(60, 999, 25)
- fee(30, 59, 50)
- fee(1, 29, 100)

- rules(now)
- rules(revision)

Trouble at which place lets you off the fee?

- excuse(now, destination)
- excuse(revision, destination)
- excuse(revision, departure)

- terms(now, "a voucher, as agreed")
- terms(revision, "a voucher for 12 months, and money for what is left")

- complaint("pool closed")
- complaint("no refund")

- answer(now, "when national law says so")
- answer(revision, "a reply in 7 days, and reasons in 60")

## Rules

### refused(?booking, "only the person who booked can cancel") if

- cancels(?who, ?booking, ?days)
- booking(?booking, ?lead, ?price)
- ?who != ?lead

### refused(?booking, "the trip has begun") if

- cancels(?who, ?booking, ?days)
- ?days <= 0

### stopped(?booking) if

- refused(?booking, ?why)

### allowed(?booking, ?who, ?days, ?price) if

- cancels(?who, ?booking, ?days)
- booking(?booking, ?lead, ?price)
- not stopped(?booking)

### free(?rules, ?booking) if

- trouble(?booking, ?place, ?what)
- excuse(?rules, ?place)

### took(?booking) if

- voucher(?booking, accepted)

Who pays what, what comes back, and how.

### result(?rules, ?who, ?fee, ?back, "money in 14 days") if

- rules(?rules)
- allowed(?booking, ?who, ?days, ?price)
- not free(?rules, ?booking)
- fee(?from, ?until, ?percent)
- ?days >= ?from
- ?days <= ?until
- ?fee = ?price * ?percent / 100
- ?back = ?price - ?fee

### result(?rules, ?who, 0, ?price, "money in 14 days") if

- allowed(?booking, ?who, ?days, ?price)
- free(?rules, ?booking)
- not took(?booking)

### result(?rules, ?who, 0, ?price, ?terms) if

- allowed(?booking, ?who, ?days, ?price)
- free(?rules, ?booking)
- took(?booking)
- terms(?rules, ?terms)

### changed(?who, (?fee, ?how), (?new, ?other)) if

- result(now, ?who, ?fee, ?back, ?how)
- result(revision, ?who, ?new, ?more, ?other)
- (?fee, ?how) != (?new, ?other)

### handled(?rules, ?complaint, ?when) if

- complaint(?complaint)
- answer(?rules, ?when)

## Questions

- result(now, ?who, ?fee, ?back, ?how)
- refused(?booking, ?why)
- changed(?who, ?now, ?revision)
- handled(?rules, ?complaint, ?when)

## Checks

The fee and what comes back are the price, and everybody has one result.

### result(?rules, ?who, ?fee, ?back, ?how) only if

- booking(?booking, ?who, ?price)
- ?fee + ?back = ?price
- ?fee >= 0
- count(result(?rules, ?who, ?any, ?some, ?way)) = 1
- count(refused(?booking, ?why)) = 0

The revision never makes it dearer.

### changed(?who, (?fee, ?how), (?new, ?other)) only if

- ?new <= ?fee

## Expectations

- [x] result(now, Anna, 600, 1800, "money in 14 days")
- [x] result(now, Ben, 1800, 0, "money in 14 days")
- [x] result(now, Chloe, 0, 1500, "money in 14 days")
- [x] result(now, David, 2100, 0, "money in 14 days")
- [x] result(now, Emma, 0, 1200, "money in 14 days")
- [x] result(now, Farid, 0, 1600, "a voucher, as agreed")
- [x] result(revision, David, 0, 2100, "money in 14 days")
- [x] result(revision, Ben, 1800, 0, "money in 14 days")
- [x] refused(b7, "the trip has begun")
- [x] refused(b8, "only the person who booked can cancel")
- [x] changed(David, (2100, "money in 14 days"), (0, "money in 14 days"))
- [ ] changed(Anna, (600, "money in 14 days"), (600, "money in 14 days"))
- [ ] refused(b1, "the trip has begun")
- [x] handled(revision, "pool closed", "a reply in 7 days, and reasons in 60")
```

## What eyemind concludes

```text
### result(now, ?who, ?fee, ?back, ?how)

- result(now, Anna, 600, 1800, money in 14 days)
- result(now, Ben, 1800, 0, money in 14 days)
- result(now, Chloe, 0, 1500, money in 14 days)
- result(now, David, 2100, 0, money in 14 days)
- result(now, Emma, 0, 1200, money in 14 days)
- result(now, Farid, 0, 1600, "a voucher, as agreed")

### refused(?booking, ?why)

- refused(b7, the trip has begun)
- refused(b8, only the person who booked can cancel)

### changed(?who, ?now, ?revision)

- changed(David, (2100, money in 14 days), (0, money in 14 days))
- changed(Farid, (0, "a voucher, as agreed"), (0, "a voucher for 12 months, and money for what is left"))

### handled(?rules, ?complaint, ?when)

- handled(now, no refund, when national law says so)
- handled(now, pool closed, when national law says so)
- handled(revision, no refund, "a reply in 7 days, and reasons in 60")
- handled(revision, pool closed, "a reply in 7 days, and reasons in 60")
```

David pays 2100 now, and nothing under the revision. Farid's voucher gets better terms. For the others nothing changes, and both complaints get a deadline.

## What the proof establishes

The verdict is **checked**. The checker confirms that nobody who pays had an excuse. Whether floods count as one is for the law to say, and here it is a fact of the page.

## Try it

```sh
node bin/eyemind.js examples/package-holiday-md.md
node bin/eyemind.js --prove-and-check --to md examples/package-holiday-md.md
```

Change the floods of David from `departure` to `destination`, and remove the expectations. Then the trip is free under both sets of rules, and only Farid is left in the list of changes.
