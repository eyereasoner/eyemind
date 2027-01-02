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
