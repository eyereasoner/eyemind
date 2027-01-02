<!-- Seven customers of a web shop change their mind. Shows calculating with dates, exceptions, and a sum of what was paid. After the EU
     Consumer Rights Directive, 2011/83/EU, articles 9, 10, 11, 13 and 16. It leaves out the limit of twelve months for a shop that
     never tells you about your right. This is no legal advice. -->

# Can I still send it back?

You have **14 days**. For goods they start when the parcel arrives, and for a service when you order it.

## Facts

Order, kind, day of the order, and the day on which the shop told you about your right.

- order(headphones, goods, 2026-03-01, 2026-03-01)
- order(jacket, goods, 2026-03-01, 2026-03-01)
- order("engraved ring", goods, 2026-03-02, 2026-03-02)
- order("face cream", goods, 2026-03-02, 2026-03-02)
- order("coffee machine", goods, 2026-03-01, 2026-04-10)
- order("language course", service, 2026-03-02, 2026-03-02)
- order("boiler repair", service, 2026-03-02, 2026-03-02)

- arrived(headphones, 2026-03-04)
- arrived(jacket, 2026-03-04)
- arrived("engraved ring", 2026-03-05)
- arrived("face cream", 2026-03-05)
- arrived("coffee machine", 2026-03-04)

What was paid, and for what.

- paid(headphones, goods, 120)
- paid(headphones, delivery, 5)
- paid(jacket, goods, 80)
- paid("engraved ring", goods, 150)
- paid("face cream", goods, 30)
- paid("coffee machine", goods, 200)
- paid("coffee machine", delivery, 10)
- paid("language course", lessons, 300)
- paid("boiler repair", work, 90)

- is("engraved ring", "made for you")
- is("face cream", opened)
- is("boiler repair", finished)

- exception("made for you", "article 16(c)")
- exception(opened, "article 16(e)")
- exception(finished, "article 16(a)")

Who changed their mind when, and what came back.

- withdrawn(headphones, 2026-03-15)
- withdrawn(jacket, 2026-03-20)
- withdrawn("engraved ring", 2026-03-06)
- withdrawn("face cream", 2026-03-09)
- withdrawn("coffee machine", 2026-04-20)
- withdrawn("language course", 2026-03-10)
- withdrawn("boiler repair", 2026-03-05)

- returned(headphones, 2026-03-16)

## Rules

### excluded(?order, ?article) if

- is(?order, ?what)
- exception(?what, ?article)

### final(?order) if

- excluded(?order, ?article)

### starts(?order, ?day) if

- order(?order, goods, ?ordered, ?told)
- arrived(?order, ?day)

### starts(?order, ?ordered) if

- order(?order, service, ?ordered, ?told)

### ends(?order, ?last) if

- starts(?order, ?first)
- order(?order, ?kind, ?ordered, ?told)
- not final(?order)
- ?told <= ?first
- ?last = ?first + 14

A shop that tells you late gives you 14 days from then.

### ends(?order, ?last) if

- starts(?order, ?first)
- order(?order, ?kind, ?ordered, ?told)
- not final(?order)
- ?told > ?first
- ?last = ?told + 14

### valid(?order) if

- withdrawn(?order, ?day)
- ends(?order, ?last)
- ?day <= ?last

### late(?order, ?days) if

- withdrawn(?order, ?day)
- ends(?order, ?last)
- ?day > ?last
- ?days = ?day - ?last

### refund(?order, ?euros, ?before) if

- valid(?order)
- withdrawn(?order, ?day)
- ?before = ?day + 14
- ?euros = sum(?some for paid(?order, ?what, ?some))

### back(?order) if

- returned(?order, ?day)

### wait(?order) if

- valid(?order)
- order(?order, goods, ?ordered, ?told)
- not back(?order)

## Questions

- ends(?order, ?last)
- excluded(?order, ?article)
- late(?order, ?days)
- refund(?order, ?euros, ?before)
- wait(?order)

## Checks

Every order is valid, late or excluded, and only one of the three.

### withdrawn(?order, ?day) only if

- count(valid(?order)) + count(late(?order, ?days)) + count(excluded(?order, ?article)) = 1

### refund(?order, ?euros, ?before) only if

- ends(?order, ?last)
- ?before - ?last <= 14

## Expectations

- [x] ends(headphones, 2026-03-18)
- [x] ends("coffee machine", 2026-04-24)
- [x] ends("language course", 2026-03-16)
- [x] late(jacket, 2)
- [x] refund(headphones, 125, 2026-03-29)
- [x] refund("coffee machine", 210, 2026-05-04)
- [x] refund("language course", 300, 2026-03-24)
- [x] wait("coffee machine")
- [ ] wait(headphones)
- [ ] wait("engraved ring")
- [ ] wait("language course")
- [x] excluded("boiler repair", "article 16(a)")
- [ ] excluded("boiler repair", "article 16(c)")
