<!-- Badge readers send each request to open a department's door as an RDF
     Message: who asks, for which department, and the clearance on their badge.
     A request is granted when the clearance meets what the department requires.
     The answers come message by message: Alice's request is granted, Bob's
     refused, and of the third message Dave's is granted and Erin's refused.
     It shows a Logic Markdown page over a Jelly stream of RDF Messages, with
     the requirements of the departments as background. -->

# Who may open the door

A request is granted when the clearance on the badge is at least what the
department requires. Every other request is refused.

## Data

- requester(?request, ?person) is [requester]
- department(?request, ?department) is [department]
- clearance(?person, ?level) is [clearance]
- requires(?department, ?level) is [required clearance]

## Rules

### granted(?request, ?person) if

- requester(?request, ?person)
- department(?request, ?department)
- clearance(?person, ?level)
- requires(?department, ?minimum)
- ?level >= ?minimum

### refused(?request, ?person) if

- requester(?request, ?person)
- not granted(?request, ?person)

## Questions

- granted(?request, ?person)
- refused(?request, ?person)

## Checks

Compare the other way around. Whoever is refused has too low a clearance, and
is not refused because something is missing from the message.

### refused(?request, ?person) only if

- department(?request, ?department)
- clearance(?person, ?level)
- requires(?department, ?minimum)
- ?level < ?minimum

[requester]: https://example.org/badges#requester
[department]: https://example.org/badges#department
[clearance]: https://example.org/badges#clearance
[required clearance]: https://example.org/badges#requiredClearance
