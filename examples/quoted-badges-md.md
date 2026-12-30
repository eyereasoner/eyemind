<!-- Badge readers send requests to open a department's door as RDF Messages.
     Some messages say more than they should: one equates the finance
     department with HR, and one lowers what finance requires. This page only
     quotes the messages and takes the requirements from the background.
     It concludes that Dave gets in and that Mallory stays out, with OWL 2 RL
     reasoning switched on.
     It shows a last place for the message, which keeps what a message says
     apart from what the page takes for true. -->

# Who may open the door, whatever a message says

A request is granted when the clearance on the badge is at least what the
department requires. A message can tell who asks and with which clearance. It
cannot tell what a department requires.

## Data

The first three properties are read from messages. The last place holds the
message. The fourth has no such place, so only the background can state it.

- requester(?request, ?person, ?message) is [requester]
- department(?request, ?department, ?message) is [department]
- clearance(?person, ?level, ?message) is [clearance]
- requires(?department, ?level) is [required clearance]

## Rules

### granted(?request, ?person) if

- requester(?request, ?person, ?message)
- department(?request, ?department, ?message)
- clearance(?person, ?level, ?message)
- requires(?department, ?minimum)
- ?level >= ?minimum

### refused(?request, ?person) if

- requester(?request, ?person, ?message)
- not granted(?request, ?person)

## Questions

- granted(?request, ?person)
- refused(?request, ?person)

## Checks

Compare the other way around. Whoever is refused has too low a clearance, and
is not refused because something is missing from the message.

### refused(?request, ?person) only if

- department(?request, ?department, ?message)
- clearance(?person, ?level, ?message)
- requires(?department, ?minimum)
- ?level < ?minimum

A department has one requirement, whatever the messages say.

### requires(?department, ?level) only if

- 1 = count(requires(?department, ?any))

## Expectations

- [x] granted([request 1], [Dave])
- [ ] granted([request 2], [Mallory])
- [ ] granted([request 3], [Mallory])

[requester]: https://example.org/badges#requester
[department]: https://example.org/badges#department
[clearance]: https://example.org/badges#clearance
[required clearance]: https://example.org/badges#requiredClearance
[request 1]: https://example.org/badges#request1
[Dave]: https://example.org/badges#dave
[request 2]: https://example.org/badges#request2
[Mallory]: https://example.org/badges#mallory
[request 3]: https://example.org/badges#request3
